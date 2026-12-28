# Working in this repo

Static Astro 7 site with React 19 islands, deployed to Cloudflare Workers static assets by GitHub
Actions (`deploy.yml`, `wrangler deploy` with `wrangler.jsonc`), plus one small Worker script
(`worker/`) that answers only `/api/*`. It replaces a Google Sites original, so **preserving URLs is a hard
requirement**.

## Conventions

- **Node 22.23.4+.** Astro 7 will not run on older versions.
- **Astro first, React only where state is genuinely needed.** There are exactly
  five islands — `ThemeToggle` (`client:load`), `MobileNav` (`client:idle`) and
  the three search-and-filter guides, `PlaceFilter`, `KidsFilter` and
  `GameFilter` (all `client:visible`). Everything else is zero-JS `.astro`, plus
  small vanilla `<script>`s for pure DOM effects (`src/scripts/motion.ts`,
  `src/scripts/scroll-hide.ts` for the header and search bars that tuck away
  on scroll down, `src/scripts/video-embed.ts` for `VideoEmbed` and the app
  banners, the home page's cookie button, the hero video's buttons in
  `PageHero.astro`, the /games PDF counter in `PdfCount.astro`, `src/scripts/slide-deck.ts` for
  the feedback talk deck on /teams/feedback, `src/scripts/wishlist-sort.ts` for
  the A–Z / price toggle on /wishlist, `src/scripts/wishlist-claims.ts` for its
  "I'll give this" buttons). Do not reach for a React component because it feels
  familiar; check whether an `.astro` component does the job first.
- **Content is data, not markup.** Prose goes in `src/content/pages/*.mdx`
  (schema in `src/content.config.ts`); structured lists go in `src/data/*.ts`
  with shapes in `src/data/types/<area>.ts` (re-exported by
  `src/data/types/index.ts`). Never inline copy into a route.
- **Annotate data exports, don't `satisfies` them.** `export const talks: Talk[]`
  widens correctly; `satisfies Talk[]` narrows to literals and drops optional
  fields from the inferred type.
- **`src/config/site.ts` owns navigation and site metadata.** Header, Footer,
  sitemap and JSON-LD all read from it. Adding a nav entry anywhere else is a
  bug.
- **Every internal link goes through `localHref()`** from `useI18n(Astro)`
  (`src/i18n/index.ts`), which wraps `withBase()` (`src/lib/url.ts`) and adds
  the locale prefix on translated pages. The site must also work under a
  `BASE_PATH` sub-path; MDX links are rewritten by
  `rehype-base-links`, and `npm run check:base` fails any link that skipped
  the helper.
- **Every visible string is translatable.** English is written where it
  already lives; Portuguese is a catalogue keyed by the English text in
  `src/i18n/pt/<area>.ts`. In components, wrap literals in `t()` and pass data
  through `localize()` (both from `useI18n(Astro)`); islands get translated
  strings as props. Prose translations live in `src/content/pages/pt/*.mdx`
  and are loaded with `getPage()` (`src/i18n/content.ts`). A string with no
  entry falls back to English, so names and external titles simply get none.
  The fallback is silent, so `npm run check:i18n` (part of `npm test`) fails
  on any catalogue key whose English source text no longer exists; strings
  assembled at runtime are allowlisted in `tests/i18n/catalogue.test.ts`.
- **Styling is token-based.** Semantic CSS variables (`--surface`, `--text`,
  `--accent`, …) are defined in `src/styles/global.css` and exposed to Tailwind
  as `bg-surface`, `text-muted`, `border-line`, `text-accent`, …; dark mode
  overrides the variables under `[data-theme='dark']`. Do not add `dark:`
  variants to components.
- **Motion is progressive enhancement.** Use the primitives in `global.css`
  (`data-reveal`, `data-reveal-stagger`, `data-enter`, `data-spotlight`,
  `.glow-ring`, `.text-gradient`); content must stay fully visible with JS off
  and under `prefers-reduced-motion`.
