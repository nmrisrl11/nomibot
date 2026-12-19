# NomiBot — Agent Instructions (`AGENTS.md`)

> **NomiBot** is a lightweight, zero-dependency, MIT-licensed interactive pixel-art footer companion library (`nomibot@1.0.0` on npm — led by **Twig**, with Core 17 loaded by default and 15 bundled themes: AI Agents, Arcade, Cafe, Cloud, Cyber, DevTools, Everyday, Fantasy, Frameworks, Languages, Nature, Ocean, Space, Studio, and Transit available via opt-in subpaths inside the base package, plus 13 optional `@nomibot/*@1.0.0` expansion packages covering 43 additional collections) paired with a private React 19 + Vite 8 + TypeScript 7 + Tailwind CSS v4 + shadcn/ui (Radix UI) playground and Fumadocs `/docs` documentation portal deployed to Vercel (`https://try-nomibot.vercel.app/` and `https://try-nomibot.vercel.app/docs`).
>
> **Tagline:** _Tiny pixel companions that live on your footer._

---

## 1. Documentation Map

Read the relevant guide before modifying the published library, character roster, or playground UI:

### Published Library (`docs/`)

| Document                       | Purpose                                                                                                           |
| :----------------------------- | :---------------------------------------------------------------------------------------------------------------- |
| `README.md`                    | Public npm & GitHub overview, quick-start snippets, Core table, bundled themes, and optional expansions           |
| `docs/README.md`               | Documentation index linking guides, expansion rosters, and visual references                                      |
| `docs/npm.md`                  | Full integration guide for React (`nomibot`), browser bundles (`nomibot/element`), plain HTML, and `@nomibot/*`   |
| `docs/characters.md`           | Complete base roster, behavior fields, sprite/head/signature pipeline, and onboarding / expansion authoring guide |
| `docs/expansion-publishing.md` | Expansion package rehearsal, verification, and npm OIDC trusted publishing workflow                               |
| `docs/release-batches.md`      | Release ledger and subject boundaries across base Developer Universe and all 13 published `@nomibot/*` expansions |
| `expansions/README.md`         | Authoring, building, and testing optional `@nomibot/*` expansion packages separately from the base library        |
| `CHANGELOG.md`                 | Release history across base `nomibot` and all published `@nomibot/*` expansion packages, plus migration notes     |

### Playground Documentation (`playground/README.md` & `playground/docs/`)

| Document                                 | Purpose                                                                                                |
| :--------------------------------------- | :----------------------------------------------------------------------------------------------------- |
| `playground/README.md`                   | Playground showcase overview, package boundary, stack, analytics, and local setup                      |
| `playground/docs/brand.md`               | NomiBot & Twig brand story, Warm Retro-Terminal Meadow identity, core matrix, voice & microcopy        |
| `playground/docs/design-system.md`       | Light & dark semantic tokens, typography stack, concentric radii, modular CSS map, scrollbar & a11y    |
| `playground/docs/architecture.md`        | Dual-repo boundary, React 19 / Vite 8 / Tailwind v4 stack, feature-first tree, Vercel MPA routing      |
| `playground/docs/mvp.md`                 | Playground landing page, hero stage, companion roster, footer studio, exporter, and guide acceptance   |
| `playground/docs/implementation-plan.md` | Phased playground overhaul plan, migration milestones, and verification checklist                      |
| `playground/docs/roadmap.md`             | Post-MVP playground enhancements and strict scope boundaries                                           |
| `playground/docs/references.md`          | Design engineering, shadcn/ui, Modern Web Guidance, motion craft, and pixel-companion UX references    |
| `playground/docs/development.md`         | Local dev setup, installed agent skills inventory & update flow, CI/lint/test gates, Vercel deployment |
| `playground/docs/handoff.md`             | Verified toolchain, locked-in conventions, architecture snapshot, and maintenance guide                |

### Installed Project Skills (`.agents/skills/` & `skills-lock.json`)

