# neteinstein.org — under the hood

The technical side of [pedrovicente.pt](https://www.pedrovicente.pt). For the friendly tour, see
the [README](README.md).

This is a static [Astro](https://astro.build) site with a few React islands, deployed to
**Cloudflare Workers** (static assets, plus a Worker for `/api/*`) by GitHub Actions. It replaces the original Google Sites site (served at both
`www.neteinstein.org` and `www.pedrovicente.pt`), keeping every published URL intact.

## Architecture

### The big picture

Everything is decided at build time. Astro reads content and data, renders every page in both
languages to plain HTML, and a few build integrations post-process the output. What reaches the
browser is static files on Cloudflare's CDN, with no server, database or API behind them.

```mermaid
flowchart LR
  subgraph Source
    MDX["Prose<br/>src/content/pages/*.mdx"]
    DATA["Lists<br/>src/data/*.ts"]
    CFG["Nav & metadata<br/>src/config/site.ts"]
    I18N["PT catalogue<br/>src/i18n/pt/*.ts"]
    IMG["Images<br/>src/assets/"]
  end

  subgraph Build["astro build"]
    ROUTES["Routes<br/>src/pages/ + /pt mirror"]
    COMP["Components & layouts<br/>.astro + 5 React islands"]
    INT["Integrations<br/>og-cards · redirects · sitemap"]
  end

  subgraph Edge["Cloudflare Workers (static assets + /api Worker)"]
    DIST["dist/<br/>HTML · CSS · a little JS<br/>WebP · OG cards · _redirects"]
  end

  MDX & DATA & CFG & I18N & IMG --> ROUTES
  ROUTES --> COMP --> INT --> DIST
  DIST --> USER(("Visitor"))
```

### Layers

| Layer          | Where                                      | Role                                                                                                |
| -------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| **Config**     | `src/config/site.ts`                       | Site metadata, the nav tree and social links. Header, footer, sitemap and JSON-LD all read it       |
| **Content**    | `src/content/pages/*.mdx`, `src/data/*.ts` | Prose as MDX (zod-validated frontmatter) and structured lists as typed arrays, never inline copy    |
| **Types**      | `src/data/types/<area>.ts`                 | The shape of every data list, so a malformed entry fails `typecheck`                                |
| **Routes**     | `src/pages/`                               | One `.astro` file per URL, matching the Google Sites paths. `pt/[...slug].astro` mirrors them all   |
| **Layouts**    | `src/layouts/`                             | `BaseLayout` (head, SEO, JSON-LD, theme, language redirect) and `ProsePage` for MDX pages           |
| **Components** | `src/components/`                          | Shared building blocks at the top level, page-specific ones in a folder per area                    |
| **Logic**      | `src/lib/`, `src/components/**/search.ts`  | Pure, framework-free functions (URLs, JSON-LD, feed, search and filtering), unit-tested by Vitest   |
| **i18n**       | `src/i18n/`                                | `useI18n(Astro)` returns `t()`, `localize()` and `localHref()`. Catalogues are keyed by English     |
| **Styles**     | `src/styles/global.css`                    | Semantic colour tokens for Tailwind 4, dark-mode overrides and the motion primitives                |
| **Scripts**    | `src/scripts/`                             | Small vanilla modules for DOM effects: reveals, hide-on-scroll, video facades, tabs, slide deck     |
| **Build**      | `src/integrations/`, `astro.config.mjs`    | Post-build hooks and the redirect map                                                               |
| **Tooling**    | `scripts/`, `tests/`                       | Link and parity checkers, the crawler, image importer, game art, IndexNow; unit, i18n and e2e tests |

### Rendering: HTML first, islands where needed

Pages are `.astro` components that render to HTML at build time and ship no JavaScript. Only
parts that need real client state hydrate as React islands:

| Island        | Hydration        | Used on                                  |
| ------------- | ---------------- | ---------------------------------------- |
| `ThemeToggle` | `client:load`    | Header: light and dark switch            |
| `MobileNav`   | `client:idle`    | Header: the phone menu                   |
| `PlaceFilter` | `client:visible` | `/porto/visit-porto`: search and filters |
| `KidsFilter`  | `client:visible` | `/porto/with-kids`: search and filters   |
| `GameFilter`  | `client:visible` | `/games` and `/teams/icebreakers`        |

The islands keep their logic in a sibling `search.ts` (or `src/lib/`), so it can be tested without
a DOM. They receive already-translated strings as props, which keeps the i18n layer on the server.
Everything else that moves, such as scroll reveals, the header hiding on scroll, click-to-load
videos and tabs, is a small vanilla `<script>`. With JavaScript off, every page still renders
complete.

### How a page is built

1. A route in `src/pages/` imports its data (`src/data/…`) or loads its MDX with `getPage()`, which
   picks the Portuguese file when one exists.
2. It wraps everything in `BaseLayout`, passing title, description and any extra JSON-LD nodes
   (built with `src/lib/schema.ts`).
3. Components call `useI18n(Astro)`. The locale comes from the URL, `t()` and `localize()`
   translate strings and data, and `localHref()` adds the base path and `/pt` prefix to every
   internal link.
4. `src/pages/pt/[...slug].astro` globs every English route and renders it again under `/pt`, so
   both languages always have the same pages.

### Build pipeline

After Astro renders the pages, its integrations finish the output in `dist/`:

| Integration               | Does                                                                                            |
| ------------------------- | ----------------------------------------------------------------------------------------------- |
| `@astrojs/sitemap`        | Sitemap with `hreflang` alternates for EN and PT                                                |
| `og-cards.ts`             | Draws a social card per page and language (`dist/og/<page>.jpg`) from its title and description |
| `cloudflare-redirects.ts` | Writes `_redirects`: the `redirects` map and the `.html` / trailing-slash spellings, as `301`s  |
| `directory-indexes.ts`    | Writes `x/index.html` twins where a page shares a name with a directory                         |
| `rehype-base-links.ts`    | Rewrites links in MDX to add the base path and locale prefix (runs during Markdown processing)  |

### Quality gates

Each PR runs format, lint, typecheck, Vitest (logic and the i18n drift check), a full build with an
internal link check, a second build under a dummy base path, Playwright smoke tests and Lighthouse
budgets. See [Deployment](#deployment) for the workflows.

## Requirements

Node **22.23.4+** (see `.nvmrc`). Astro 7 does not run on older versions.

## Local development

```bash
npm ci
npm run dev        # http://localhost:4321
```

| Script                 | What it does                                                    |
| ---------------------- | --------------------------------------------------------------- |
| `npm run dev`          | Dev server with HMR                                             |
| `npm run build`        | Production build into `dist/`                                   |
| `npm run preview`      | Serve the built site locally                                    |
| `npm run typecheck`    | `astro check` — TypeScript plus `.astro` templates              |
| `npm run lint`         | ESLint over `.ts`, `.tsx` and `.astro`                          |
| `npm run format`       | Prettier write                                                  |
| `npm test`             | Vitest — pure logic plus the i18n drift check (`tests/`)        |
| `npm run test:e2e`     | Playwright smoke tests over `dist/` (build first)               |
| `npm run check:i18n`   | Just the catalogue drift check (see Translations)               |
| `npm run check:links`  | Verify every internal link in `dist/` resolves                  |
| `npm run check:base`   | Rebuild under a dummy base path and link-check it (see below)   |
| `npm run check:parity` | Compare `dist/` with the Google Sites snapshot (see below)      |
| `npm run crawl`        | Snapshot the original site into `.crawl/`                       |
| `npm run import:image` | Copy a crawled image into `src/assets/`, resized and as WebP    |
| `npm run brand`        | Regenerate favicons and the social card from `src/assets/brand` |

Every page except home gets its own social card at build time: `src/integrations/og-cards.ts`
draws `dist/og/<page>.jpg` from the page's title and description, in each language. Home and 404
keep the portrait card from `npm run brand`. `robots.txt` and the feed at `/rss.xml` (talks and
article highlights) are generated from `src/pages/robots.txt.ts` and `src/pages/rss.xml.ts`.

## Editing content

Content is split by shape. Neither kind needs a code change to update.

### Prose → `src/content/pages/*.mdx`

Long-form pages. Frontmatter is validated by the zod schema in `src/content.config.ts`:

```mdx
---
title: 'Why?'
description: 'Shown in search results and social cards.'
eyebrow: 'What I do' # small label above the title
highlight: ['Why?'] # title words painted with the brand gradient
lead: 'Optional intro line, rendered under the title.'
---

Body copy in Markdown/MDX.
```

Render one with `<ProsePage slug="…" />` from `src/layouts/ProsePage.astro`.

### Lists → `src/data/*.ts`

Structured lists (talks, podcasts, apps, Porto places, Tesla links, …) are typed TypeScript
arrays. Their shapes live in `src/data/types/`, one module per area, re-exported from
`src/data/types/index.ts` — so a malformed entry fails `npm run typecheck` rather than rendering
wrong.

`src/data/porto.ts` drives the filter UI on `/porto/visit-porto`; its facets are derived from the
data, so adding a place in a new category needs no component change.

### Images

Page images live in `src/assets/<area>/<page>/` and are optimised by Astro at build time
(responsive WebP `srcset`s). To bring one over from the crawl snapshot:

```bash
npm run import:image -- <crawl-file> src/assets/porto/visit-porto/francesinha [maxWidth]
```

### Translations

The site is published in English (the default, at the original URLs) and European Portuguese
(everything under `/pt`). Visitors whose browser prefers Portuguese are sent to `/pt` on their
first visit; the `EN`/`PT` switch in the header overrides that and is remembered.

- **Data and component strings** are translated by a catalogue keyed by the English text, one
  module per area in `src/i18n/pt/`. Anything without an entry renders in English — names,
  places and titles of external articles deliberately have none.
- **Prose** is translated by a same-named file in `src/content/pages/pt/`. Until one exists the
  English MDX is used.

When you change English copy, update (or add) its catalogue entry — the old key simply stops
matching and the page falls back to English. That fallback is silent, so `npm run check:i18n`
(part of `npm test`, run by CI) fails on any catalogue key whose English text no longer exists
in the source, and on the same English text translated two different ways in two modules.

### Navigation

`src/config/site.ts` is the single source of truth for the nav tree, site metadata and social
links. Header, footer, sitemap and the JSON-LD `Person` schema all read from it.

## Design & motion

The look is token-based: semantic CSS variables (`--surface`, `--text`, `--accent`, …) in
`src/styles/global.css`, re-pointed for dark mode under `[data-theme='dark']`, and exposed to
Tailwind as `bg-surface`, `text-muted`, `border-line`, etc.

Motion is progressive enhancement throughout — with JavaScript off, `prefers-reduced-motion`, or an
older browser, every page renders static and complete:

- **Scroll reveals** — `data-reveal` on any element (or `data-reveal-stagger` on a grid) fades it
  in as it enters the viewport. Driven by `src/scripts/motion.ts`, a small vanilla module.
- **Page transitions** — cross-document View Transitions (`@view-transition`), zero JS.
- **Theme toggle** — the new theme is revealed as a circle growing from the button.
- **Ambient** — drifting aurora gradients, word-by-word hero headlines, pointer spotlights and
  rotating gradient rings on cards, a scroll-progress bar.

Videos use a click-to-load facade (`VideoEmbed.astro`): no YouTube or Vimeo requests — or
cookies — until the visitor presses play.

## Restoring content from the original

Historical note: with DNS cut over to this site, the committed `.crawl/report.json` is the
snapshot of record — `npm run crawl` only works while the Google Sites original is still
reachable at its sites.google.com address.

`npm run crawl` snapshots the Google Sites original into `.crawl/`:

- `.crawl/report.json` — per page: sections, text blocks, headings, links (Google's
  `google.com/url?q=` trackers unwrapped), images and embeds (committed)
- `.crawl/raw/*.html` — full HTML per page (gitignored)
- `.crawl/assets/*` — every image, named by content hash (gitignored)

Google Sites image URLs are short-lived signed tokens, so the crawler downloads each page's images
right after fetching it, retrying with fresh URLs when they expire.

`npm run check:parity` then compares the built site against `report.json` and lists any original
text, link or embed that is missing. It is a development aid, not a CI gate — some differences are
deliberate (the shared footer, restyled headings).

## URLs

Every URL from the original site is preserved. Two of them were duplicates on Google Sites and
are handled by the `redirects` map in `astro.config.mjs`:

| From           | To                   |
| -------------- | -------------------- |
| `/home`        | `/`                  |
| `/visit-porto` | `/porto/visit-porto` |

Removing or renaming a route without adding a redirect breaks inbound links — the PR checklist
calls this out.

## Deployment

**Cloudflare Workers** (free plan, Worker `pedrovicente`), built and deployed by GitHub Actions
with `wrangler deploy`. `wrangler.jsonc` points the assets at `dist/`, serves `404.html` for
unknown paths and attaches the `www.pedrovicente.pt` custom domain. A small Worker script
(`worker/index.ts`) runs only for `/api/*` (`run_worker_first`): it keeps the /wishlist "I'll
give this" claims in one SQLite-backed Durable Object, `WishlistClaims` (`worker/claims.ts`,
created by the `v1` migration in `wrangler.jsonc`). Each claim stores the SHA-256 of a random
token the claiming browser keeps in localStorage; only a request with that token can undo it.
Without the API (`astro preview`, base-path builds) the buttons simply stay hidden. Run it
locally with `npm run build && npx wrangler dev`; `npm run check:worker` (CI) bundles it
without deploying. `public/_headers` sets the long-lived cache on `/_astro/*`
and keeps `*.workers.dev` out of search results.

Search engines: `redirects` in `astro.config.mjs` become real `301`s through a generated
`_redirects` (`src/integrations/cloudflare-redirects.ts`), with Astro's meta-refresh pages left
as a fallback. The same file sends `/x.html` and `/x/` to `/x` with a `301` (Workers' own
`auto-trailing-slash` handling would answer with a temporary `307`). After each deploy, `npm run indexnow` submits the sitemap's URLs to IndexNow
(Bing, Yandex, Seznam, Naver); its key is the public `public/<key>.txt`. Google reads the sitemap
from `robots.txt`; submit `https://www.pedrovicente.pt/sitemap-index.xml` once in Search Console.

| Workflow         | Trigger                  | Does                                                                                                                                            |
| ---------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `ci.yml`         | every PR, push to `main` | parallel jobs — static checks, unit tests, build + link checks, base-path build, browser smoke tests — summed up by the required `Validate` job |
| `lighthouse.yml` | every PR, push to `main` | Lighthouse on sample pages (`lighthouserc.json`); a11y/SEO/perf must pass                                                                       |
| `links.yml`      | Mondays, manual          | checks external links (`lychee.toml`), keeps a `broken-links` issue                                                                             |
| `deploy.yml`     | push to `main`, manual   | builds, checks internal links and deploys `dist/` to Cloudflare Workers                                                                         |
| `automerge.yml`  | Dependabot PRs           | enables auto-merge for patch/minor updates once checks pass                                                                                     |

Dependabot (`.github/dependabot.yml`) opens grouped weekly updates for npm and Actions;
`automerge.yml` lets the patch/minor ones merge themselves when CI is green (majors stay
manual). Auto-merge waits on the ruleset's required checks — keep `Validate` required on
`main`, or Dependabot PRs would merge unchecked.

### Base path

Deploys build without a base path. The machinery stays, so the site can still be served from a
sub-path (set `BASE_PATH` at build time). Internal links therefore always
go through `withBase()` (`src/lib/url.ts`) in components; links in MDX are rewritten
automatically. CI's `check:base` job fails any link that skips it. Canonical URLs always point
at `https://www.pedrovicente.pt`.

### Domains

DNS for `pedrovicente.pt` is hosted on Cloudflare (nameservers moved from PTServidor; the
domain stays registered there). The records that matter:

- `www.pedrovicente.pt` → custom domain of the `pedrovicente` Worker (the record is managed by
  Workers; the old Pages project `pedrovicente` no longer serves it)
- `pedrovicente.pt` → proxied placeholder `A 192.0.2.1` plus a Redirect Rule sending the apex to
  `https://www.pedrovicente.pt`, path and query preserved
- Zoho Mail: `MX` `mx.zoho.eu` / `mx2.zoho.eu`, the SPF and verification `TXT`s and the
  `zmail._domainkey` DKIM key — DNS only, never proxied
- `www.neteinstein.org` / `neteinstein.org` → 301 redirect to `https://www.pedrovicente.pt`,
  path-preserving

Deploys need two secrets in the `cloudflare-pages` environment (the name predates Workers):
`CLOUDFLARE_API_TOKEN` (an API token with **Account → Workers Scripts → Edit**, plus
**Zone → Workers Routes → Edit** on `pedrovicente.pt` for the custom domain) and
`CLOUDFLARE_ACCOUNT_ID`.

Branch protection: keep `Validate` (the summary job of `ci.yml`) a required status check on
`main` under **Settings → Rules → Rulesets** — deploys and Dependabot auto-merge both lean on
it.
