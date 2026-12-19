# NomiBot Playground — Architecture (`playground/docs/architecture.md`)

NomiBot intentionally splits its **published zero-dependency runtime** (repository root) from its **interactive documentation & playground application** (`playground/`). This document describes the stack, module boundaries, runtime bridge, and Vercel MPA deployment architecture.

---

## 1. Package Boundaries (Critical Invariant)

```text
nomibot/ (Repository Root — Published npm Package)
├── index.js                # Thin React 18+ wrapper + registerBot / registerBots (optional peer)
├── index.d.ts              # Public TypeScript declarations (NomiBotProps, NomiBotCharacter, NomiBotDefinition)
├── scripts/build.mjs       # esbuild + RLE pipeline generating nomibot.js, bots.js, bots.d.ts, and packs/*.js
├── src/                    # Vanilla ES modules (element, bot, footer, characters, profiles, heads, signatures, collections/*, drag, credits, memory, routines, reactions, sprites, draw, timing)
├── nomibot.js              # Generated Core 17 esbuild bundle (gitignored, guarded by tests/package.mjs)
├── bots.js / bots.d.ts     # Generated side-effect-free ESM exports for tree-shaking individual themed bots (gitignored)
├── packs/                  # Generated self-registering collection packs ({ai,arcade,cafe,cloud,cyber,devtools,everyday,fantasy,frameworks,languages,nature,ocean,space,studio,transit,all}.js + pack.d.ts, gitignored)
├── expansions/             # 13 optional MIT @nomibot/*@1.0.0 expansion packages (43 collections, 860 companions; emitted into dist/expansions/)
├── tests/                  # Library Playwright + npm pack & expansion budget tests
├── vercel.json             # Repo-root Vercel build, headers, caching, /docs/:path+ -> /docs & /ph/capture rewrites & git.deploymentEnabled: false
└── playground/             # Private React 19 + Vite 8 + TS 7 + Tailwind v4 App & Fumadocs /docs Portal (Vercel)
    ├── .env.example        # Optional PostHog env var documentation (VITE_POSTHOG_KEY, VITE_POSTHOG_HOST)
    ├── index.html          # Main MPA entry (theme init, font preloads, Google Search Console tag, #startup-screen, .startup-intro)
    ├── docs.html           # Dedicated Fumadocs 17 /docs portal MPA entry
    ├── 404.html            # Interactive MPA HTTP 404 meadow page (src/not-found.ts, live wandering <nomi-bot>, noindex)
    ├── content/docs/       # 11 MDX documentation pages powering https://try-nomibot.vercel.app/docs
    ├── scripts/            # Build helpers (generate-catalog.mjs, docs-vite.ts for /docs rewrite & static docs-search.json)
    ├── package.json        # Private manifest & lockfile — NEVER leaks into root npm package
    ├── public/             # Static SEO/PWA/icon assets (bot.svg, favicon.ico, icons/*, apple-touch-icon.png, og-image.jpg, manifest.webmanifest, robots.txt, sitemap.xml, llms.txt)
    ├── docs/               # Playground design & engineering documentation
    ├── src/                # Feature-first React application + modular Fumadocs src/docs/ portal
    └── tests/              # End-to-end Playwright & unit suite (analytics.test.mjs, catalog.test.mjs, site.test.mjs, docs.test.mjs, character-lab.test.mjs)
```

### Protecting the Core Package Budget

- Root `package.json` declares `"files": ["nomibot.js", "index.js", "index.d.ts", "bots.js", "bots.d.ts", "packs"]` with `"sideEffects": ["./nomibot.js", "./packs/*.js"]`, `"license": "MIT"`, and zero `dependencies`.
- `npm.cmd run check:pack` executes `tests/package.mjs` and `tests/expansions.mjs`, verifies the exact **25-file** MIT npm tarball (`README.md`, `LICENSE`, `package.json`, `index.js`, `index.d.ts`, `nomibot.js`, `bots.js`, `bots.d.ts`, `packs/pack.d.ts`, and `packs/{ai,arcade,cafe,cloud,cyber,devtools,everyday,fantasy,frameworks,languages,nature,ocean,space,studio,transit,all}.js`), and enforces tight raw/gzip size guards for Core (`nomibot.js`), each collection pack, the overall base tarball, and all 13 `@nomibot/*@1.0.0` expansion archives so accidental bloat is caught immediately.
- The playground imports root Core source eagerly (`../../../src/element.js`, `~53 kB` raw / `~20.3 kB` gzip) alongside a build-time-derived static metadata catalog (`src/lib/catalog.generated.ts`) and lazy-loads all 15 bundled themes (`../../../src/collections/packs/*.js`) and 43 expansion collections (`../../../expansions/<slug>/<group>.js`) on demand, enabled by `server.fs.allow: [".."]` in `playground/vite.config.ts`. During `vite build`, an `apply: "build"` `optimizePixelCollections` transform mirrors `scripts/build.mjs` (dropping default `shell: "square"`, shortening `shell: "round"` -> `1`, and RLE-compressing 4+ pixel runs) while emitting zero `pack-*` modulepreloads on initial load.

