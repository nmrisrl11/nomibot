# NomiBot Playground — Implementation Plan (`playground/docs/implementation-plan.md`)

> Archived `v0.4.0–v0.5.0` initial overhaul log — superseded by **NomiBot v1.0.0** (25-file MIT single-package base, 13 optional `@nomibot/*@1.0.0` expansions, 1,177-companion Split-Pane Companion Browser, Fumadocs `/docs` portal, and interactive meadow `404.html`). See [handoff](handoff.md) and [architecture](architecture.md) for the current architecture and release state.

This plan tracks the architectural modernization and visual-craft overhaul of the NomiBot playground while keeping the root `nomibot` npm package completely isolated and within the compressed tarball guard in `tests/package.mjs`.

---

## Phase 0 — Standards, Skills & Documentation Foundation

- [x] Audit existing playground UX, companion domain metadata, Modern Web Guidance rules, and Playwright E2E test contracts.
- [x] Install fresh project-scoped agent skills into `.agents/skills/` with committed `skills-lock.json` via `npx.cmd skills@latest add`.
- [x] Update root `.oxlintrc.json` and `.oxfmtrc.json` to ignore `.agents/**` and `skills-lock.json`.
- [x] Author root `AGENTS.md` and the complete `playground/docs/` documentation suite (`brand`, `design-system`, `architecture`, `mvp`, `implementation-plan`, `roadmap`, `references`, `development`, `handoff`).

---

## Phase 1 — Design System, Dependencies & Core Foundation (`playground/`) — Complete

- [x] Install self-hosted font stack in `playground/package.json`: `@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/plus-jakarta-sans`, `@fontsource-variable/jetbrains-mono` (plus `@fontsource/silkscreen`, retired in Phase 5), `clsx`, and `tailwind-merge` (retiring unused `@fontsource-variable/geist`).
- [x] Preserve subpath base (migrated to `base: "/"` for Vercel in Phase 5) and `server.fs.allow: [".."]` in `playground/vite.config.ts`; verify `@/*` path alias in `tsconfig.json`, `vite.config.ts`, and `components.json`.
- [x] Upgrade `playground/index.html` with `<meta name="color-scheme" content="light dark">`, light/dark `<meta name="theme-color">`, zero-FOUC theme & `colorScheme` initialization script, refined metadata, and `/bot.svg` favicon.
- [x] Replace monolithic `playground/src/index.css` with ordered `@import` entrypoint delegating to `src/styles/{fonts,tokens,base,scrollbars,stage}.css` using the Warm Retro-Terminal Meadow palette (`#c34315` light / `#ff7d45` dark `--primary`, `color-mix(in oklab, ...)` only, >= 3:1 custom scrollbar contrast with arrow-free Chromium styling, respectful `prefers-reduced-motion`).
- [x] Audit & add 11 logic-free shadcn/ui Radix primitives (`Badge`, `Button`, `Card`, `Field`, `Input`, `Label`, `Select`, `Separator`, `Switch`, `Tabs`, `Tooltip`) enforcing `@/lib/utils` and Lucide `*Icon` suffix imports.
- [x] Implement `src/config/site.ts`, `src/types/playground.ts`, `src/lib/{utils,bot,meadow,export,storage}.ts` (with offscreen-cached meadow layers and `Bot.roster` bridge), 5 reusable `src/hooks/*`, and bespoke Twig SVG brand artwork (`src/components/brand/`).

---

## Phase 2 — Feature-First UI Overhaul (`playground/src/features/` & `components/layout/`) — Complete