- Start a fresh session or handoff with **`$load-project-context`**; use **`$sync-and-push`** when asked to sync docs, commit, and push.
- Run **`$review-ui-quality`** and **`$audit-seo-and-discovery`** before shipping playground UI or metadata updates.
- Pull in **`shadcn`**, **`vercel-react-best-practices`**, **`web-design-guidelines`**, **`frontend-a11y`**, **`emil-design-eng`**, **`break-ui`**, **`fix-layout-shift`**, **`mobile-native`**, **`animation-performance`**, and **`frontend-design`** only when relevant to the current task.
- Always install or update skills via `npx.cmd skills@latest` — never hand-copy skill folders from other repositories.

---

## 2. Repository Layout & Strict Library Isolation

NomiBot maintains an unbreakable boundary between the published `nomibot` npm library (root) and the private playground app (`playground/`):

1. **Zero Runtime Dependencies on npm (Single-Package Base + Optional Expansions, MIT):**
   - Root `package.json` publishes **25 files** (MIT License) with zero runtime dependencies: `README.md`, `LICENSE`, `package.json`, `index.js`, `index.d.ts`, `nomibot.js` (Core 17 standalone), `bots.js`, `bots.d.ts` (tree-shakeable single-bot ESM exports for all 300 bundled themed companions), `packs/pack.d.ts`, and `packs/{ai,arcade,cafe,cloud,cyber,devtools,everyday,fantasy,frameworks,languages,nature,ocean,space,studio,transit,all}.js` (self-registering collection subpaths that work identically in ESM and plain HTML in any load order).
   - The floating top-right `#pause` button (`||`) on `<nomi-footer>` is **opt-in** as of `v1.0.0` (`showPause` in React / `pause-control` in HTML, default `false`), while programmatic `paused`, `prefers-reduced-motion: reduce`, and offscreen/hidden-tab auto-pause always work out of the box.
   - Optional `@nomibot/*` expansion packages (13 public MIT packages at `1.0.0`, 43 collections, 860 companions, peering on `nomibot` `^0.6.0 || ^0.7.0 || ^1.0.0`, each shipping `LICENSE`) live in `expansions/` and emit into gitignored `dist/expansions/<slug>/` via `node scripts/expansions.mjs`. Never fold optional expansions into `nomibot/all`, the base ID union, or the base npm archive.
   - Never add runtime dependencies, UI libraries, fonts, CSS, or playground assets to root `package.json`, `src/`, or `expansions/`.
2. **Compressed Package Guard:**
   - Core `nomibot.js` (`<= 58,000 B` raw / `<= 22,000 B` gzip), every collection pack under `packs/` (`<= 9,000 B` gzip), `packs/all.js` (`<= 58,000 B` gzip), `bots.js` (`<= 60,000 B` gzip), the packed base npm tarball (`<= 215,000 B`), and every expansion archive (`<= 215,000 B`) must stay within the guards enforced by `npm.cmd run check:pack` (`tests/package.mjs` and `tests/expansions.mjs`).
3. **Never Hand-Edit Generated Build Outputs:**
   - Root `nomibot.js`, `bots.js`, `bots.d.ts`, `packs/`, and `dist/expansions/` are gitignored and generated from `src/` by `node scripts/build.mjs` (`npm.cmd run build`) and from `expansions/` by `node scripts/expansions.mjs`. Always edit source modules under `src/` (Core 17 in `src/profiles.js`, `src/heads.js`, `src/signatures.js`; bundled themes in `src/collections/*.js`) or `expansions/<slug>/`.
4. **Playground Isolation & Direct Source Imports:**
   - `playground/` has its own private `package.json` and `package-lock.json`.
   - It imports Core eagerly (`../../../src/element.js`) alongside a build-time-derived static metadata catalog (`playground/src/lib/catalog.generated.ts` generated by `playground/scripts/generate-catalog.mjs` and verified by `playground/tests/catalog.test.mjs`) and lazy-loads all 15 bundled themes (`../../../src/collections/packs/*.js`) and 43 expansion collections (`../../../expansions/<slug>/<group>.js`) on demand (RLE-optimized and stripped of dev-only copy during `vite build` via `optimizePixelCollections` in `playground/vite.config.ts`), enabled by `server.fs.allow: [".."]`. After changing custom element definitions in `src/`, reload the browser so the updated element registers.