---

## 2. Playground Tech Stack

| Layer            | Technology                                                   | Notes                                                                                                                                                                                                                                                                                                                                                                                            |
| :--------------- | :----------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| UI Framework     | **React 19** (`react` 19.3.x)                                | Concurrent primitives (`useDeferredValue`, `useId`) & render-time derivation                                                                                                                                                                                                                                                                                                                     |
| Build & Dev      | **Vite 8** (`@vitejs/plugin-react`, `@tailwindcss/vite`)     | `base: "/"`, `appType: "mpa"` (`index.html`, `docs.html`, `404.html`), dev-only `/character-lab` rewrite, scoped `/docs` dev/preview rewrite & static `docs-search.json` (`scripts/docs-vite.ts`), `/ph/capture` proxy, `@` alias, `es2022`, `preserveCoreRuntime` + `optimizePixelCollections` build RLE transform, Rolldown `react`/`pack-*`/`nomibot` chunks + lazy-split below-fold sections |
| Type System      | **TypeScript 7** (`strict`, `noUnusedLocals/Parameters`)     | Zero `any`, zero `@ts-ignore` / `@ts-expect-error`, `--incremental` CI cache                                                                                                                                                                                                                                                                                                                     |
| Styling          | **Tailwind CSS v4** + modular `src/styles/*`                 | Warm Retro-Terminal Meadow semantic tokens, arrow-free Chromium scrollbars, `tw-animate-css`                                                                                                                                                                                                                                                                                                     |
| Component System | **shadcn/ui** (`radix-nova`, unified `radix-ui` primitives)  | Accessible Select, Tabs, Switch, Tooltip, Card, Badge, Button                                                                                                                                                                                                                                                                                                                                    |
| Icons            | **Lucide React** (strict `*Icon` suffix imports)             | Paired with bespoke Twig SVG brand mark & terminal window dots                                                                                                                                                                                                                                                                                                                                   |
| Fonts            | Self-hosted `@fontsource-variable/*` (Latin subsets)         | Above-the-fold `Bricolage Grotesque` & `Plus Jakarta Sans` preloaded in `index.html`; `JetBrains Mono` via `font-display: swap` in `fonts.css`                                                                                                                                                                                                                                                   |
| Quality Tooling  | **OXC** (`oxlint`, `oxfmt`) + `tailwind-lint` + **Lefthook** | Parallel/multithreaded local Git hooks + grouped multi-job cached GitHub Actions CI                                                                                                                                                                                                                                                                                                              |
| Analytics        | **Vercel Web Analytics** + **SDK-less PostHog**              | Playground-only, production & non-loopback guarded, cookie-free, GPC/DNT-aware, `/ph/capture` first-party proxy                                                                                                                                                                                                                                                                                  |
| E2E Testing      | **Node test runner + Playwright** (Chromium)                 | DOM, zero-CLS, SVG pause icon, SEO assets, keyboard, storage, export, analytics unit & 5-viewport suite                                                                                                                                                                                                                                                                                          |

---

## 3. Feature-First `playground/src/` Tree

