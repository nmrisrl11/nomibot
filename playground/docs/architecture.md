# NomiBot Playground — Architecture (`playground/docs/architecture.md`)

NomiBot intentionally splits its **published zero-dependency runtime** (repository root) from its **interactive documentation & playground application** (`playground/`). This document describes the stack, module boundaries, runtime bridge, and GitHub Pages deployment architecture.

---

## 1. Dual-Package Boundary (Critical Invariant)

```text
nomibot/ (Repository Root — Published npm Package)
├── index.js                # Thin React 18+ wrapper (optional peer)
├── index.d.ts              # Public TypeScript declarations (NomiBotProps, NomiBotCharacter)
├── src/                    # Vanilla ES modules (element, bot, footer, characters, profiles, heads, signatures, drag, credits, memory, routines, reactions, sprites, draw, timing)
├── nomibot.js              # Generated esbuild IIFE/ESM bundle (gitignored, <= 25 kB tarball cap)
├── tests/                  # Library Playwright + npm pack budget tests
└── playground/             # Private React 19 + Vite 8 + TS 7 + Tailwind v4 App (GitHub Pages)
    ├── package.json        # Private manifest & lockfile — NEVER leaks into root npm package
    ├── public/             # Static SEO/PWA/icon assets (bot.svg, favicon.ico, icons/*, apple-touch-icon.png, og-image.jpg, manifest.webmanifest, robots.txt, sitemap.xml, llms.txt)
    ├── docs/               # Playground design & engineering documentation
    ├── src/                # Feature-first React application
    └── tests/              # End-to-end Playwright playground suite (site.test.mjs)
```

### Protecting the 25 kB Library Budget

- Root `package.json` declares `"files": ["nomibot.js", "index.js", "index.d.ts"]` with zero `dependencies`.
- `npm.cmd run check:pack` executes `tests/package.mjs`, verifies the exact 5-file npm tarball (`README.md`, `index.d.ts`, `index.js`, `nomibot.js`, `package.json`), and fails if the compressed archive exceeds **25,000 bytes** (verified at **23,839 bytes** including the crisp inline SVG pause/play icon in `src/footer.js` and Twig `Bot.preview` / default-character guard in `src/bot.js`).
- The playground imports root library source directly (`../../../src/element.js`, `../../../src/profiles.js`, `../../../src/sprites.js`, plus `../../../index` types) enabled by `server.fs.allow: [".."]` in `playground/vite.config.ts`. During `vite build`, Vite bundles those modules into `playground/dist/` without touching root outputs.

---

## 2. Playground Tech Stack

| Layer            | Technology                                                   | Notes                                                                                                           |
| :--------------- | :----------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------- |
| UI Framework     | **React 19** (`react` 19.3.x)                                | Concurrent primitives (`useDeferredValue`, `useId`) & render-time derivation                                    |
| Build & Dev      | **Vite 8** (`@vitejs/plugin-react`, `@tailwindcss/vite`)     | `base: "/nomibot/"`, `@` alias, `es2022`, `cssCodeSplit`, Rolldown `react`/`radix`/`icons` chunks               |
| Type System      | **TypeScript 7** (`strict`, `noUnusedLocals/Parameters`)     | Zero `any`, zero `@ts-ignore` / `@ts-expect-error`, `--incremental` CI cache                                    |
| Styling          | **Tailwind CSS v4** + modular `src/styles/*`                 | Warm Retro-Terminal Meadow semantic tokens, arrow-free Chromium scrollbars, `tw-animate-css`                    |
| Component System | **shadcn/ui** (`radix-nova`, unified `radix-ui` primitives)  | Accessible Select, Tabs, Switch, Tooltip, Card, Badge, Button                                                   |
| Icons            | **Lucide React** (strict `*Icon` suffix imports)             | Paired with bespoke Twig SVG brand mark & terminal window dots                                                  |
| Fonts            | Self-hosted `@fontsource-variable/*` (Latin subsets)         | All 3 active Latin variable `.woff2` fonts preloaded in `index.html`; trimmed `@font-face` rules in `fonts.css` |
| Quality Tooling  | **OXC** (`oxlint`, `oxfmt`) + `tailwind-lint` + **Lefthook** | Parallel/multithreaded local Git hooks + grouped multi-job cached GitHub Actions CI                             |
| E2E Testing      | **Node test runner + Playwright** (Chromium)                 | DOM, zero-CLS, SVG pause icon, SEO assets, keyboard, storage, export & 5-viewport suite                         |

