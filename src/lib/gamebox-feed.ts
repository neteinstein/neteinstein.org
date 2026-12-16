/**
 * Pure logic behind `/<app>/digital-games.json` (`src/pages/[showcase]/digital-games.json.ts`),
 * the list of web games an app of mine (GameBox, Bachelor Party Box) shows in its Digital tab.
 * Kept here so it can be unit-tested (`tests/unit/gamebox-feed.test.ts`).
 *
 * The apps fetch the file on launch, so a game added here reaches every installed app without an
 * app release. A game is listed only when its `showIn` names the app and it has a `web` link.
 * `showIn` also names the app's own section for it, so regrouping /my-games never moves a game
 * around in the apps.
 */
import type { AppGroup, AppListing, GameShowcase, RichText } from '../data/types';
import type { Locale } from '../i18n/config';

/** Bump only for a change the apps can't read; adding a field doesn't need it. */
export const GAMEBOX_FEED_VERSION = 1;

export type Localized = Record<Locale, string>;

export interface FeedGame {
  id: string;
  title: Localized;
  description: Localized;
  playUrl: string;
  iconUrl: string;
  minPlayers: number | null;
  maxPlayers: number | null;
}

export interface FeedSection {
  /** The app's own section id, from `showIn` (`education`, `festive` for GameBox). */
  id: string;
  games: FeedGame[];
}

export interface GameBoxFeed {
  version: number;
  sections: FeedSection[];
}

/** A description as plain text, links reduced to their labels (the apps show no links). */
export function plainDescription(text: RichText): string {
  return text
    .map((part) => (typeof part === 'string' ? part : part.label))
    .join('')
    .trim();
}

/** The section `app` goes in, in `showcase`'s feed; undefined if it isn't listed there. */
export function sectionIn(app: AppListing, showcase: GameShowcase): string | undefined {
  if (!app.links.some((link) => link.store === 'web')) return undefined;
  return app.showIn?.[showcase] || undefined;
}

/**
 * Builds `showcase`'s feed from the /my-games groups. `groupsByLocale` holds the same groups
 * translated (`localize()`); `iconUrl` turns an icon into an absolute URL. Sections come in the
 * order their first game appears on the page, games in page order.
 */
export async function buildFeed(
  groupsByLocale: Record<Locale, AppGroup[]>,
  defaultLocale: Locale,
  iconUrl: (app: AppListing) => Promise<string>,
  showcase: GameShowcase,
): Promise<GameBoxFeed> {
  const locales = Object.keys(groupsByLocale) as Locale[];
  const localized = (read: (locale: Locale) => string): Localized =>
    Object.fromEntries(locales.map((locale) => [locale, read(locale)])) as Localized;

  // Translated copies are matched by position: localize() keeps every array's order.
  const listed = groupsByLocale[defaultLocale].flatMap((group, groupIndex) =>
    group.apps.flatMap((app, appIndex) => {
      const section = sectionIn(app, showcase);
      if (!section) return [];
      const inLocale = (locale: Locale) => groupsByLocale[locale][groupIndex]!.apps[appIndex]!;
      return [{ app, section, inLocale }];
    }),
  );

  const sections = new Map<string, FeedGame[]>();
  for (const { app, section, inLocale } of listed) {
    const game: FeedGame = {
      id: app.id,
      title: localized((locale) => inLocale(locale).title),
      description: localized((locale) => plainDescription(inLocale(locale).description)),
      playUrl: app.links.find((link) => link.store === 'web')!.href,
      iconUrl: await iconUrl(app),
      minPlayers: app.players?.min ?? null,
      maxPlayers: app.players?.max ?? null,
    };
    sections.set(section, [...(sections.get(section) ?? []), game]);
  }

  return {
    version: GAMEBOX_FEED_VERSION,
    sections: [...sections].map(([id, games]) => ({ id, games })),
  };
}
