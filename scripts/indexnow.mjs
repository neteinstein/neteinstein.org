/**
 * Tells IndexNow search engines (Bing, Yandex, Seznam, Naver, Yep) that the
 * site changed, so they recrawl without waiting for their next sitemap visit.
 * Google does not take part; it reads `sitemap-index.xml` from robots.txt.
 *
 * Run after a production deploy. Submits every URL in the built sitemap — the
 * site is small, well under IndexNow's 10,000-URL limit. The key is public by
 * design: engines verify it by fetching `/<key>.txt` from the site.
 *
 * Environment:
 *   DIST     build directory holding the sitemap (default `dist`)
 *   DRY_RUN  set to print the payload instead of sending it
 */
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const DIST = path.resolve(process.env.DIST ?? 'dist');
const KEY_PATTERN = /^[a-f0-9]{32}\.txt$/;

const keyFile = (await readdir(DIST)).find((name) => KEY_PATTERN.test(name));
if (!keyFile) {
  console.error('No IndexNow key file in dist/ — expected public/<32 hex>.txt.');
  process.exit(1);
}
const key = keyFile.replace(/\.txt$/, '');

const sitemaps = (await readdir(DIST)).filter((name) => /^sitemap-\d+\.xml$/.test(name));
const urls = [];
for (const name of sitemaps) {
  const xml = await readFile(path.join(DIST, name), 'utf8');
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.push(match[1]);
  // hreflang alternates are pages too (the Portuguese mirror).
  for (const match of xml.matchAll(/<xhtml:link[^>]+href="([^"]+)"/g)) urls.push(match[1]);
}
const urlList = [...new Set(urls)];
if (urlList.length === 0) {
  console.error('The sitemap lists no URLs.');
  process.exit(1);
}

const host = new URL(urlList[0]).host;
const payload = {
  host,
  key,
  keyLocation: `https://${host}/${keyFile}`,
  urlList,
};

if (process.env.DRY_RUN) {
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});
// 200 = accepted, 202 = accepted while the key is still being verified.
if (response.status !== 200 && response.status !== 202) {
  console.error(`IndexNow answered ${response.status}: ${await response.text()}`);
  process.exit(1);
}
console.log(`Submitted ${urlList.length} URLs for ${host} to IndexNow (${response.status}).`);
