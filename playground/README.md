![NomiBot Playground — Tiny pixel companions that live on your footer](./public/og-image.jpg)

# NomiBot Playground

**Tiny pixel companions that live on your footer.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-try--nomibot.vercel.app-ff7335?logo=vercel&logoColor=white)](https://try-nomibot.vercel.app/)
[![CI](https://github.com/nmrisrl11/nomibot/actions/workflows/ci.yml/badge.svg)](https://github.com/nmrisrl11/nomibot/actions/workflows/ci.yml)
[![nomibot on npm](https://img.shields.io/npm/v/nomibot?label=nomibot&color=cb3837&logo=npm&logoColor=white)](https://www.npmjs.com/package/nomibot)
![React 19](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)
![Vite 8](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![TypeScript 7](https://img.shields.io/badge/TypeScript-7-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-Radix_Nova-18181b?logo=shadcnui&logoColor=white)

[Live Demo](https://try-nomibot.vercel.app/) · [Docs Portal](https://try-nomibot.vercel.app/docs) · [Features](#features) · [Tech Stack](#tech-stack) · [Analytics & Privacy](#analytics--privacy) · [Local Development](#local-development) · [Verification & CI](#verification--ci) · [Docs](#documentation)

---

**NomiBot Playground** is the private interactive studio, showcase web app, and Fumadocs documentation portal hosted at [try-nomibot.vercel.app](https://try-nomibot.vercel.app/) and [try-nomibot.vercel.app/docs](https://try-nomibot.vercel.app/docs). Meet **Twig** and the full cast across the bundled `nomibot` collections (**Core**, **AI Agents**, **Arcade**, **Cafe**, **Cloud**, **Cyber**, **DevTools**, **Everyday**, **Fantasy**, **Frameworks**, **Languages**, **Nature**, **Ocean**, **Space**, **Studio**, and **Transit**) and all 13 optional `@nomibot/*` expansion packages (**Adventure**, **Ancient World**, **Creative Arts**, **Celebration**, **Culinary World**, **Digital Universe**, **Discovery**, **Earth**, **Engineering**, **Infrastructure**, **Legends & Mysteries**, **Skills & Sports**, and **Wildlife**) in a live pixel meadow, preview transparent light and dark footers, customize credits and palettes, and copy package-aware React or plain HTML code.

### Package boundary

This repository keeps an intentional, strict isolation boundary between the private web app and the published npm package:

- **Private playground (`playground/`):** Has its own [`package.json`](package.json) and `package-lock.json`, imports Core (`../src/element.js`) eagerly for a fast initial load (`53.43 kB` raw / `20.59 kB` gzip), derives lightweight searchable metadata via [`scripts/generate-catalog.mjs`](scripts/generate-catalog.mjs) (`src/lib/catalog.generated.ts`, verified by `tests/catalog.test.mjs`), and lazy-loads all 15 bundled themes and 43 expansion collections on demand as RLE-optimized `pack-*.js` chunks via `server.fs.allow: [".."]` in [`vite.config.ts`](vite.config.ts). Open `/character-lab` on the dev server (a dev-only lazy route inside the main app, excluded from production builds) for the focused Pixel-Art Creator Workbench. Production builds emit the main playground (`index.html`), the Fumadocs `/docs` portal (`docs.html`), and the `404.html` page.
- **Published library (`nomibot` on npm):** Remains **lightweight**, **MIT-licensed**, **100% zero-dependency**, **zero-network**, and guarded by `npm run check:pack` (`tests/package.mjs`). It ships **25 files** in a single-package subpath layout (`README.md`, `LICENSE`, `package.json`, `index.js`, `index.d.ts`, Core `nomibot.js`, tree-shakeable `bots.js`/`bots.d.ts`, and `packs/` for opt-in themed subpaths), pulling in none of the playground’s dependencies, fonts, CSS, or analytics.

## Features

| Feature                           | What you can do                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Interactive pixel-meadow stage    | Play with any companion on an offscreen-cached pixel-meadow canvas (pauses offscreen, hidden, or under `prefers-reduced-motion`). Try signature moves, 20 animation modes, petting (or focus + **P**), drag-and-toss physics, and the live mood badge (`Wary`, `Curious`, `Friendly`, `Affectionate`).                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Split-Pane Companion Browser      | Browse all 1,177 companions across 14 packages and 59 collections in a studio Split-Pane Companion Browser: package filter (`#roster-package-select`), desktop scrollable Collection Rail grouped by package (Lucide icons, `tabular-nums` counts, keyboard navigation, and hover/focus prefetch), grouped mobile Radix `Select` + search across names, inspirations, signatures, collections, and packages, joined Shuffle/Prev/Next controls, scroll-revealed `content-visibility: auto` lazy pixel portrait tiles (shared `IntersectionObserver` + `rAF`-batched draws), loading/error retry states, docked inspector (with clickable collection/package jump and subpath/version badges), and shareable `?character=<id>` deep links plus section anchors. |
| Light & dark Footer Studio        | Inspect side-by-side light and dark `<nomi-footer>` previews anchored above **6 visit triggers** (`Full tour`, `Heart`, `Walk across`, `Sit`, `Peek`, `Lean & nap`), **4 palette presets** (`Twig Meadow`, `Warm Paper`, `Mint Terminal`, `Terracotta`), and a collapsible **Customize** panel (credit text, validated HTTP/HTTPS link, 3 fonts, 5 sizes `12–24px`, custom surface colors, seasonal props, and credit visibility).                                                                                                                                                                                                                                                                                                                             |
| React & HTML code exporter        | Under **Drop it into your footer** (`#install-guide`), copy package-aware install commands (`npm install nomibot@1.0.0` or `npm install nomibot@1.0.0 @nomibot/<slug>@1.0.0`) from a full-width, single-line scrollable terminal bar, switch between syntax-highlighted **React** (`<NomiBot />`, emitting single-line Core, `import "nomibot/<collection>"` for bundled themes, or `"use client"` + named definition from `@nomibot/<slug>/react` for expansions) and plain **HTML** (`<nomi-footer>` with independently versioned jsDelivr pack scripts) across Light/Dark surfaces with fixed-width copy buttons, and scan the responsive 4-column integration highlights strip below.                                                                      |
| Interactive `/docs` portal        | Dedicated Fumadocs 17 MDX documentation portal (`docs.html`, 11 MDX pages in `content/docs/`, modular `src/docs/`, and `scripts/docs-vite.ts` generating a static `~150 kB` `docs-search.json` index queried by a deferred `search-dialog`) served at `https://try-nomibot.vercel.app/docs` with interactive `<CompanionPreview />` cards, `PauseIconBadge`, per-route canonical/description/robots metadata sync, Vercel Web Analytics, zero backdrop-blur, zero layout shift (`CLS = 0`), and scoped `/docs/:path*` routing that preserves true HTTP 404 responses for unknown paths.                                                                                                                                                                        |
| MPA resilience & loading craft    | Multi-entry Vite MPA (`index.html` + `docs.html` + zero-React interactive wandering `<nomi-bot>` meadow `404.html` via `src/not-found.ts` + `lib/bot-runtime.ts`, returning true HTTP 404), zero-FOUC theme initialization, zero-RTT `#startup-screen` with crawler-friendly `.startup-intro`, lazy-split, scroll/interaction-deferred below-the-fold hydration (`FooterStudio`, `CodeExporter`, `PlayGuide`, and `SiteFooter` bot via `useBelowFoldReady`) with zero-CLS `SectionFallback`, and runtime `AppErrorBoundary` + `ErrorState` with stale-chunk recovery.                                                                                                                                                                                          |
| Accessibility & restrained motion | WCAG AA contrast in light and dark themes, Skip link, mobile header exposing direct `Docs` + compact Radix `Popover` menu with `0px` scroll jitter, strict `h1 → h2 → h3` hierarchy, valid `aria-controls` targets, explicit `id`/`name` on every form field across `/` and `/docs`, zero `backdrop-filter: blur` overlays, `@media (forced-colors: active)` safe borders, zero layout shift (`CLS = 0`), `prefers-reduced-motion` support, and verified Lighthouse scores (`100` A11y / `100` Best Practices / `100` SEO, `100` Desktop Perf on `v13.9.0`).                                                                                                                                                                                                   |

## Tech stack

### UI & build

| Layer        | Technology                                                                                                                                        |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Application  | React 19 (`19.3`), TypeScript 7 (`7.0`, strict mode with `@/` path aliases)                                                                       |
| Build        | Vite 8 (`8.4`, `appType: "mpa"`, Rolldown chunk splitting for `react`, `pack-*`, and `nomibot` + lazy-split below-fold sections, `es2022` target) |
| Styling & UI | Tailwind CSS v4 (`@tailwindcss/vite`), modular CSS (`src/styles/`), shadcn/ui (`radix-nova` on `radix-ui`)                                        |
| Icons & type | Lucide React (strict `*Icon` imports) and self-hosted `@fontsource-variable/*` (`Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono`)     |

### Quality & testing

| Layer      | Technology                                                                                                                                                                                                                                                                                      |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Linting    | Oxlint (`--deny-warnings`) and `tailwind-lint` (against `src/index.css`)                                                                                                                                                                                                                        |
| Formatting | Oxfmt (code formatting and Tailwind class sorting)                                                                                                                                                                                                                                              |
| Git hooks  | Lefthook (`../lefthook.yml`) running parallel `pre-commit` and `pre-push` checks                                                                                                                                                                                                                |
| Testing    | Node test runner (`node --test`) running the **19/19** playground suite: Playwright Chromium E2E (`tests/site.test.mjs`, `tests/docs.test.mjs`, `tests/character-lab.test.mjs`, `320–1440px`), catalog parity (`tests/catalog.test.mjs`), and analytics unit tests (`tests/analytics.test.mjs`) |

### Hosting & observability

| Layer         | Technology                                                                                                                                                                                                                                                                                                         |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Hosting       | Vercel MPA static deployment (`../vercel.json`: immutable `/assets/*` caching, `/ph/capture` `no-store`, scoped `/docs/:path+` → `/docs` clean-URL rewrite, strict security headers, `cleanUrls: true`, no global SPA catch-all; legacy `nomibot-app.vercel.app` 308-redirects via Vercel Project Domain Redirect) |
| CI/CD         | GitHub Actions (`../.github/workflows/ci.yml`) grouped cached pipeline with prebuilt Vercel CLI production deploys                                                                                                                                                                                                 |
| Observability | `@vercel/analytics` (production-only pageviews) + SDK-less PostHog HTTP capture (`0 kB` SDK, `/ph/capture` proxy)                                                                                                                                                                                                  |

## Analytics & privacy

- **Published `nomibot` library:** 100% zero-network and local-only. Theme (`nomibot.theme`) and per-character trust (`nomibot.<id>.trust.v1`) live exclusively in `localStorage` with no accounts or remote storage.
- **Playground & docs pageviews:** [`src/components/analytics/vercel-analytics.tsx`](src/components/analytics/vercel-analytics.tsx) renders cookie-free `@vercel/analytics` in both the studio (`src/main.tsx`) and `/docs` portal (`src/docs/docs-app.tsx`), strictly in production builds on non-loopback hostnames.
- **SDK-less PostHog conversion events:** [`src/lib/analytics.ts`](src/lib/analytics.ts) sends lightweight HTTP `POST` requests (`keepalive: true`, `credentials: "omit"`, `referrerPolicy: "no-referrer"`) routed through the first-party `/ph/capture` rewrite proxy ([`../vercel.json`](../vercel.json) & [`vite.config.ts`](vite.config.ts)) to `https://us.i.posthog.com/i/v0/e/`.
- **Hard privacy guards:** Every event uses a fresh stateless `crypto.randomUUID()` `distinct_id` with `$process_person_profile: false` and `$geoip_disable: true`. Capture automatically no-ops in dev builds, on loopback hosts (`localhost`, `127.0.0.1`, `::1`), when offline, or when **Global Privacy Control** (`navigator.globalPrivacyControl`) or **Do Not Track** (`DNT = "1"`) is enabled. Zero cookies, zero `localStorage` tracking IDs, and zero PII.

| Event                       | Properties                                                                                                        | Trigger                                     |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `nomibot_install_copy`      | `character_id`                                                                                                    | Copying the install command                 |
| `nomibot_snippet_copy`      | `character_id`, `language`, `surface`, `credit_visible`, `has_link`, `seasonal`, `has_custom_colors`, `font_size` | Copying the generated React or HTML snippet |
| `nomibot_character_select`  | `character_id`                                                                                                    | Selecting a companion from the roster       |
| `nomibot_signature_trigger` | `character_id`                                                                                                    | Triggering a companion’s signature move     |
| `nomibot_preset_apply`      | `character_id`, `preset_id`                                                                                       | Applying a Footer Studio palette preset     |
| `nomibot_outbound_click`    | `destination` (`npm`, `github`, `docs`, `characters_doc`, `changelog`, `support`)                                 | Clicking an outbound documentation or link  |

## Architecture

`playground/src/` follows a feature-first layout with modular Tailwind v4 stylesheets and strict `@/` TypeScript aliases:

| Path                                                                                                   | Responsibility                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [index.html](index.html), [docs.html](docs.html), & [404.html](404.html)                               | Multi-entry MPA documents: studio landing page (zero-FOUC theme init, font preloads, `#startup-screen`, crawler `.startup-intro`, Google Search Console verification, `@graph` JSON-LD), Fumadocs `/docs` portal entry, and interactive meadow HTTP 404 page                                                                                                                                                                                         |
| [content/docs/](content/docs/), [src/docs/](src/docs/), & [scripts/docs-vite.ts](scripts/docs-vite.ts) | 11 MDX documentation pages, modular Fumadocs 17 portal (`docs-app.tsx`, `router.tsx`, `source.ts`, `layout-options.tsx`, `mdx-components.tsx`, `companion-preview.tsx`, `docs-callout.tsx`, `docs-tabs.tsx`, `sidebar-footer.tsx`, deferred `search-dialog.tsx`, `theme-sync.tsx`, `main.tsx`, `docs.css`), dev/preview `/docs` middleware, and build-time static `docs-search.json` generator for `https://try-nomibot.vercel.app/docs`             |
| [src/main.tsx](src/main.tsx)                                                                           | Minimal React 19 entrypoint (`index.css`, `<StrictMode><App /><VercelAnalytics /></StrictMode>`)                                                                                                                                                                                                                                                                                                                                                     |
| [src/not-found.ts](src/not-found.ts)                                                                   | Interactive 404 meadow runtime (live wandering `<nomi-bot>`, `404` monument tour, companion swap, signature move, pause/play & theme toggle)                                                                                                                                                                                                                                                                                                         |
| [src/App.tsx](src/App.tsx)                                                                             | Top-level page composition (`AppErrorBoundary`, `HeroSection`, `CompanionRoster`, and scroll/interaction-deferred lazy-split `FooterStudio`, `CodeExporter`, `PlayGuide` + `SiteFooter` `hydrateBot` via `useBelowFoldReady` with zero-CLS `SectionFallback`)                                                                                                                                                                                        |
| [src/index.css](src/index.css)                                                                         | Ordered Tailwind v4 CSS `@import` entrypoint (referenced by `components.json`, `tailwind-lint`, and Oxfmt)                                                                                                                                                                                                                                                                                                                                           |
| [src/config/site.ts](src/config/site.ts)                                                               | Runtime site metadata, tagline, external links, and privacy copy (`SITE_CONFIG`; static SEO, `@graph` JSON-LD, and PWA manifest live in `index.html` and `public/`)                                                                                                                                                                                                                                                                                  |
| [src/components/analytics/](src/components/analytics/)                                                 | Production- and host-guarded Vercel Web Analytics wrapper (`vercel-analytics.tsx`)                                                                                                                                                                                                                                                                                                                                                                   |
| [src/components/brand/](src/components/brand/)                                                         | Bespoke Twig SVG logo mark (`nomibot-mark.tsx`) and terminal window dots ornament (`pixel-accents.tsx`)                                                                                                                                                                                                                                                                                                                                              |
| [src/components/layout/](src/components/layout/)                                                       | Shared page chrome (`skip-link.tsx`, `site-header.tsx`, `mobile-nav-menu.tsx`, `theme-toggle.tsx`, `site-footer.tsx`)                                                                                                                                                                                                                                                                                                                                |
| [src/components/states/](src/components/states/)                                                       | Runtime `app-error-boundary.tsx`, `error-state.tsx` (with stale-chunk recovery), and zero-CLS `section-fallback.tsx`                                                                                                                                                                                                                                                                                                                                 |
| [src/components/ui/](src/components/ui/)                                                               | 12 business-logic-free shadcn/ui (Radix UI) primitives (`badge`, `button`, `card`, `field`, `input`, `label`, `popover`, `select`, `separator`, `switch`, `tabs`, `tooltip`)                                                                                                                                                                                                                                                                         |
| [src/features/hero/](src/features/hero/)                                                               | Hero copy, fixed-height `mood-badge.tsx`, primary/secondary CTAs, locked-grid `Try live` controls, and `meadow-stage.tsx`                                                                                                                                                                                                                                                                                                                            |
| [src/features/roster/](src/features/roster/)                                                           | Split-Pane Companion Browser (`companion-roster.tsx`, `collection-rail.tsx`, `collection-meta.ts`, `companion-toolbar.tsx`, `companion-tile.tsx`, `companion-portrait.tsx`, `companion-inspector.tsx`) with desktop Collection Rail, mobile Radix `Select`, search/utility strip, incrementally revealed `content-visibility: auto` portrait tiles (shared `IntersectionObserver` + `rAF`-batched `React.memo` draws), and upgraded docked inspector |
| [src/features/studio/](src/features/studio/)                                                           | Light & dark `footer-preview-card.tsx`, `visit-triggers.tsx`, and collapsible `customize-panel.tsx` (`studio-options-row.tsx`, `surface-colors-section.tsx`, `color-swatch-input.tsx`)                                                                                                                                                                                                                                                               |
| [src/features/exporter/](src/features/exporter/)                                                       | Full-width vertical `code-exporter.tsx` (**"Drop it into your footer"**), scrollable `install-command-bar.tsx`, clean `code-block.tsx`, and 4-column `integration-highlights.tsx` strip                                                                                                                                                                                                                                                              |
| [src/features/guide/](src/features/guide/)                                                             | `play-guide.tsx` and `gesture-card.tsx` explaining interactive gestures, daily routines, privacy, and lightweight footprint                                                                                                                                                                                                                                                                                                                          |
| [src/features/character-lab/](src/features/character-lab/)                                             | Local dev-only Character Lab Workbench (`index.tsx`, `inspector-workbench.tsx`, `loupe-panel.tsx`, `collection-sheet.tsx`, `sprite.tsx`, `descriptions.ts`) lazy-loaded at `/character-lab` under `import.meta.env.DEV` with `6×` Light/Dark loupe, `f=0..39` frame scrubber, pixel grid/bounds overlay, 5-frame strip, 2 live footers, and viewport-lazy Collection Sheet (excluded from production builds)                                         |
| [src/hooks/](src/hooks/)                                                                               | `use-theme.ts`, `use-character-route.ts`, `use-playground-state.ts`, `use-copy-to-clipboard.ts`, `use-reduced-motion.ts`                                                                                                                                                                                                                                                                                                                             |
| [src/lib/](src/lib/)                                                                                   | `analytics.ts`, `bot-runtime.ts` (React-free Core runtime & lazy collection loader shared with `404.html`), `bot.ts` (React hooks + JSX intrinsic types), `catalog.ts` (static companion metadata catalog), `collections.ts`, `meadow.ts` (offscreen-cached canvas), `export.ts`, `storage.ts`, `utils.ts`                                                                                                                                           |
| [src/styles/](src/styles/)                                                                             | Modular CSS (`fonts.css`, `tokens.css`, `base.css`, `scrollbars.css`, `stage.css`) plus standalone `startup.css` and `not-found.css`                                                                                                                                                                                                                                                                                                                 |
| [src/types/](src/types/)                                                                               | Shared playground TypeScript interfaces (`playground.ts`)                                                                                                                                                                                                                                                                                                                                                                                            |
| [public/](public/) & [tests/](tests/)                                                                  | SEO/PWA assets (`og-image.jpg`, icons, `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, `llms.txt`) and the **19/19** test suite (`analytics.test.mjs`, `catalog.test.mjs`, `site.test.mjs`, `docs.test.mjs`, `character-lab.test.mjs`)                                                                                                                                                                                                          |

To extend the companion roster, follow [Adding a character](../docs/characters.md#adding-a-character). To add shadcn primitives from `playground/`, run `npx shadcn@latest add <component>` and audit the output for `@/` aliases and Lucide `*Icon` imports.

## Local development

Use **Node.js 24** (on Windows PowerShell where `.ps1` execution policy may be restricted, invoke `npm.cmd` and `npx.cmd`). Run from the repository root:

```sh
npm ci
npm ci --prefix playground
npm run dev --prefix playground
```

Open `http://localhost:5173/`. Because Vite imports `../src/element.js` and lazy `../src/collections/packs/*` directly from source, reload the browser after editing custom element definitions so the updated element registers.

To inspect the production MPA build locally:

```sh
npm run build --prefix playground
npm run preview --prefix playground
```

### Environment variables

No environment variables are required to run locally. To test optional PostHog settings, copy [`.env.example`](.env.example) to `playground/.env.local` (analytics remain automatically disabled in `dev` and on loopback hostnames):

| Variable            | Default                    | Purpose                                                                                                            |
| ------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `VITE_POSTHOG_KEY`  | _(empty)_                  | Public write-only PostHog project API key (`phc_...`) for production conversion events. Leave blank locally.       |
| `VITE_POSTHOG_HOST` | `https://us.i.posthog.com` | PostHog ingestion host (`us.i.posthog.com` is proxied first-party via `/ph/capture`; supports `eu.i.posthog.com`). |

## Verification & CI

Run the full verification gate from the repository root (**0 errors, 0 warnings**):

```sh
npm run lint
npm run format:check
npm run typecheck
npm run check:pack
npm run lint:tailwind --prefix playground
npx playwright install chromium
npm test
npm run build --prefix playground
npm test --prefix playground
```

Use `npm run format` and `npm run lint:tailwind --prefix playground -- --fix` to apply automatic fixes. Inside a Git checkout, `npm ci` installs parallel/multithreaded [`lefthook.yml`](../lefthook.yml) hooks (`pre-commit` runs `oxlint`, `tailwind-lint`, `oxfmt`, and `lefthook validate`; `pre-push` runs `typecheck` in parallel with piped `check:pack` → `test`).

### CI & Vercel deployment

[`.github/workflows/ci.yml`](../.github/workflows/ci.yml) runs a grouped, cached multi-job pipeline on Node.js 24:

1. **`checks` matrix:** Independently verifies `Lint & Hooks`, `Format Check`, `Typecheck Playground` (incremental TS cache), and `Package Budget` (25-file MIT single-package subpath archive including `LICENSE`, plus Core/pack/tarball and expansion size guards).
2. **`test-library`:** Runs the root library browser test suite against the built `nomibot.js` bundle with cached Playwright Chromium.
3. **`build-playground`:** Builds the MPA bundle once (using `vercel build --prod` on `main` pushes when Vercel secrets are present, or `npm run build --prefix playground` on PRs) and uploads `playground-dist` + `vercel-output`.
4. **`test-playground`:** Downloads the exact built `playground-dist` artifact without rebuilding and runs `analytics.test.mjs`, `catalog.test.mjs`, `site.test.mjs` (character switching, `aria-controls`, zero CLS, exports, themes, SEO/PWA assets, and `320–1440px` viewports), `docs.test.mjs` (Fumadocs `/docs` portal, static search, theme sync, and `/` isolation), and `character-lab.test.mjs` (dev-only workbench).
5. **`deploy`:** Deploys the prebuilt Vercel artifact (`vercel deploy --prebuilt --prod`) to `https://try-nomibot.vercel.app/` only after every check and test suite succeeds on `main`.

[`../vercel.json`](../vercel.json) stays domain-agnostic, disables automatic Git deployments (`"git": { "deploymentEnabled": false }`) so unverified commits never deploy, enforces security and `Cache-Control` headers (including explicit `/docs`, `/docs/(.*)`, `/docs.html`, `/404`, and `/404.html` `public, max-age=0, must-revalidate`, `/docs-search.json` `public, max-age=3600, stale-while-revalidate=86400`, and `/ph/capture` `no-store`), rewrites `/docs/:path+` to `/docs` (clean-URL destination) for the Fumadocs portal and `/ph/capture` to PostHog US Cloud, and omits any global SPA catch-all rewrite so unknown paths return true HTTP 404 via [`404.html`](404.html). The legacy `nomibot-app.vercel.app` domain remains attached to the same Vercel project with a single-hop permanent HTTP 308 Vercel Project Domain Redirect preserving paths and query parameters (`/?character=orbit`). Publishing the `nomibot` npm package is handled separately in the [npm and mirror workflow](../docs/npm.md#publishing-and-maintaining-the-mirror).

## Documentation

### Playground docs (`playground/docs/`)

| Document                                                   | Purpose                                                                        |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------ |
| [docs/brand.md](docs/brand.md)                             | NomiBot & Twig brand story, Warm Retro-Terminal Meadow identity, microcopy     |
| [docs/design-system.md](docs/design-system.md)             | Semantic light/dark tokens, typography, concentric radii, scrollbars & a11y    |
| [docs/architecture.md](docs/architecture.md)               | Dual-repo boundary, React 19 / Vite 8 / Tailwind v4 stack & Vercel MPA routing |
| [docs/mvp.md](docs/mvp.md)                                 | Section-by-section playground acceptance criteria                              |
| [docs/implementation-plan.md](docs/implementation-plan.md) | Phased overhaul milestones and verification checklist                          |
| [docs/roadmap.md](docs/roadmap.md)                         | Post-MVP enhancements and strict scope boundaries                              |
| [docs/references.md](docs/references.md)                   | Design engineering, shadcn/ui, Modern Web Guidance & motion craft references   |
| [docs/development.md](docs/development.md)                 | Dev setup, installed agent skills inventory, CI/lint/test gates & deploy       |
| [docs/handoff.md](docs/handoff.md)                         | Verified toolchain, conventions, and maintenance guide                         |

### Published library docs

| Document                                       | Purpose                                                                             |
| ---------------------------------------------- | ----------------------------------------------------------------------------------- |
| [../README.md](../README.md)                   | Public npm & GitHub overview, quick-start snippets, core table & themed collections |
| [../docs/npm.md](../docs/npm.md)               | Full integration guide for React (`nomibot`), browser bundles, and plain HTML       |
| [../docs/characters.md](../docs/characters.md) | Complete companion roster, behavior fields, sprite pipeline, onboarding guide       |
| [../CHANGELOG.md](../CHANGELOG.md)             | Release history and migration notes                                                 |

Project-level agent skills are tracked in `../.agents/skills/` and `../skills-lock.json` and installed or updated via `npx skills@latest` (see [docs/development.md](docs/development.md)).

---

Created and maintained by [Nomer Israel (`nmrisrl11`)](https://github.com/nmrisrl11). Released under the [MIT License](../LICENSE).