- [x] **Layout Chrome:** `SkipLink`, decluttered editorial `SiteHeader` (GPU-promoted `.site-header` for `0px` mobile scroll jitter, `NomiBotMark`, 3 primary links `Studio`/`Guide`/`Docs`, compact `GitHub`, `ThemeToggle`, `Get NomiBot` CTA), plus a grounded 2-row `SiteFooter` colophon featuring a left-aligned live `<nomi-footer class="site-footer-bot">` (`::part(pause)` hidden, `Plus Jakarta Sans` credit), `Buy me a coffee` synced cleanly inside `Resources`, and a slimmed privacy + `Back to top` bottom bar.
- [x] **Hero Stage (`features/hero/`):** Clean monitor/stage bezel over the day/night meadow, fixed-height neutral `MoodBadge`, Primary (`Use in your footer`) & Secondary (`Try in a footer`) CTAs, locked-grid `Try live` bar (`#signature` + `#animation` Radix `Select`), neutral proof-of-craft items (`Lightweight`, `Zero deps`, `React & HTML`), and accessible stage controls (index readout, reset, pause/play).
- [x] **Companion Roster (`features/roster/`):** Responsive tile grid (`#companions`) with crisp portrait canvases, uniform terracotta-amber active state (`border-primary` + warm tint), keyboard navigation, and exact `who.name` button text compliance.
- [x] **Footer Studio (`features/studio/`):** Labeled Light & Dark `<nomi-footer>` preview frames (`min-h-35`) anchored above 6 interactive visit triggers, 4 one-click palette presets, and an opacity-only (`@starting-style`) `CustomizePanel` built with shadcn `Select`/`Input`/`Switch`/`Field` (with always-mounted `#url`) and refined color swatches.
- [x] **Code & Install Exporter (`features/exporter/`):** Copyable `$ npm install nomibot` terminal bar (`w-21` fixed button), compact `What's included` integration highlights card, `Footer.tsx` / `index.html` header with Radix `Tabs`/`Select` controls, JetBrains Mono syntax highlighting, and fixed-width (`w-27`) resilient clipboard copy feedback backed by race-safe `useCopyToClipboard`.
- [x] **Generic Play Guide (`features/guide/`):** Scannable `How NomiBot works` (`#how-it-works`) gesture, daily routine, local privacy, and lightweight footprint cards with concentric neutral icon frames.
- [x] Remove retired legacy components and unused comparison views so zero dead code remains.

---

## Phase 3 — SEO, PWA Assets, Zero-CLS Ergonomics, SVG Pause Icon, Hooks & Multi-Job CI — Complete

