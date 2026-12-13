// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import { SITE, UNLISTED_PAGES, navPages } from './src/config/site.ts';
import { DEFAULT_LOCALE, LOCALES, LOCALE_INFO } from './src/i18n/config.ts';
import cloudflareRedirects from './src/integrations/cloudflare-redirects.ts';
import directoryIndexes from './src/integrations/directory-indexes.ts';
import ogCards from './src/integrations/og-cards.ts';
import rehypeBaseLinks from './src/integrations/rehype-base-links.ts';

/**
 * Empty on the custom domain, where Cloudflare Workers serves the site from the
 * root. Set it to serve from a sub-path; `npm run check:base` sets a dummy
 * value to catch links that skip `withBase()`.
 */
const base = process.env.BASE_PATH || undefined;

/**
 * Astro applies `base` to redirect sources but not to their destinations.
 * @param {string} path
 */
const to = (path) => (base ? `${base.replace(/\/+$/, '')}${path === '/' ? '/' : path}` : path);

/** Pages kept out of the sitemap, in every locale. */
const SITEMAP_EXCLUDED = ['/easter-egg', ...UNLISTED_PAGES.map((page) => page.href)];

// https://astro.build/config
export default defineConfig({
  site: SITE.url,
  base,
  trailingSlash: 'never',
  build: { format: 'file' },

  integrations: [
    react(),
    mdx(),
    sitemap({
      // The easter egg is meant to be found in the source, not the sitemap,
      // and the unlisted pages (the wishlist) only by their link.
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/+$/, '');
        return !SITEMAP_EXCLUDED.some((href) => path.endsWith(href));
      },
      i18n: {
        defaultLocale: DEFAULT_LOCALE,
        locales: Object.fromEntries(LOCALES.map((locale) => [locale, LOCALE_INFO[locale].tag])),
      },
    }),
    ogCards({ site: SITE.url, siteTitle: SITE.title }),
    directoryIndexes(),
    cloudflareRedirects(),
  ],

  // MDX inherits this processor's plugins.
  markdown: {
    processor: unified({
      rehypePlugins: [
        [
          rehypeBaseLinks,
          {
            base,
            locales: LOCALES.filter((locale) => locale !== DEFAULT_LOCALE),
            pages: ['/', ...navPages().map((page) => page.href)],
          },
        ],
      ],
    }),
  },

  vite: {
    plugins: [tailwindcss()],
  },

  // The Google Sites original serves the first two as live duplicates. Keep
  // them resolvable so existing inbound links and bookmarks do not 404.
  // `/tools` became `/games` and `/tools/loopgain` folded into LoopGain's
  // entry on /my-apps; /tools/summer-camp-games keeps its URL.
  redirects: {
    '/home': to('/'),
    '/visit-porto': to('/porto/visit-porto'),
    '/tools': to('/games'),
    '/pt/tools': to('/pt/games'),
    '/what-i-do/improver': to('/teams/workshops#improver'),
    '/pt/what-i-do/improver': to('/pt/teams/workshops#improver'),
    '/teams/icebreakers': to('/teams/workshops#icebreakers'),
    '/pt/teams/icebreakers': to('/pt/teams/workshops#icebreakers'),
    // SMS Toolbox's privacy policy when the app was still "SMS Redirect
    // Service"; old store-listing mirrors (chrome-stats.com) still link it.
    '/apps/srs-privacy-policy': to('/privacy/sms-toolbox'),
    '/tools/loopgain': to('/my-apps#loopgain'),
    // Signum Wi-Fi's privacy policy when the app was still "WiFi Doctor"; the Play
    // Console and older store-listing copies link it.
    '/privacy/wifi-doctor': to('/privacy/signum-wifi'),
    '/pt/privacy/wifi-doctor': to('/pt/privacy/signum-wifi'),
    '/pt/tools/loopgain': to('/pt/my-apps#loopgain'),
  },

  image: {
    responsiveStyles: true,
  },
});