5. **Privacy & Analytics Boundary:**
   - The published `nomibot` npm library is 100% zero-network and local-only: per-character trust memory (`nomibot.<id>.trust.v1` and `nomibot.<id>.trust.v1.time`) stays strictly in `localStorage` with zero accounts, analytics, or network requests (the playground also stores theme preference in `nomibot.theme`).
   - The private playground uses cookie-free, privacy-first analytics only in production on non-loopback hosts: Vercel Web Analytics (`@vercel/analytics` in `playground/package.json`) and SDK-less PostHog (`playground/src/lib/analytics.ts` proxied via `/ph/capture`, stateless per-event UUID, `$process_person_profile: false`, `$geoip_disable: true`, respecting GPC/DNT and offline state, zero PII).

---

## 3. Feature-First Folder Structure (`playground/src/`)

Organize `playground/src/` by domain feature and clear responsibility:

```text
playground/
├── index.html, docs.html, 404.html   # MPA entries (studio, Fumadocs /docs portal, interactive 404)
├── content/docs/                     # 11 MDX documentation source pages for the /docs portal
├── scripts/                          # Build helpers (`generate-catalog.mjs`, `docs-vite.ts` for `/docs` rewrite & static `docs-search.json`)
├── tests/                            # 19/19 test suite (`analytics.test.mjs`, `catalog.test.mjs`, `site.test.mjs`, `docs.test.mjs`, `character-lab.test.mjs`)
└── src/
    ├── App.tsx, main.tsx, not-found.ts, index.css
    ├── config/               # Centralized runtime site metadata & links (`site.ts`)
    ├── docs/                 # Modular Fumadocs 17 `/docs` portal (`docs-app.tsx`, `router.tsx`, `source.ts`, `layout-options.tsx`, `mdx-components.tsx`, `companion-preview.tsx`, `docs-callout.tsx`, `docs-tabs.tsx`, `sidebar-footer.tsx`, deferred `search-dialog.tsx`, `theme-sync.tsx`, `main.tsx`, `docs.css`)
    ├── components/
    │   ├── analytics/        # Production-guarded Vercel Web Analytics wrapper (`vercel-analytics.tsx`, mounted on `/` and `/docs`)
    │   ├── brand/            # Bespoke Twig SVG logo mark & terminal dots ornament
    │   ├── layout/           # Shared page chrome (SiteHeader, MobileNavMenu, SiteFooter, SkipLink, ThemeToggle)
    │   ├── states/           # Runtime ErrorBoundary, ErrorState & zero-CLS SectionFallback
    │   └── ui/               # shadcn/ui (Radix) primitives ONLY — zero business logic
    ├── features/             # Domain modules grouped by responsibility
    │   ├── hero/             # Meadow stage, mood badge, primary/secondary CTAs, Try live bar
    │   ├── roster/           # Split-Pane Companion Browser (desktop Collection Rail, mobile Select, search/utility strip, content-visibility lazy tiles, docked inspector)
    │   ├── studio/           # Light & dark footer previews anchored above visit triggers & Customize panel
    │   ├── exporter/         # Full-width vertical exporter ("Drop it into your footer"): scrollable npm install bar, subpath/expansion-aware React/HTML code card & 4-column integration highlights strip
    │   ├── guide/            # Generic "How NomiBot works" interactive gesture & privacy/weight cards
    │   └── character-lab/    # Local dev-only Character Lab Workbench (`/character-lab` lazy route in App.tsx: 6× loupe, f=0..39 scrubber, grid overlay, 5-frame strip, viewport-lazy Collection Sheet; excluded from prod builds)
    ├── hooks/                # Reusable hooks (useTheme, useCharacterRoute, usePlaygroundState, useCopyToClipboard, useReducedMotion)
    ├── lib/                  # Pure TS helpers (analytics.ts, bot-runtime.ts, bot.ts, catalog.ts, collections.ts, meadow.ts, export.ts, storage.ts, utils.ts)
    ├── styles/               # Modular CSS (fonts.css, tokens.css, base.css, scrollbars.css, stage.css, startup.css, not-found.css)
    └── types/                # Shared playground TypeScript interfaces (playground.ts)
```

