import { appendFile, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';

/**
 * Turns Astro's `redirects` into a Cloudflare Pages `_redirects` file, so the
 * moved URLs answer with a real `301` instead of a meta-refresh page. Search
 * engines pass ranking through a 301; a refresh page is a soft signal at best.
 *
 * The meta-refresh pages Astro writes stay in `dist/` as a fallback for any
 * static host that ignores `_redirects`. Destinations already carry `base`
 * (see `to()` in `astro.config.mjs`); sources get it here, matching how Astro
 * applies it.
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
        const file = path.join(fileURLToPath(dir), '_redirects');
        const lines = redirectLines(redirects, base);
        if (lines.length === 0) return;

        const existing = await readFile(file, 'utf8').catch(() => '');
        const body = `# Generated from \`redirects\` in astro.config.mjs\n${lines.join('\n')}\n`;
        if (existing) await appendFile(file, `\n${body}`);
        else await writeFile(file, body);
        logger.info(`${lines.length} redirects written to _redirects`);
      },
    },
  };
}

/** One `_redirects` line per redirect, plus the `.html` twin `build.format: 'file'` emits. */
export function redirectLines(redirects: Record<string, string>, base = ''): string[] {
  return Object.entries(redirects).flatMap(([from, to]) => {
    const source = `${base}${from}`;
    return [`${source} ${to} 301`, `${source}.html ${to} 301`];
  });
}
