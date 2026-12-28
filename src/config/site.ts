/**
 * Single source of truth for site metadata and navigation.
 *
 * Header, Footer, the sitemap and the JSON-LD Person schema all read from here.
 * Adding a page means adding it to `NAV` once — never hardcode a nav entry
 * anywhere else.
 *
 * Every `href` here is site-absolute and base-free (`/tesla`, not
 * `/neteinstein.org/tesla`). Components pass them through `withBase()` from
 * `src/lib/url.ts` when rendering, so the same config works on the custom
 * domain and under a `BASE_PATH` sub-path.
 */

export interface NavItem {
  label: string;
  /**
   * Omitted for pure groups ("What I do", "Training", "Apps", "Hobbies", "Porto") — the Google
   * Sites original had no page at those paths, so neither do we.
   */
  href?: string;
  children?: NavLeaf[];
}

export interface NavLeaf {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  /** Key into the icon map in `src/components/SocialIcon.astro`. */
  icon: 'github' | 'linkedin' | 'x' | 'medium' | 'slideshare' | 'stackoverflow' | 'mail';
  /** Shown in the footer's one-line "@neteinstein - LinkedIn - X - GitHub" row. */
  footer?: boolean;
}

export const SITE = {
  url: 'https://www.pedrovicente.pt',
  title: 'Pedro Vicente',
  handle: 'neteinstein',
  tagline: 'Welcome to my little virtual home',
  description:
    'Pedro Vicente (neteinstein) — husband & father, Mobile Services Lead & Improver at Mindera, ' +
    'podcast host, speaker and creator of the LoopGain game.',
  author: 'Pedro Vicente',
  /** OpenGraph fallback image. Relative to `public/`. */
  ogImage: '/og-default.jpg',
  /** Talks and article highlights, built by `src/pages/rss.xml.ts`. */
  feed: '/rss.xml',
  /**
   * GoatCounter endpoint: the custom domain CNAMEd to `neteinstein.goatcounter.com`
   * (https://www.goatcounter.com/help/faq#custom-domain). Empty disables
   * analytics. Pageviews are only sent from the `url` host above, so local
   * builds and previews never count.
   */
  goatcounter: 'https://stats.pedrovicente.pt',
} as const;

export const NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'What I do',
    children: [
      { label: 'Recently', href: '/whats-new' },
      { label: 'Tech Engineer', href: '/what-i-do/tech-engineer' },
      { label: 'Talks & Workshops', href: '/what-i-do/talks-workshops' },
      { label: 'Podcasts', href: '/what-i-do/podcasts' },
      { label: 'Articles', href: '/what-i-do/articles' },
      { label: 'Why?', href: '/what-i-do/why' },
    ],
  },
  // Everything AI I work on: training courses and the Skills Market, on one page.
  { label: 'AI', href: '/ai' },
  {
    label: 'Training',
    children: [
      { label: 'AI Training', href: 'https://training.pedrovicente.pt' },
      // Also holds the former Improver and Team Icebreakers pages.
      { label: 'Leadership & Teams', href: '/teams/workshops' },
      { label: 'Feedback', href: '/teams/feedback' },
    ],
  },
  {
    label: 'Apps',
    children: [
      { label: 'My Apps', href: '/my-apps' },
      { label: 'My Games', href: '/my-games' },
      { label: 'Other Apps', href: '/friend-apps' },
    ],
  },
  {
    label: 'Games',
    children: [
      { label: 'Family Games', href: '/games' },
      // The bachelor-party chapter, on its own page so /games stays all-ages.
      { label: 'Adult Games', href: '/adult-games' },
    ],
  },
  {
    label: 'Hobbies',
    children: [
      { label: 'Storyteller', href: '/hobbies/storyteller' },
      { label: 'Hobbies', href: '/hobbies/hobbies' },
      { label: 'Myths', href: '/hobbies/myths' },
    ],
  },
  {
    label: 'Porto',
    children: [
      { label: 'Visit Porto', href: '/porto/visit-porto' },
      { label: 'With Kids', href: '/porto/with-kids' },
    ],
  },
  { label: 'Tesla', href: '/tesla' },
];

/**
 * The donate page. Linked from the footer rather than the header, so it is not
 * in `NAV`; `navPages()` still lists it so it gets a Portuguese mirror, a
 * breadcrumb label and a place on the 404 page.
 */
export const DONATE: NavLeaf = { label: 'Donate', href: '/donate' };

/**
 * Photo, title, bio and contacts for event organisers and press. Like the
 * donate page it is linked from the footer only, and `navPages()` lists it.
 */
export const MEDIA_KIT: NavLeaf = { label: 'Media kit', href: '/media-kit' };

/**
 * Everything new on the site, newest first: the full list behind the home
 * page's "Recently" section, whose title links here. Also the first entry of
 * the "What I do" menu, as "Recently", so `navPages()` lists it from `NAV`.
 */
