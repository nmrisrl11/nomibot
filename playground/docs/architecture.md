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
    ├── public/             # Static assets (bot.svg, gallery.html redirect, originals/*.webp)
    ├── docs/               # Playground design & engineering documentation
    ├── src/                # Feature-first React application
    └── tests/              # End-to-end Playwright playground suite (site.test.mjs)
```

### Protecting the 25 kB Library Budget

- Root `package.json` declares `"files": ["nomibot.js", "index.js", "index.d.ts"]` with zero `dependencies`.
- `npm.cmd run check:pack` executes `tests/package.mjs`, verifies the exact 5-file npm tarball (`README.md`, `index.d.ts`, `index.js`, `nomibot.js`, `package.json`), and fails if the compressed archive exceeds **25,000 bytes** (verified at **23,444 bytes**).
- The playground imports root library source directly (`../../../src/element.js`, `../../../src/profiles.js`, `../../../src/sprites.js`, plus `../../../index` types) enabled by `server.fs.allow: [".."]` in `playground/vite.config.ts`. During `vite build`, Vite bundles those modules into `playground/dist/` without touching root outputs.

---

## 2. Playground Tech Stack

| Layer            | Technology                                                         | Notes                                                                                     |
| :--------------- | :----------------------------------------------------------------- | :---------------------------------------------------------------------------------------- |
| UI Framework     | **React 19** (`react` 19.3.x)                                      | Concurrent primitives (`useDeferredValue`, `useId`) + `React.lazy` gallery code-splitting |
| Build & Dev      | **Vite 8** (`@vitejs/plugin-react`, `@tailwindcss/vite`)           | Fast HMR, `base: "/nomibot/"`, `@` alias to `./src`                                       |
| Type System      | **TypeScript 7** (`strict`, `noUnusedLocals/Parameters`)           | Zero `any`, zero `@ts-ignore` / `@ts-expect-error`                                        |
| Styling          | **Tailwind CSS v4** + modular `src/styles/*`                       | Warm Retro-Terminal Meadow semantic tokens + `tw-animate-css`                             |
| Component System | **shadcn/ui** (`radix-nova`, unified `radix-ui` primitives)        | Accessible Select, Tabs, Switch, Tooltip, Card, Badge, Button                             |
| Icons            | **Lucide React** (strict `*Icon` suffix imports)                   | Paired with bespoke Twig SVG brand mark & pixel ornaments                                 |
| Fonts            | Self-hosted `@fontsource-variable/*` + `@fontsource/silkscreen`    | Zero external font requests or FOUT                                                       |
| Quality Tooling  | **OXC** (`oxlint`, `oxfmt` w/ `sortTailwindcss`) + `tailwind-lint` | Enforced in local checks and GitHub Actions CI                                            |
| E2E Testing      | **Node test runner + Playwright** (Chromium)                       | Full DOM, keyboard, storage, export, reduced-motion & viewport suite                      |

---

## 3. Feature-First `playground/src/` Tree

```text
playground/src/
├── main.tsx                        # React root mount (index.css, loadBot(), <StrictMode><App /></StrictMode>)
├── App.tsx                         # Top-level route shell (Playground vs. lazy-loaded #gallery), <TooltipProvider> & state wiring
├── index.css                       # Ordered @import entrypoint ONLY
├── styles/
│   ├── fonts.css                   # Self-hosted Fontsource font imports
│   ├── tokens.css                  # Light/dark semantic tokens, @theme inline, motion curves
│   ├── base.css                    # Element defaults, focus-visible, reduced-motion, forced-colors
│   ├── scrollbars.css              # Standards-first thin scrollbars + WebKit fallback
│   └── stage.css                   # Pixelated canvas, bezel framing, syntax tokens, @starting-style
├── types/
│   ├── playground.ts               # Character, ThemeMode, CodeLanguage, CustomizationState, FooterPreset, RouteView, MoodState, VisitAction
│   └── nomibot-src.d.ts            # Ambient module declarations for ../../../src/profiles.js & ../../../src/sprites.js
├── lib/
│   ├── utils.ts                    # cn(...inputs) backed by clsx + tailwind-merge
│   ├── bot.ts                      # Typed bridge to ../../../src/{element,profiles,sprites}.js & 17-character metadata (accent, shade, eyes, signature, trait)
│   ├── meadow.ts                   # Offscreen-cached day/night pixel meadow renderer (stars, clouds, wildflowers)
│   ├── export.ts                   # Pure React/HTML snippet builder, syntax highlighter tokenizer, URL validation, presets & defaults
│   └── storage.ts                  # Safe localStorage & URL ?character= / #gallery helpers
├── hooks/
│   ├── use-theme.ts                # Theme state, html.dark + color-scheme sync, cross-tab storage sync
│   ├── use-copy-to-clipboard.ts    # Clipboard copy with #snippet selection fallback & unmount-safe timeout
│   ├── use-reduced-motion.ts       # Reactive matchMedia("(prefers-reduced-motion: reduce)") hook
│   ├── use-favorites.ts            # Persisted gallery favorites (nomibot.gallery.stars)
│   ├── use-character-route.ts      # ?character=<id> & #gallery URL sync + document.title updates
│   └── use-playground-state.ts     # Consolidated customization & playback state with deferred code derivation
├── components/
│   ├── brand/
│   │   ├── nomibot-mark.tsx        # Crisp pixel-geometry Twig CRT + scarf SVG brand mark
│   │   └── pixel-accents.tsx       # Decorative corner brackets, companion dots & retro terminal dots (aria-hidden)
│   ├── layout/                     # SkipLink, SiteHeader, ThemeToggle, SiteFooter
│   └── ui/                         # Pure shadcn/ui Radix primitives (Badge, Button, Card, Field, Input, Label, ScrollArea, Select, Separator, Switch, Tabs, Tooltip)
└── features/
    ├── hero/                       # Meadow stage canvas + nomi-bot, mood pill, signature CTA, mode Select, stage controls
    ├── roster/                     # 17-companion selector with dynamic per-character accent rings
    ├── studio/                     # Light & Dark nomi-footer previews, 6 visit triggers, 4 palette presets & Customize drawer
    ├── exporter/                   # Terminal npm install bar, React/HTML & Light/Dark controls, highlighted code card
    ├── guide/                      # Interactive gesture cards (Tap/hover, Pet/P, Drag/toss, Daily routines, Local memory, <25 kB) & character favorites
    └── gallery/                    # Lazy-loaded 16 visitor original sheets vs. live playable companions, Starred filter, expression Select & star toggles
```

---

## 4. Custom Element Bridge & Synchronization

1. **Single Lazy Registration (`lib/bot.ts`):** Importing `../../../src/element.js` registers `<nomi-bot>` and `<nomi-footer>` once in the browser's `CustomElementRegistry` and exposes `Bot.roster` enriched with profile colors (`accent`, `shade`, `eyes`).
2. **Synchronized Playback & Moods:**
   - The hero stage `<nomi-bot>` and the two `<nomi-footer>` sandboxes (Light & Dark) reflect the active `character`, `mode` (`auto`, `signature`, or any of the 20 animation modes), and `paused` state.
   - Listening to `nomibot-mood` on `document` updates the live mood badge (`Wary`, `Curious`, `Friendly`, `Affectionate`) whenever a visitor pets, taps, or tosses any instance of the active character.
   - Triggering a credit visit (`tour`, `credit`, `cross`, `sit`, `peek`, `lean`) calls `.greet(visit)` on the footer preview bots and returns animation mode to `auto`.
3. **Offscreen-Cached Meadow (`lib/meadow.ts`):** Static sky gradients, moon/sun, hills, pine silhouettes, and terrain tiles render once into an offscreen buffer keyed by `(width, height, dark)`. Animation frames only composite lightweight moving clouds, twinkling stars, and swaying wildflowers, pausing automatically when offscreen, tab-hidden, or under `prefers-reduced-motion`.

---

## 5. GitHub Pages Routing & Persistence Contract

- **Base Path:** `playground/vite.config.ts` locks `base: "/nomibot/"` so all JS/CSS bundles resolve cleanly at `https://nmrisrl11.github.io/nomibot/`.
- **Relative Assets:** `index.html` references `/bot.svg` (rewritten by Vite `base`); JSX references relative paths (`originals/<id>.webp` in `GalleryCard`, while the header/footer logo renders inline via `NomiBotMark`).
- **URL State:**
  - `?character=<id>` selects any of the 17 companions on initial load and updates via `history.replaceState` without reloading.
  - `#gallery` switches to the Visitor Gallery view and updates `document.title` (WCAG 2.4.2).
  - `#install-guide` scrolls directly to the Code & Install Exporter section.
  - `playground/public/gallery.html` preserves legacy bookmarks by redirecting immediately to `./#gallery`.
- **Browser Storage Keys (Client-Only):**
  - `nomibot.theme`: `"light" | "dark"` user override (absent = follow system preference).
  - `nomibot.gallery.stars`: JSON array of starred companion IDs.
  - `nomibot.<id>.trust.v1` & `nomibot.<id>.trust.v1.time`: Per-character trust score managed by the library runtime.