---

## 3. Feature-First `playground/src/` Tree

```text
playground/src/
├── main.tsx                        # React root mount (index.css, loadBot(), <StrictMode><App /></StrictMode>)
├── App.tsx                         # Top-level page shell, <TooltipProvider>, progressive below-fold mounting (useProgressiveMount) & section composition
├── index.css                       # Ordered @import entrypoint ONLY
├── config/
│   └── site.ts                     # Single source of truth for SITE_CONFIG, canonical URL, links, @graph JSON-LD & PWA manifest
├── styles/
│   ├── fonts.css                   # Trimmed Latin-subset @font-face rules for the 3 active Fontsource variable fonts
│   ├── tokens.css                  # Light/dark semantic tokens, @theme inline, motion curves
│   ├── base.css                    # Element defaults, scroll-lock zero-shift fix, mobile-native tap/input rules, focus-visible, reduced-motion, forced-colors
│   ├── scrollbars.css              # Standards-first thin scrollbars (Firefox) + arrow-free @supports selector(::-webkit-scrollbar) (Chromium/WebKit)
│   └── stage.css                   # GPU-promoted .site-header, pixelated canvas, .site-footer-bot ::part() styles, restrained bezel, syntax tokens, opacity-only @starting-style disclosures
├── types/
│   ├── playground.ts               # Character, ThemeMode, CodeLanguage, CustomizationState, FooterPreset, MoodState, VisitAction
│   └── nomibot-src.d.ts            # Ambient module declarations for ../../../src/profiles.js & ../../../src/sprites.js
├── lib/
│   ├── utils.ts                    # cn(...inputs) backed by clsx + tailwind-merge
│   ├── bot.ts                      # Typed bridge to ../../../src/{element,profiles,sprites}.js & 17-character metadata (accent, shade, eyes, signature, trait)
│   ├── meadow.ts                   # Offscreen-cached day/night pixel meadow renderer (stars, clouds, wildflowers)
│   ├── export.ts                   # Pure React/HTML snippet builder, syntax highlighter tokenizer, URL validation, presets & defaults
│   └── storage.ts                  # Safe localStorage & URL ?character= helpers
├── hooks/
│   ├── use-theme.ts                # Theme state, html.dark + color-scheme sync, cross-tab storage sync
│   ├── use-copy-to-clipboard.ts    # Race-safe clipboard copy ({ status, copied, failed, copy, reset }) with DOM selection fallback & unmount cleanup
│   ├── use-reduced-motion.ts       # Reactive matchMedia("(prefers-reduced-motion: reduce)") hook
│   ├── use-character-route.ts      # ?character=<id> & section hash sync (keeps canonical static document.title intact)
│   └── use-playground-state.ts     # Consolidated customization & playback state with deferred code derivation
├── components/
│   ├── brand/
│   │   ├── nomibot-mark.tsx        # Crisp pixel-geometry Twig CRT + scarf SVG brand mark
│   │   └── pixel-accents.tsx       # Terminal window dots ornament (aria-hidden)
│   ├── layout/                     # SkipLink, decluttered SiteHeader (Studio/Guide/Docs), ThemeToggle, 2-row SiteFooter colophon (live <nomi-footer> + Buy me a coffee)
│   └── ui/                         # Pure shadcn/ui Radix primitives (Badge, Button, Card, Field, Input, Label, Select, Separator, Switch, Tabs, Tooltip)
└── features/
    ├── hero/                       # Clean MeadowStage + nomi-bot, fixed-height neutral MoodBadge, Primary/Secondary CTAs, locked-grid Try live bar
    ├── roster/                     # 17-companion selector grid (#companions) with uniform primary active state
    ├── studio/                     # Anchored Light & Dark nomi-footer previews (#footer-studio, min-h-35), 6 visit triggers, 4 presets & lazy-mounted Customize panel (<form id="styles"> shell always present)
    ├── exporter/                   # Terminal npm install bar + integration highlights card, React/HTML & Light/Dark controls, highlighted code card (#install-guide)
    └── guide/                      # Generic "How NomiBot works" interactive gesture, daily routine, privacy & weight cards (#how-it-works)
```