- Keep feature-specific sub-components and helpers inside `playground/src/features/<feature>/`. Promote to `components/`, `hooks/`, or `lib/` only when shared by 2+ features.
- Delete unused template files, dead code, legacy components, and orphaned CSS immediately.

---

## 4. Code Quality: DRY, SRP & Anti-Spaghetti Rules

1. **Single Responsibility Principle (SRP):**
   - Each module, hook, and component owns **one clear job**. Separate browser/state orchestration (`hooks/`, `lib/storage.ts`) from pure formatting/code generation (`lib/export.ts`, `lib/meadow.ts`) and presentational UI (`features/`).
   - Once a component approaches **~200–250 lines** or mixes state, validation, and dense JSX, extract focused sub-components or custom hooks.
2. **DRY Without Over-Abstraction:**
   - Maintain a single source of truth for runtime site metadata/links (`playground/src/config/site.ts`), the static companion catalog & lazy pack loader (`playground/src/lib/catalog.ts` + `playground/src/lib/bot.ts`, categorized by theme in `playground/src/lib/collections.ts`), customization defaults & URL validation (`playground/src/lib/export.ts`), and domain types (`playground/src/types/playground.ts`).
   - Reuse shared hooks (`useCopyToClipboard`, `useTheme`, `useCharacterRoute`, `usePlaygroundState`) instead of duplicating clipboard, storage, or validation logic.
3. **Strict TypeScript & Clean Control Flow:**
   - Zero `any`, zero `@ts-ignore` / `@ts-expect-error` (`oxlint` enforces `typescript/no-explicit-any`; `tsconfig.json` enforces `strict`, `noUnusedLocals`, `noUnusedParameters`).
   - Model UI modes and route/validation states with explicit discriminated unions (`"react" | "html"`, `"light" | "dark"`, `"idle" | "copied" | "failed"`) instead of tangled booleans.
   - Always use non-relative `@/` path aliases for cross-folder imports inside `playground/src/`.

---

## 5. Modern React 19 & Performance Rules

1. **Derive During Render — Never Mirror in `useEffect`:**
   - Compute active character metadata, URL validation errors, and generated React/HTML snippets directly during render (using `useMemo` only when computation is genuinely non-trivial). Never mirror derived values with `useEffect` + `setState`.
2. **Modern React 19 Primitives & Effect Hygiene:**
   - Use `useDeferredValue` or `useTransition` to keep typing and color picking responsive while regenerating previews or code snippets.
   - Use `useId` for accessible form labels and `aria-describedby` bindings.
   - Clean up all timers, event listeners, `IntersectionObserver`s, and `requestAnimationFrame` loops on unmount to prevent leaks or stale-state races.
3. **Canvas & Render Performance:**
   - Cache static pixel-meadow layers (`playground/src/lib/meadow.ts`) on an offscreen canvas keyed by `(width, height, dark)` so animation frames only redraw lightweight moving elements (stars, clouds, wildflowers). Pause meadow animation when offscreen, hidden, or under `prefers-reduced-motion`.
   - Apply `useMemo`, `useCallback`, and `React.memo` intentionally where they eliminate measurable re-render churn (e.g., roster tiles). Avoid cargo-cult memoization on trivial primitives.
   - Use `font-mono tabular-nums` on live counters (e.g., index readouts), fixed button widths (`w-21` on `#install`, `w-27` on `#copy-code`), locked Try-live grid tracks (`sm:grid-cols-[minmax(0,1fr)_9.5rem]`), and `min-h-35` footer preview containers for zero layout shift (CLS = 0).

---

## 6. Modular CSS, Icons, shadcn/ui, A11y & Motion