- **Social cards are generated.** BaseLayout points `og:image` at
  `/og/<page>.jpg`, which `src/integrations/og-cards.ts` draws after the build
  from the page's `og:title` and `og:description`. A good `description` is the
  card; pass `ogImage` only to override it.
- **SEO metadata stays search-sized.** Keep a page's `description` under 155
  characters and its title under 45 (the layout adds " | Pedro Vicente"); when a
  heading is longer, set `metaTitle` in the MDX frontmatter. `BaseLayout` emits
  one JSON-LD graph (person, site, page, breadcrumb); pages add their own nodes
  through its `schema` prop, built with the helpers in `src/lib/schema.ts`.
- **The Worker is for data, not pages.** `worker/index.ts` gets only `/api/*`
  (`run_worker_first`); everything else is a static asset. Today it serves the
  /wishlist claims (`worker/claims.ts`, one SQLite Durable Object): anyone can
  mark a gift "I'll give this", and only the browser holding that claim's token
  (localStorage) can undo it. Claims are keyed by person and the gift's English
  title (`giftKey()` in `src/lib/wishlist-claims.ts`), so renaming a gift drops
  its claim. Pages must work without the API (`astro preview`, BASE_PATH builds):
  UI that needs it ships `hidden` and appears only once it answers. Try it
  locally with `npm run build && npx wrangler dev`.
- **Images** live in `src/assets/<area>/<page>/` and render through
  `astro:assets`. Import them from the crawl with `npm run import:image`.
  The /games drawings for the "More Web Games" games are drawn in code:
  scenes in `scripts/game-art/scenes/`, a small SVG kit in
  `scripts/game-art/kit.mjs`, rendered with `npm run draw:games [id…]`.

## Recently on the home page

The home page opens with a "Recently" section: the four newest things on the
site (an app, a game, a talk, a page…), from `recent` in `src/data/home.ts`.
`latest()` (`src/lib/recent.ts`) picks the newest four by `date`. The
section's title links to `/whats-new`, which lists every entry of `recent`,
every line of the talk log (`talkLog` in `src/data/talks.ts`), every podcast
episode (`shows` in `src/data/podcasts.ts`) and every highlighted article with
a `date` (`highlights` in `src/data/articles.ts`), newest first, one section
per month (`byMonth()`). A talk, episode or dated article added to its data
shows up there on its own; give new episodes and articles a `YYYY-MM` `date`.

- **Every time something new is added to the site, ask the user whether it
  should go into "Recently"** before finishing the change. Don't add it
  unasked, and don't skip the question.
- If they say yes, add an entry at the top of `recent` (kind, `YYYY-MM` date,
  title, href, short description, image + alt — reuse the item's own banner
  and alt text so the translations carry over), add Portuguese catalogue
  entries for any new strings in `src/i18n/pt/home.ts`. **Never delete an
  entry**: the home page keeps showing four on its own, and /whats-new is the
  full history. When something changes later (a new domain, a store link),
  update its entry rather than removing it.

## Before pushing

```bash
npm run format:check && npm run lint && npm run typecheck && npm test && npm run build && npm run check:links && npm run check:worker && npm run check:base && npm run test:e2e
```

CI (`ci.yml`) runs exactly these, split into parallel jobs (static checks,
unit tests, build + link and Worker checks, base-path build, browser smoke tests) summed
up by the required `Validate` job. Unit tests are Vitest (`tests/unit/`,
plus `tests/i18n/` — the catalogue drift check, also exposed as
`npm run check:i18n`); the pure logic they cover lives out of the islands in
`src/lib/` and the `search.ts` module next to each island, so keep it there.
`npm run test:e2e` is Playwright over the built `dist/` (`tests/e2e/`).
`lighthouse.yml` runs separately on every PR and fails when a sampled page
drops below the accessibility, SEO, best-practice or performance scores in
`lighthouserc.json`; external links are only checked weekly (`links.yml`),
never on PRs. Dependabot patch/minor PRs auto-merge on green
(`automerge.yml`).