```text
playground/src/
├── main.tsx                        # React root mount (index.css, <StrictMode><App /><VercelAnalytics /></StrictMode>)
├── not-found.ts                    # Interactive 404 meadow runtime (live wandering <nomi-bot>, createMeadowAnimator, companion swap, signature & theme toggle)
├── App.tsx                         # Top-level page shell, <AppErrorBoundary>, <SectionFallback>, <TooltipProvider>, lazy-split below-fold hydration (useBelowFoldReady) & section composition
├── index.css                       # Ordered @import entrypoint ONLY
├── config/
│   └── site.ts                     # Runtime SITE_CONFIG metadata, links & privacy note (static SEO/JSON-LD/PWA live in index.html & public/)
├── docs/                           # Modular Fumadocs 17 /docs portal (docs-app.tsx, router.tsx, source.ts, layout-options.tsx, mdx-components.tsx, companion-preview.tsx, docs-callout.tsx, docs-tabs.tsx, sidebar-footer.tsx, deferred search-dialog.tsx, theme-sync.tsx, main.tsx, docs.css)
├── styles/
│   ├── fonts.css                   # Trimmed Latin-subset @font-face rules for the 3 active Fontsource variable fonts
│   ├── tokens.css                  # Light/dark semantic tokens, @theme inline, motion curves
│   ├── base.css                    # Element defaults, scroll-lock zero-shift fix, mobile-native tap/input rules, focus-visible, reduced-motion, forced-colors
│   ├── scrollbars.css              # Standards-first thin scrollbars (Firefox) + arrow-free @supports selector(::-webkit-scrollbar) (Chromium/WebKit)
│   ├── stage.css                   # GPU-promoted .site-header, pixelated canvas, .site-footer-bot ::part() styles, restrained bezel, syntax tokens, opacity-only @starting-style disclosures
│   ├── startup.css                 # Zero-RTT #startup-screen loading overlay (500ms delay) & crawler-friendly .startup-intro styles
│   └── not-found.css               # Standalone styles for interactive MPA meadow playground/404.html
├── types/
│   └── playground.ts               # Character, ThemeMode, CodeLanguage, CustomizationState, FooterPreset, MoodState, VisitAction
├── lib/
│   ├── analytics.ts                # SDK-less PostHog capture helper (proxied via /ph/capture, GPC/DNT/loopback/offline guards, stateless UUID, zero PII)
│   ├── utils.ts                    # cn(...inputs) backed by clsx + tailwind-merge
│   ├── bot-runtime.ts              # React-free Core bridge (../../../src/element.js) + memoized lazy collection loader (`loadCollection`, `ensureCharacterLoaded`) shared by `bot.ts` and zero-React `404.html`
│   ├── bot.ts                      # React hooks (`useRosterVersion`, `useCollectionStatus`) & JSX intrinsic element types re-exporting `bot-runtime.ts`
│   ├── catalog.ts                  # Lightweight static 1,177-companion metadata catalog backed by build-time catalog.generated.ts (zero pixel art or animation code)
│   ├── collections.ts              # UI collection & package taxonomy (Core, 15 bundled themes, 43 expansion collections across 14 packages) & lookup helpers
│   ├── meadow.ts                   # Offscreen-cached day/night pixel meadow renderer (stars, clouds, wildflowers)
│   ├── export.ts                   # Pure React/HTML snippet builder (Core 1-line & themed subpath/pack lines), syntax highlighter tokenizer, URL validation, presets & defaults
│   └── storage.ts                  # Safe localStorage & URL ?character= helpers
├── hooks/
│   ├── use-theme.ts                # Theme state, html.dark + color-scheme sync, cross-tab storage sync
│   ├── use-copy-to-clipboard.ts    # Race-safe clipboard copy ({ copied, copy }) with DOM selection fallback & unmount cleanup
│   ├── use-reduced-motion.ts       # Reactive matchMedia("(prefers-reduced-motion: reduce)") hook
│   ├── use-character-route.ts      # ?character=<id> & section hash sync (keeps canonical static document.title intact)
│   └── use-playground-state.ts     # Consolidated customization & playback state with deferred code derivation
├── components/
│   ├── analytics/
│   │   └── vercel-analytics.tsx    # Production & non-loopback guarded <Analytics /> wrapper (@vercel/analytics/react)
│   ├── brand/
│   │   ├── nomibot-mark.tsx        # Crisp pixel-geometry Twig CRT + scarf SVG brand mark
│   │   └── pixel-accents.tsx       # Terminal window dots ornament (aria-hidden)
│   ├── layout/                     # SkipLink, decluttered SiteHeader (Studio/Guide/Docs + mobile Docs & MobileNavMenu Popover), ThemeToggle, 2-row SiteFooter colophon (deferred <nomi-footer> via hydrateBot + Buy me a coffee)
│   ├── states/                     # AppErrorBoundary, ErrorState (stale-chunk detection & recovery), zero-CLS SectionFallback
│   └── ui/                         # Pure shadcn/ui Radix primitives (Badge, Button, Card, Field, Input, Label, Popover, Select, Separator, Switch, Tabs, Tooltip)
└── features/
    ├── hero/                       # Clean MeadowStage + nomi-bot, fixed-height neutral MoodBadge, Primary/Secondary CTAs, locked-grid Try live bar
    ├── roster/                     # Split-Pane Companion Browser (#companions): desktop vertical Collection Rail (aria-pressed nav + hover/focus prefetch), mobile Radix Select + search/utility bar, incrementally revealed content-visibility: auto lazy tile grid (shared IntersectionObserver + rAF-batched React.memo portraits) & upgraded Docked Inspector
    ├── studio/                     # Anchored Light & Dark nomi-footer previews (#footer-studio, min-h-35), 6 visit triggers, 4 presets & lazy-mounted Customize panel (<form id="styles"> shell always present)
    ├── exporter/                   # Full-width vertical workspace ("Drop it into your footer", #install-guide): scrollable npm install bar, clean React/HTML & Light/Dark code card, and 4-column integration highlights strip
    ├── guide/                      # Generic "How NomiBot works" interactive gesture, daily routine, privacy & lightweight footprint cards (#how-it-works)
    └── character-lab/              # Local dev-only Character Lab Workbench (index.tsx, inspector-workbench.tsx, loupe-panel.tsx, collection-sheet.tsx, sprite.tsx, descriptions.ts) lazy-loaded at /character-lab under import.meta.env.DEV in App.tsx (excluded from prod builds)
```