export const WHATS_NEW: NavLeaf = { label: "What's new", href: '/whats-new' };

/**
 * The family's gift ideas. Only reachable by its link: never in a menu, the
 * footer, the 404 page or the sitemap, and kept out of search results, since
 * it names the boys. Listed in `UNLISTED_PAGES`, not `navPages()`.
 */
export const WISHLIST: NavLeaf = { label: 'Wishlist', href: '/wishlist' };

/**
 * Pages reachable only by their link, so they stay out of `navPages()` and
 * everything built from it. The i18n helpers still know them, so each gets its
 * Portuguese mirror and a working language switch.
 */
export const UNLISTED_PAGES: NavLeaf[] = [WISHLIST];

/**
 * The apps' privacy policies, moved here from a Google Sites page of their own
 * (sites.google.com/view/neteinstein-privacy-policies) and kept at the same
 * slugs. Like the donate page they are outside the header: each app's card
 * links to its policy, and the store listings link here. Each policy's text
 * is `src/content/pages/privacy/<slug>.mdx`.
 */
export const PRIVACY: NavLeaf = { label: 'Privacy policies', href: '/privacy' };

export const PRIVACY_POLICIES: NavLeaf[] = [
  { label: 'LoopGain: Teams', href: '/privacy/loopgain-teams' },
  { label: 'LoopGain: Family Moments', href: '/privacy/loopgain-family-moments' },
  { label: 'LoopGain: Couple Moments', href: '/privacy/loopgain-couple-moments' },
  { label: 'SMS Toolbox', href: '/privacy/sms-toolbox' },
  { label: 'Portuguese Allowed Names', href: '/privacy/portuguese-allowed-names' },
  { label: 'Tempus Remedium', href: '/privacy/tempus-remedium' },
  { label: 'Private DNS Changer', href: '/privacy/private-dns-changer' },
  { label: 'Signum Wi-Fi', href: '/privacy/signum-wifi' },
  { label: 'Scam Detector', href: '/privacy/scam-detector-chrome-plugin' },
  { label: 'Perfsentient', href: '/privacy/perfsentient' },
  { label: 'GameBox', href: '/privacy/gamebox-app' },
  { label: 'Bachelor Party Box', href: '/privacy/bachelor-party-box-app' },
  { label: 'Dashface', href: '/privacy/dashface-watch-face' },
  { label: 'Good Company', href: '/privacy/good-company' },
  { label: 'Receipt2Sheet', href: '/privacy/receipt2sheet' },
];

/**
 * Child safety standards, which Google Play requires of apps in the social and
 * dating categories. The Play Console links to these URLs: treat them like the
 * privacy policies' (see "Privacy policy URLs" in CLAUDE.md).
 */
export const CHILD_SAFETY_STANDARDS: NavLeaf[] = [
  { label: 'Good Company', href: '/child-safety/good-company' },
];

export const SOCIALS: SocialLink[] = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/neteinstein/',
    icon: 'linkedin',
    footer: true,
  },
  { label: 'X', href: 'https://www.x.com/neteinstein', icon: 'x', footer: true },
  { label: 'GitHub', href: 'https://github.com/neteinstein', icon: 'github', footer: true },
  { label: 'Medium', href: 'https://medium.com/@neteinstein', icon: 'medium' },
  { label: 'SlideShare', href: 'https://www.slideshare.net/neteinstein', icon: 'slideshare' },
  {
    label: 'Stack Overflow',
    href: 'https://stackoverflow.com/users/327011/neteinstein',
    icon: 'stackoverflow',
  },
];

/** Every leaf page in the nav, in menu order, then the footer's donate page and media kit, the privacy policies and the child safety standards. Used by the sitemap and 404 page. */
export function navPages(): NavLeaf[] {
  return NAV.flatMap((item) => [
    ...(item.href ? [{ label: item.label, href: item.href }] : []),
    ...(item.children ?? []),
  ])
    .filter((page) => page.href.startsWith('/'))
    .concat(DONATE, MEDIA_KIT, PRIVACY, PRIVACY_POLICIES, CHILD_SAFETY_STANDARDS);
}

/**
 * True when `href` is the current page, or an ancestor of it. Used by Header
 * and MobileNav to mark the active branch of the nav tree. `pathname` must
 * already have the deploy base stripped (see `stripBase`).
 */
export function isActive(href: string | undefined, pathname: string): boolean {
  if (!href) return false;
  const current = normalize(pathname);
  const target = normalize(href);
  if (target === '/') return current === '/';
  return current === target || current.startsWith(`${target}/`);
}

/** A group is active when any of its children is. */
export function isGroupActive(item: NavItem, pathname: string): boolean {
  return (
    isActive(item.href, pathname) ||
    (item.children ?? []).some((child) => isActive(child.href, pathname))
  );
}

function normalize(path: string): string {
  const stripped = path.replace(/\/+$/, '');
  return stripped === '' ? '/' : stripped;
}