---

## 4. Custom Element Bridge & Synchronization

1. **Single Lazy Registration (`lib/bot.ts`):** Importing `../../../src/element.js` registers `<nomi-bot>` and `<nomi-footer>` once in the browser's `CustomElementRegistry` and exposes `Bot.roster` enriched with profile colors (`accent`, `shade`, `eyes`).
2. **Synchronized Playback & Moods:**
   - The hero stage `<nomi-bot>` and the two `<nomi-footer>` sandboxes (Light & Dark) reflect the active `character`, `mode` (`auto`, `signature`, or any of the 20 animation modes), and `paused` state.
   - Listening to `nomibot-mood` on `document` updates the live mood badge (`Wary`, `Curious`, `Friendly`, `Affectionate`) whenever a visitor pets, taps, or tosses any instance of the active character.
   - Triggering a credit visit (`tour`, `credit`, `cross`, `sit`, `peek`, `lean`) calls `.greet(visit)` on the footer preview bots and returns animation mode to `auto`.
3. **Offscreen-Cached Meadow (`lib/meadow.ts`):** Static sky gradients, moon/sun, hills, pine silhouettes, and terrain tiles render once into an offscreen buffer keyed by `(width, height, dark)`. Dimensions come from `ResizeObserver` `entry.contentRect` (zero synchronous `clientWidth`/`clientHeight` reflow on initial mount). Animation frames only composite lightweight moving clouds, twinkling stars, and swaying wildflowers, pausing automatically when offscreen, tab-hidden, or under `prefers-reduced-motion`.

---

## 5. GitHub Pages Routing & Persistence Contract

- **Base Path & Build Optimization:** `playground/vite.config.ts` locks `base: "/nomibot/"` with `es2022` target, `cssCodeSplit`, `assetsInlineLimit: 4096`, content-hashed `assets/[name]-[hash]` filenames, and Rolldown `codeSplitting.groups` (`react`, `radix`, `icons`) so all assets resolve cleanly at `https://nmrisrl11.github.io/nomibot/`.
- **SEO, PWA & Brand Assets (`playground/public/`):** Derived pixel-crisp from `bot.svg`: `favicon.ico` (16/32/48), `icons/favicon-16x16.png`, `icons/favicon-32x32.png`, `apple-touch-icon.png` (180×180), `icons/icon-192.png`, `icons/icon-512.png`, `icons/icon-maskable-192.png`, `icons/icon-maskable-512.png`, evergreen Light Editorial Card `og-image.jpg` (1200×630 progressive 4:4:4 JPEG, no static character count), `manifest.webmanifest` (relative `./` URLs), `robots.txt`, `sitemap.xml`, and `llms.txt`, synchronized with `playground/src/config/site.ts` and `playground/index.html` (`@graph` JSON-LD, FOUC/FOUT preloads, `<noscript>` fallback). Every `<a>` carries a descriptive `title` attribute and every form control carries an explicit `name`/`id`.
- **URL State & Canonical Title:**
  - `document.title` remains fixed at `"NomiBot — Tiny pixel companions that live on your footer"` across character switches.
  - `?character=<id>` selects any of the 17 companions on initial load and updates via `history.replaceState` without reloading.
  - Section anchors (`#companions`, `#footer-studio`, `#install-guide`, `#how-it-works`) provide smooth in-page navigation with `scroll-margin-top: 4.5rem`.
- **Browser Storage Keys (Client-Only):**
  - `nomibot.theme`: `"light" | "dark"` user override (absent = follow system preference).
  - `nomibot.<id>.trust.v1` & `nomibot.<id>.trust.v1.time`: Per-character trust score managed by the library runtime.