---

## 4. Custom Element Bridge & Synchronization

1. **Lean Core Registration & Lazy Collection Loading (`lib/bot.ts`, `lib/catalog.ts`, `lib/collections.ts`):** Importing `../../../src/element.js` registers `<nomi-bot>` and `<nomi-footer>` once with Core 17 synchronously, while `lib/catalog.ts` (backed by build-time `catalog.generated.ts`) supplies immediate metadata for all 1,177 companions across 14 packages and 59 collections with zero pixel art or animation code in the initial bundle. Bundled themes and optional expansion collections load on demand via memoized `loadCollection(collection)` / `ensureCharacterLoaded(id)` calls (triggered on deep-links, rail hover/focus prefetch, collection selection, viewport-intersecting portrait tiles, and 404 swaps), calling `Bot.register(...)` to live-upgrade mounted elements seamlessly and notifying per-collection `useCollectionStatus(collection)` (`useSyncExternalStore`) subscribers so portraits re-render with zero CLS and no unrelated re-render churn. `lib/collections.ts` supplies package and collection taxonomy across Core, the 15 bundled themes, and all 43 expansion collections for the Split-Pane Companion Browser and package-aware exporter.
2. **Synchronized Playback & Moods:**
   - The hero stage `<nomi-bot>` and the two `<nomi-footer>` sandboxes (Light & Dark) reflect the active `character`, `mode` (`auto`, `signature`, or any of the 20 animation modes), and `paused` state.
   - Listening to `nomibot-mood` on `document` updates the live mood badge (`Wary`, `Curious`, `Friendly`, `Affectionate`) whenever a visitor pets, taps, or tosses any instance of the active character.
   - Triggering a credit visit (`tour`, `credit`, `cross`, `sit`, `peek`, `lean`) calls `.greet(visit)` on the footer preview bots and returns animation mode to `auto`.
3. **Offscreen-Cached Meadow (`lib/meadow.ts`):** Static sky gradients, moon/sun, hills, pine silhouettes, and terrain tiles render once into an offscreen buffer keyed by `(width, height, dark)`. Dimensions come from `ResizeObserver` `entry.contentRect` (zero synchronous `clientWidth`/`clientHeight` reflow on initial mount). Animation frames only composite lightweight moving clouds, twinkling stars, and swaying wildflowers, pausing automatically when offscreen, tab-hidden, or under `prefers-reduced-motion`.

---

## 5. Vercel Routing, Caching & Persistence Contract