- [x] Centralize runtime site metadata & links (including `links.support`) in `playground/src/config/site.ts`, maintain static canonical URL, `@graph` JSON-LD, and PWA manifest in `playground/index.html` & `playground/public/manifest.webmanifest`, and generate pixel-crisp `bot.svg`-derived icon/PWA/OG/SEO assets in `playground/public/` (`favicon.ico`, `icons/*`, `apple-touch-icon.png`, evergreen Light Editorial Card `og-image.jpg` 1200×630 progressive 4:4:4 JPEG, `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, `llms.txt`); keep canonical static `document.title`; add descriptive `title` attributes on all `<a>` links (`0` untitled links) and explicit `name`/`id` attributes on all 12 Radix/HTML form controls (`0` Chrome DevTools Issues); add FOUC/FOUT preloads and Vite 8 Rolldown chunk splitting (`react`, `radix`, `icons`).
- [x] Fix arrow-free Windows Chromium scrollbars (`@supports selector(::-webkit-scrollbar)` resetting both `scrollbar-width: auto` and `scrollbar-color: auto`), Radix Select body scroll-lock zero-shift (`html body[data-scroll-locked]`), mobile-native touch rules, and calm flat motion without jumpy hover/active transforms.
- [x] Replace `<nomi-footer>` Unicode `"Ⅱ"` / `"▶"` pause glyphs (`src/footer.js`) with a CSP-safe inline SVG `<path>` (`fill: currentColor`).
- [x] Configure parallel/multithreaded `lefthook.yml` Git hooks and refactor `.github/workflows/ci.yml` into grouped multi-job cached workflows (`checks` matrix, `test-library`, `build-playground`, `test-playground`, and deployment job — migrated from `pages` to Vercel `deploy` in Phase 5).

---

## Phase 4 — Test Contract Alignment, Verification & Polish — Complete

- [x] Update `playground/tests/site.test.mjs` with `selectRadixOption` helper, static `document.title` checks, valid non-collapsed `aria-controls` assertions, zero-layout-shift assertions (character switching, Radix `Select` open, `#install` / `#copy-code` buttons, Customize `#linked` & `#show` preview stability), `<nomi-footer>` shadowRoot `#pause svg path` verification, SEO/PWA/JSON-LD discovery checks, and 5-breakpoint (`320`–`1440`px) overflow coverage.
- [x] Run the full verification gate from repository root — **all gates passed with `0 errors / 0 warnings`**:
  - `npm.cmd run lint`
  - `npm.cmd run format:check`
  - `npm.cmd run typecheck`
  - `npm.cmd run check:pack` — verified the 5-file npm tarball stays within the compressed size guard (`tests/package.mjs`)
  - `npm.cmd run lint:tailwind --prefix playground`
  - `npm.cmd test`
  - `npm.cmd run build --prefix playground` — verified `tsc --noEmit` + Vite 8 production build with Rolldown vendor chunk splitting
  - `npm.cmd test --prefix playground`
- [x] Verify the live preview across desktop & mobile in light and dark modes for typography rhythm, WCAG AA contrast, zero layout shift, arrow-free scrollbars, and zero horizontal overflow.

---

## Phase 5 — Vercel Deployment, MPA Resilience & Cookie-Free Analytics — Complete

- [x] **Vercel Infrastructure & CI Gate:** Add domain-agnostic repo-root `vercel.json` (`framework: "vite"`, `cleanUrls: true`, `git.deploymentEnabled: false`, security + `Cache-Control` headers including explicit `/404` + `/404.html` `must-revalidate` and `/ph/capture` `no-store`, `/ph/capture` PostHog rewrite, true HTTP 404 without SPA catch-all), switch `playground/vite.config.ts` to `base: "/"` + `appType: "mpa"` (`index.html` + `404.html`) + `/ph/capture` dev/preview proxy, update `.gitignore` (`.vercel/`, `!.env.example`, `!playground/.env.example`) and `playground/.env.example`, migrate `.github/workflows/ci.yml` from GitHub Pages to CI-gated Vercel CLI prebuilt production deploys (`https://try-nomibot.vercel.app/`), and keep `nomibot-app.vercel.app` attached via a permanent HTTP 308 Vercel Project Domain Redirect.
- [x] **404, ErrorBoundary & Loading States:** Add static Warm Retro-Terminal Meadow `playground/404.html` (`styles/not-found.css`), zero-RTT `#startup-screen` + crawler-friendly `.startup-intro` (`playground/index.html`, `styles/startup.css`), runtime `AppErrorBoundary` + `ErrorState` with stale-chunk recovery, and zero-CLS `SectionFallback` for progressive below-fold mounting.
- [x] **Privacy-First Playground Analytics:** Install `@vercel/analytics` (`^2.0.1`) in `playground/package.json` only (removing unused `@fontsource/silkscreen`), guard Vercel Web Analytics off on dev/loopback hosts (`components/analytics/vercel-analytics.tsx`), and add SDK-less PostHog (`lib/analytics.ts` + `tests/analytics.test.mjs`) with `/ph/capture` first-party proxying, stateless UUIDs, GPC/DNT/loopback/offline guards, and zero PII — while preserving the 5-file zero-dependency root `nomibot` npm package.
- [x] **Canonical SEO & Docs Sync:** Synchronize canonical URLs (`https://try-nomibot.vercel.app/`) across `playground/index.html`, `playground/public/{robots.txt,sitemap.xml,llms.txt,og-image.jpg}`, and all repository and playground documentation.