1. **Modular Tailwind v4 CSS Architecture (No Monolithic Stylesheets):**
   - Keep `playground/src/index.css` strictly as an ordered `@import` entrypoint (referenced by `components.json`, `tailwind-lint`, `.oxfmtrc.json`, and `.vscode/settings.json`):
     ```css
     @import "tailwindcss" source("./");
     @source not "./not-found.ts";
     @source not "./docs";
     @source not "./lib";
     @import "tw-animate-css";
     @import "shadcn/tailwind.css";
     @import "./styles/fonts.css";
     @import "./styles/tokens.css";
     @import "./styles/base.css";
     @import "./styles/scrollbars.css";
     @import "./styles/stage.css";
     ```
   - Theme tokens follow the **Warm Retro-Terminal Meadow** palette anchored in Twig (`#202034` midnight indigo, `#ff7335` terracotta-amber with WCAG AA `--primary` `#c34315` light / `#ff7d45` dark, `#fff3d9` warm cream, `#68f6e2` terminal mint) with self-hosted Latin variable fonts (`Bricolage Grotesque` and `Plus Jakarta Sans` preloaded in `index.html`; `JetBrains Mono` loaded with `font-display: swap` in `styles/fonts.css`).
   - For dynamic tinting, use **`color-mix(in oklab, ...)`** only — never `in oklch` with low-chroma neutrals (avoids Chromium neutral hue-shift bug).
2. **Custom Scrollbar Standard (`styles/scrollbars.css`):**
   - Use standard `scrollbar-width: thin` and `scrollbar-color` (Firefox) ensuring **>= 3:1 contrast** for the thumb against both track and container background, plus `@media (prefers-contrast: more)` overrides.
   - Never animate or transition `scrollbar-color`.
   - For arrow-free Chromium/WebKit scrollbars on Windows and macOS, scope `::-webkit-scrollbar` styles inside `@supports selector(::-webkit-scrollbar)` while resetting both `scrollbar-width: auto` and `scrollbar-color: auto` and hiding `::-webkit-scrollbar-button { display: none; }`.
3. **Strict Lucide `*Icon` Suffix Rule:**
   - Always import Lucide icons directly from `lucide-react` using the canonical **`*Icon` suffix** (`CopyIcon`, `CheckIcon`, `SunIcon`, `MoonIcon`, `PlayIcon`, `PauseIcon`, `RotateCcwIcon`, `SparklesIcon`, `XIcon`, etc.).
   - Never import unsuffixed icon names or rename aliases (`Copy as CopyIcon`). Type icon props with `type LucideIcon`.
   - After running `npx.cmd shadcn@latest add <component>`, audit the generated file in `playground/src/components/ui/` to verify `@/lib/utils` `cn` imports and `*Icon` Lucide imports.
4. **shadcn/ui (Radix UI) Primitives Over Native Controls:**
   - Compose `@/components/ui/*` Radix primitives (`Badge`, `Button`, `Card`, `Field`, `Input`, `Label`, `Popover`, `Select`, `Separator`, `Switch`, `Tabs`, `Tooltip`) instead of native `<select>` or unstyled raw controls.
   - Keep `playground/src/components/ui/` strictly business-logic-free.
   - Maintain flat, crisp active states, concentric radii (`rounded-2xl` + `p-2` → `rounded-xl`, `rounded-xl` + `p-1.5` → `rounded-lg`), and zero `backdrop-filter: blur` overlays across `/` and `/docs`; avoid decorative eyebrow pill clutter or heavy drop-shadow soup.