If this checkout is a git worktree nested inside another checkout of the repo
(e.g. under `.claude/worktrees/`), Vite may resolve the outer checkout's
`tsconfig.json` and fail with `Tsconfig not found astro/tsconfigs/strict`. Run
the build from a copy outside the outer checkout instead.

## Languages

English lives at the original URLs. Portuguese mirrors every page under `/pt`
(`src/pages/pt/[...slug].astro` renders each English route), so a new page is
translated by adding catalogue entries, never by copying the route. A first
visit from a browser that prefers Portuguese is redirected to `/pt` by an
inline script in `BaseLayout`; the header switch stores an explicit choice,
which always wins.

## URL changes

Every route under `src/pages/` maps to a URL that exists on the Google Sites
original, except `/friend-apps`, `/my-games`, `/donate` and `/media-kit` (new, no original: photo, title, bio and contacts for press and events; both linked from the footer, not the header), `/whats-new` (new, no original; the full list behind the home page's "Recently", linked from that section's title and as "Recently", the first entry of the "What I do" menu),
`/wishlist` (new, no original; the family's gift ideas, reachable only by its link since it names the boys: listed in `UNLISTED_PAGES` in `src/config/site.ts`, never in `NAV` or `navPages()`, so it is in no menu, footer, 404 page or sitemap; `noindex`; `npm run check:links` fails any other page that links to it),
`/ai` (new, no original; every AI topic I'm working on — AI Training and the Skills Market — a top-level header entry before "Training"),
`/teams/feedback` (new, no original; the LoopGain feedback and family chapters of the former `/what-i-do/improver`), `/teams/workshops` (new, no original; it now also holds the former `/what-i-do/improver` and `/teams/icebreakers`, which redirect to its `#improver` and `#icebreakers` sections), `/privacy` and
`/privacy/<app>` (moved from the separate `neteinstein-privacy-policies` Google Site, same
slugs; linked from each app's card, not the header), `/child-safety/<app>` (new: the child
safety standards Google Play requires of social and dating apps, listed in `CHILD_SAFETY_STANDARDS`
in `src/config/site.ts` and linked from the app's card), `/adult-games` (new, no original; the bachelor-party chapter of the games guide, split off `/games` so that page stays all-ages — `adultGameCategories` in `src/data/games.ts`, the second entry of the "Games" menu; the games keep their own numbering on each page)
and `/games`, which replaced `/tools` (now a redirect; its twin
`tools/index.html` is written at build time so the static server finds it next to
the `tools/` directory; `/tools/loopgain` redirects to `/my-apps#loopgain`). If a route must move, add
an entry to `redirects` in `astro.config.mjs` in the same change. Each entry is served as a real
`301` on Cloudflare Workers via the generated `_redirects`.

## Privacy policy URLs

The app store listings (Google Play, Chrome Web Store, Firefox Add-ons)
link to `/privacy/<app>` (listed in `PRIVACY_POLICIES` in
`src/config/site.ts`) and to `/privacy`. The Play Console also links to
`/child-safety/<app>` (`CHILD_SAFETY_STANDARDS`); the same rules apply to those. A broken link there can get a
listing rejected or pulled, and only the owner can update a listing.

- **Never rename, move or remove a privacy policy URL without asking the
  user first**, even with a redirect, and even as part of an unrelated
  refactor. Say which URL would change and which store listing points to it.
- If they agree, add a `redirects` entry in `astro.config.mjs` from the old
  URL, and remind them to update the store listing.
- `tests/unit/privacy-urls.test.ts` pins every published policy URL and fails
  if one disappears. Do not edit its list to make the test pass. Change it
  only after the user approved the move. A new policy's URL is appended there.

## Content parity

`npm run crawl` snapshots the original into `.crawl/report.json`;
`npm run check:parity` (after a build) lists original text, links and embeds
missing from `dist/`. See the TECH.md section "Restoring content from the
original".
