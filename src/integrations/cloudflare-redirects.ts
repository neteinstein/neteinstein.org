import { appendFile, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';

/**
 * Writes a Cloudflare `_redirects` file (Workers static assets) so that URLs
 * answer with a real `301` instead of a meta-refresh page or a temporary
 * redirect. Search engines pass ranking through a 301; a refresh page or a
 * 307 is a soft signal at best.
 *
 * Two kinds of lines:
 *
 * - Astro's `redirects` (moved pages), with their `.html` and trailing-slash
 *   spellings. The meta-refresh pages Astro writes stay in `dist/` as a
 *   fallback for any static host that ignores `_redirects`.
 * - Canonical spellings of every built page: `/x.html` and `/x/` → `/x`, and
 *   `/x/index.html` → `/x/`. Workers' `auto-trailing-slash` handling already
 *   does this, but with a 307 (Pages used a 308). `_redirects` runs before the
 *   assets, so these lines turn it into a permanent redirect.
 *
 * Destinations of `redirects` already carry `base` (see `to()` in
 * `astro.config.mjs`); sources get it here, matching how Astro applies it.
 * Must run after `directory-indexes`, whose twin `x/index.html` files decide
 * whether `/x/` is a page of its own.
 */
export default function cloudflareRedirects(): AstroIntegration {
  let redirects: Record<string, string> = {};
  let base = '';

  return {
    name: 'cloudflare-redirects',
    hooks: {
      'astro:config:done': ({ config }) => {
        base = config.base === '/' ? '' : config.base.replace(/\/+$/, '');
        redirects = Object.fromEntries(
          Object.entries(config.redirects ?? {}).map(([from, to]) => [
            from,
            typeof to === 'string' ? to : to.destination,
          ]),
        );
      },
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const file = path.join(root, '_redirects');
        const moved = redirectLines(redirects, base);
        const canonical = canonicalLines(await htmlFiles(root), Object.keys(redirects), base);
        if (moved.length + canonical.length === 0) return;

        const existing = await readFile(file, 'utf8').catch(() => '');
        const body = [
          '# Generated from `redirects` in astro.config.mjs',
          ...moved,
          '',
          '# Generated: canonical spelling of every page (permanent, unlike the',
          "# 307 of Workers' auto-trailing-slash)",
          ...canonical,
          '',
        ].join('\n');
        if (existing) await appendFile(file, `\n${body}`);
        else await writeFile(file, body);
        logger.info(
          `${moved.length} moved + ${canonical.length} canonical redirects written to _redirects`,
        );
      },
    },
  };
}

/** One line per redirect, plus the `.html` twin `build.format: 'file'` emits and the trailing slash. */
export function redirectLines(redirects: Record<string, string>, base = ''): string[] {
  return Object.entries(redirects).flatMap(([from, to]) => {
    const source = `${base}${from}`;
    return [`${source} ${to} 301`, `${source}.html ${to} 301`, `${source}/ ${to} 301`];
  });
}

/**
 * Permanent redirects from the non-canonical spellings of each built page.
 * `files` are paths relative to `dist/` with forward slashes (`porto/with-kids.html`).
 * Pages that are redirect sources are skipped; `redirectLines` covers them.
 */
export function canonicalLines(
  files: string[],
  redirectSources: string[] = [],
  base = '',
): string[] {
  const all = new Set(files);
  const moved = new Set(redirectSources);
  const lines: string[] = [];

  for (const file of [...files].sort()) {
    if (!file.endsWith('.html') || file === '404.html') continue;
    const stem = file.slice(0, -'.html'.length);

    if (stem === 'index' || stem.endsWith('/index')) {
      const dirPath = `/${stem.slice(0, -'index'.length)}`;
      const target = `${base}${dirPath}`;
      lines.push(`${base}/${stem}.html ${target} 301`, `${base}/${stem} ${target} 301`);
      continue;
    }

    const page = `/${stem}`;
    if (moved.has(page)) continue;
    const target = `${base}${page}`;
    lines.push(`${target}.html ${target} 301`);
    // A twin `x/index.html` makes `/x/` a page of its own, as Pages served it.
    if (!all.has(`${stem}/index.html`)) lines.push(`${target}/ ${target} 301`);
  }
  return lines;
}

async function htmlFiles(root: string, dir = root): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const found: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await htmlFiles(root, full)));
    else if (entry.name.endsWith('.html'))
      found.push(path.relative(root, full).split(path.sep).join('/'));
  }
  return found;
}