5. **WCAG AA Accessibility & Restrained Motion:**
   - Enforce WCAG AA contrast (`>= 4.5:1` body text, `>= 3:1` UI/focus) — use full `text-muted-foreground` or stronger, never sub-AA opacity modifiers (`/60`, `/75`) on readable text.
   - Include a Skip-to-main-content link, single `<main>`, strict `h1 -> h2 -> h3` hierarchy, fixed canonical `document.title` (`"NomiBot — Tiny pixel companions that live on your footer"` on `/`; dynamic per-route title/canonical/description/robots on `/docs`), descriptive `title` attributes on every `<a>` element (`0` untitled links), explicit `name`/`id` attributes on every form field across `/` and `/docs` (including Radix `Select` / `Switch` roots and the `/docs` `SearchDialog` input), valid `aria-controls` targets across all non-collapsed controls (including mounted Radix `<TabsContent>`), explicit `aria-label` on icon-only buttons, visible `:focus-visible` outlines, and `@media (forced-colors: active)` safe borders.
   - Animate compositor-only properties (`opacity`, `transform`) with `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (`150–200ms`); **never use `transition-all`**. Gate hover polish behind `@media (hover: hover) and (pointer: fine)` and avoid jumpy translate/scale transforms on buttons, selects, and cards. Use `@starting-style` + `transition-behavior: allow-discrete` for opacity-only disclosure panels. Respect `prefers-reduced-motion` without blanket `0.01ms` kills.
   - Prevent Radix `Select` body scroll-lock layout shift via `html body[data-scroll-locked] { margin-right: 0 !important; padding-right: 0 !important; }` in `styles/base.css`.

---

## 7. Vercel Deployment Constraints & Verification Gate

### Vercel & MPA Invariants

- Preserve `base: "/"` and `appType: "mpa"` (with `index.html`, `docs.html`, and `404.html` entries) in `playground/vite.config.ts`, plus the dev-only `/character-lab` middleware rewrite (`configureServer`, excluded from `vite preview` and `vite build`), the scoped `/docs` dev/preview rewrite & build-time `docs-search.json` static index in `playground/scripts/docs-vite.ts`, and the `/ph/capture` dev/preview proxy.
- Maintain domain-agnostic repo-root `vercel.json` (`framework: "vite"`, `installCommand: "npm ci --prefix playground"`, `buildCommand: "npm run build --prefix playground"`, `outputDirectory: "playground/dist"`, `cleanUrls: true`, `git.deploymentEnabled: false`, security + `Cache-Control` headers including explicit `/docs`, `/docs/(.*)`, `/docs.html`, `/404`, and `/404.html` `public, max-age=0, must-revalidate`, `/docs-search.json` `public, max-age=3600, stale-while-revalidate=86400`, and `/ph/capture` `no-store`, scoped `/docs/:path+` → `/docs` clean-URL rewrite for the Fumadocs portal, and `/ph/capture` PostHog rewrite — with NO global SPA catch-all rewrite so unknown paths return true HTTP 404 via `playground/404.html`). Keep the legacy `nomibot-app.vercel.app` → `https://try-nomibot.vercel.app/` permanent HTTP 308 redirect strictly at the Vercel Project Domain Redirect layer (never duplicate a host-matched redirect in `vercel.json`).
- Keep `playground/public/` SEO, PWA, and icon assets (`bot.svg`, `favicon.ico`, `icons/*`, `apple-touch-icon.png`, evergreen `og-image.jpg`, `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, `llms.txt`) synchronized with `playground/index.html` (`https://try-nomibot.vercel.app/`, Google Search Console verification, `@graph` JSON-LD, FOUC/FOUT preloads, `#startup-screen` loading shell, and crawler-friendly `.startup-intro`) and runtime links in `playground/src/config/site.ts` — keeping all user-facing copy evergreen without hardcoded character counts or byte stats.
- Preserve `?character=<id>` deep-linking and `#companions`, `#footer-studio`, `#install-guide`, and `#how-it-works` section anchor navigation.
- Local Git hooks are managed by parallel/multithreaded `lefthook.yml` (`pre-commit` runs `oxlint`, `tailwind-lint`, `oxfmt`, and `lefthook-validate`; `pre-push` runs `typecheck` in parallel with piped `check-pack` → `test`), mirroring the grouped multi-job cached `.github/workflows/ci.yml` that gates Vercel CLI prebuilt production deploys.

### Verification Gate (Windows PowerShell)

Use Node 24. On Windows PowerShell where `.ps1` execution policy may be restricted, invoke `npm.cmd` and `npx.cmd`. Run all checks from the repository root before wrapping up any milestone — **0 errors, 0 warnings**:

```powershell
npm.cmd run lint
npm.cmd run format:check
npm.cmd run typecheck
npm.cmd run check:pack
npm.cmd run lint:tailwind --prefix playground
npm.cmd test
npm.cmd run build --prefix playground
npm.cmd test --prefix playground
```
