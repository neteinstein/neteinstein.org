/** Shapes for /my-apps, /my-games and /friend-apps. */
import type { ImageMetadata } from 'astro';
import type { RichText } from './home';
import type { Locale } from '../../i18n/config';

/** Where an app can be installed or opened — one store badge each on the original, plus a sideloadable APK for Android apps, GitHub for apps shipped as source, the Chrome Web Store and Firefox Add-ons for extensions and an install guide for macOS apps. */
export type AppStore = 'google-play' | 'apk' | 'web' | 'github' | 'chrome' | 'firefox' | 'macos';

/** The apps of mine that list games from this site, each fed by a JSON file it fetches (`/<app>/digital-games.json`). */
export const GAME_SHOWCASES = ['gamebox', 'bachelor-party-box'] as const;
export type GameShowcase = (typeof GAME_SHOWCASES)[number];

export interface AppStoreLink {
  store: AppStore;
  href: string;
}

/** A store badge image, shared by every app that links to that store. */
export interface AppStoreBadge {
  image: ImageMetadata;
  /** The badge's own wording ("Get it on Google Play"). */
  alt: string;
}

/** One app on /my-apps. */
export interface AppListing {
  /** In-page anchor, so the hero's icon dock can jump to it (`/my-apps#loopgain`). */
  id: string;
  title: string;
  /** Who made it, for apps that aren't mine (/friend-apps). Shown as "By …" under the title. */
  author?: string;
  /** The author's own site, linked from their name. */
  authorHref?: string;
  description: RichText;
  /** The banner the original showed next to each app. */
  image: ImageMetadata;
  imageAlt: string;
  /** The app icon, cropped from that banner. Decorative next to the title. */
  icon: ImageMetadata;
  /** Its privacy policy's page (`/privacy/sms-toolbox`), linked in small print under the badges. */
  privacy?: string;
  /** Its child safety standards' page (`/child-safety/good-company`), for apps in Play's social or dating categories. Linked next to the privacy policy. */
  childSafety?: string;
  /** Empty while the app has no public build yet. */
  links: AppStoreLink[];
  /** Where it runs, for search engines, when the links don't say (a GitHub link could be anything). */
  platform?: string;
  /**
   * The apps that list this game in their Digital tab, each with the app's own section to put it in
   * (`{ gamebox: 'education' }`). Opt-in: a game is in an app's feed (`/<app>/digital-games.json`)
   * only when this names that app, and it needs a `web` link to be played there. Sections are the
   * app's, not this page's: GameBox knows `education` and `festive`; an unknown one is ignored.
   */
  showIn?: Partial<Record<GameShowcase, string>>;
  /** How many can play, for the apps that list it ("2–4 players"). Leave `max` out for no upper limit. */
  players?: { min: number; max?: number };
  /**
   * The oldest age it's for, for the apps that list it ("5–6 years"), when it isn't for every age from
   * its /my-games section's (`age-5`) up.
   */
  maxAge?: number;
  /** Release stage shown as a pill over the banner ("Alpha Testing"); omit once it is public. */
  status?: string;
  /** YouTube video id. When set, clicking the banner plays the video in its place. */
  video?: string;
  /** A self-hosted video, played the same way. Its files, best first, as Vite emits them (`?url` imports). */
  videoFile?: { src: string; type: string }[];
  /** A different `videoFile` for a locale (a Portuguese cut for /pt). Falls back to `videoFile`. */
  videoFileByLocale?: Partial<Record<Locale, { src: string; type: string }[]>>;
}

/** A titled section of /my-apps, grouping related apps. */
export interface AppGroup {
  /** In-page anchor for the section (`/my-apps#utils`). */
  id: string;
  title: string;
  /** schema.org `applicationCategory` of its apps, for search engines. */
  category: string;
  apps: AppListing[];
}

/** One tab of /my-apps — the platform its apps run on ("My Mobile Apps", "My macOS Apps", "My Browser Extensions"). */
export interface AppPlatform {
  /** In-page anchor for the tab's panel (`/my-apps#macos`). */
  id: string;
  title: string;
  groups: AppGroup[];
}

/** A titled section of /friend-apps ("Family", "Friends"). */
export interface AppSection {
  /** In-page anchor for the section (`/friend-apps#family`). */
  id: string;
  title: string;
  apps: AppListing[];
}

/** Copy from the Buy Me a Coffee widget the original embedded on this page. */
export interface AppsSupport {
  /** The widget's `data-description`. */
  title: string;
  /** The widget's `data-message`. */
  message: string;
}
