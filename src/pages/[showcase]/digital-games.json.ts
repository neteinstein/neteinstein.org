import type { APIRoute, GetStaticPaths } from 'astro';
import { getImage } from 'astro:assets';
import { SITE } from '../../config/site';
import { gameGroups } from '../../data/apps';
import { GAME_SHOWCASES, type GameShowcase } from '../../data/types';
import { DEFAULT_LOCALE, LOCALES, localize } from '../../i18n';
import { buildFeed } from '../../lib/gamebox-feed';
import type { Locale } from '../../i18n/config';

/**
 * The web games an app of mine lists in its Digital tab, in every language: `/gamebox/…` for
 * GameBox (https://gamebox.pedrovicente.pt), `/bachelor-party-box/…` for Bachelor Party Box.
 * Built from /my-games's data: a game is in an app's feed only when its `showIn` names that app.
 * The apps keep the last copy they fetched, so a broken deploy never empties their list. See
 * `src/lib/gamebox-feed.ts`.
 */
export const getStaticPaths = (() =>
  GAME_SHOWCASES.map((showcase) => ({ params: { showcase } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const showcase = params.showcase as GameShowcase;
  const groupsByLocale = Object.fromEntries(
    LOCALES.map((locale) => [locale, localize(gameGroups, locale)]),
  ) as Record<Locale, typeof gameGroups>;

  const feed = await buildFeed(
    groupsByLocale,
    DEFAULT_LOCALE,
    async (app) => {
      // The app draws icons at up to 112dp (the player screen); 384px covers 3x screens. WebP keeps transparency.
      const { src } = await getImage({
        src: app.icon,
        width: Math.min(384, app.icon.width),
        format: 'webp',
      });
      return new URL(src, SITE.url).href;
    },
    showcase,
  );

  return new Response(`${JSON.stringify(feed, null, 2)}\n`, {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