- **Base Path, MPA Build, Redirect & Caching:** `playground/vite.config.ts` locks `base: "/"` and `appType: "mpa"` with multi-entry Rolldown inputs (`index.html`, `docs.html`, and `404.html`), `es2022` target, `cssCodeSplit`, `assetsInlineLimit: 4096`, content-hashed `assets/[name]-[hash]` filenames, Rolldown `codeSplitting.groups` (`react`, `pack-*`, `nomibot`), lazy-split below-fold feature chunks (`FooterStudio`, `CodeExporter`, `PlayGuide`), scoped `/docs` dev/preview middleware & static `docs-search.json` generation (`scripts/docs-vite.ts`), and a `/ph/capture` dev/preview proxy. Repo-root `vercel.json` stays domain-agnostic and configures `framework: "vite"`, `installCommand: "npm ci --prefix playground"`, `buildCommand: "npm run build --prefix playground"`, `outputDirectory: "playground/dist"`, `cleanUrls: true`, `git.deploymentEnabled: false`, security + `Cache-Control` headers (immutable 1-year `/assets/*`, 30-day icons with `stale-while-revalidate=86400` on `/icons/*`, 1-hour `og-image.jpg`/`manifest.webmanifest`/`robots.txt`/`sitemap.xml`/`llms.txt`, `public, max-age=3600, stale-while-revalidate=86400` on `/docs-search.json`, explicit `public, max-age=0, must-revalidate` on `/`, `/index.html`, `/docs`, `/docs/(.*)`, `/docs.html`, `/404`, and `/404.html`, and `no-store` on `/ph/capture`), scoped `/docs/:path+` → `/docs` clean-URL rewrite for the Fumadocs portal, and `/ph/capture` PostHog rewrite — with **no global SPA catch-all rewrite** so unknown paths return a true **HTTP 404** via `404.html` at `https://try-nomibot.vercel.app/`. The legacy `nomibot-app.vercel.app` domain remains attached to the same Vercel project via a **Vercel Project Domain Redirect** (`redirect: "try-nomibot.vercel.app"`, HTTP 308) executed at the Vercel Edge layer before deployment routing (persisting across deploys/rollbacks and preserving paths and query parameters such as `/?character=orbit` without duplicating a host redirect in `vercel.json`).
- **SEO, PWA & Brand Assets (`playground/public/`):** Derived pixel-crisp from `bot.svg`: `favicon.ico` (16/32/48), `icons/favicon-16x16.png`, `icons/favicon-32x32.png`, `apple-touch-icon.png` (180×180), `icons/icon-192.png`, `icons/icon-512.png`, `icons/icon-maskable-192.png`, `icons/icon-maskable-512.png`, evergreen Light Editorial Card `og-image.jpg` (1200×630 progressive 4:4:4 JPEG with evergreen badges and zero static byte or character counts), `manifest.webmanifest` (relative `./` URLs), `robots.txt`, `sitemap.xml`, and `llms.txt`, synchronized with `playground/index.html` (Google Search Console verification, `@graph` JSON-LD, FOUC/FOUT preloads, `#startup-screen`, crawler-friendly `.startup-intro`) and runtime links in `playground/src/config/site.ts`. Every `<a>` carries a descriptive `title` attribute and every form control carries an explicit `name`/`id`.
- **URL State & Canonical Title:**
  - `document.title` remains fixed at `"NomiBot — Tiny pixel companions that live on your footer"` across character switches.
  - `?character=<id>` selects any companion on initial load and updates via `history.replaceState` without reloading.
  - Section anchors (`#companions`, `#footer-studio`, `#install-guide`, `#how-it-works`) provide smooth in-page navigation with `scroll-margin-top: 4.5rem`.
- **Browser Storage & Privacy Boundary:**
  - `nomibot.theme`: `"light" | "dark"` user override (absent = follow system preference; origin-scoped per domain).
  - `nomibot.<id>.trust.v1` & `nomibot.<id>.trust.v1.time`: Per-character trust score managed strictly locally by the zero-network library runtime (origin-scoped per domain).
  - Playground analytics (`@vercel/analytics` + SDK-less PostHog via `/ph/capture`) are strictly cookie-free, disabled on dev/loopback hosts, respect GPC/DNT, never persist a visitor ID, and never transmit user-typed credit text or URLs.
