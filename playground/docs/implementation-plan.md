# NomiBot Playground — Implementation Plan (`playground/docs/implementation-plan.md`)

This plan tracks the architectural modernization and visual-craft overhaul of the NomiBot playground while keeping the root `nomibot` npm package completely untouched and within its 25 kB compressed budget.

---

## Phase 0 — Standards, Skills & Documentation Foundation

- [x] Audit existing playground UX, 17-character domain metadata, Modern Web Guidance rules, and Playwright E2E test contracts.
- [x] Install fresh project-scoped agent skills into `.agents/skills/` with committed `skills-lock.json` via `npx.cmd skills@latest add`.
- [x] Update root `.oxlintrc.json` and `.oxfmtrc.json` to ignore `.agents/**` and `skills-lock.json`.
- [x] Author root `AGENTS.md` and the complete `playground/docs/` documentation suite (`brand`, `design-system`, `architecture`, `mvp`, `implementation-plan`, `roadmap`, `references`, `development`, `handoff`).

---

## Phase 1 — Design System, Dependencies & Core Foundation (`playground/`) — Complete

- [x] Install self-hosted font stack in `playground/package.json`: `@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/plus-jakarta-sans`, `@fontsource-variable/jetbrains-mono`, `@fontsource/silkscreen`, plus `clsx` and `tailwind-merge` (retiring unused `@fontsource-variable/geist`).
- [x] Preserve `base: "/nomibot/"` and `server.fs.allow: [".."]` in `playground/vite.config.ts`; verify `@/*` path alias in `tsconfig.json`, `vite.config.ts`, and `components.json`.
- [x] Upgrade `playground/index.html` with `<meta name="color-scheme" content="light dark">`, light/dark `<meta name="theme-color">`, zero-FOUC theme & `colorScheme` initialization script, refined metadata, and `/bot.svg` favicon.
- [x] Replace monolithic `playground/src/index.css` with ordered `@import` entrypoint delegating to `src/styles/{fonts,tokens,base,scrollbars,stage}.css` using the Warm Retro-Terminal Meadow palette (`#c34315` light / `#ff7d45` dark `--primary`, `color-mix(in oklab, ...)` only, >= 3:1 custom scrollbar contrast + WebKit fallback, respectful `prefers-reduced-motion`).
- [x] Audit & add 12 logic-free shadcn/ui Radix primitives (`Badge`, `Button`, `Card`, `Field`, `Input`, `Label`, `ScrollArea`, `Select`, `Separator`, `Switch`, `Tabs`, `Tooltip`) enforcing `@/lib/utils` and Lucide `*Icon` suffix imports.
- [x] Implement `src/types/{playground.ts,nomibot-src.d.ts}`, `src/lib/{utils,bot,meadow,export,storage}.ts` (with offscreen-cached meadow layers and enriched per-character `accent`/`shade`/`eyes`), 6 reusable `src/hooks/*`, and bespoke Twig SVG brand artwork (`src/components/brand/`).

---

## Phase 2 — Feature-First UI Overhaul (`playground/src/features/` & `components/layout/`) — Complete

- [x] **Layout Chrome:** `SkipLink`, crafted `SiteHeader` with Twig `NomiBotMark`, navigation (`Docs`, `Gallery`/`Playground`, `GitHub`, `ThemeToggle`, `Install`), and grounded `SiteFooter`.
- [x] **Hero Stage (`features/hero/`):** Tactile monitor/stage bezel over the day/night meadow, live `MoodBadge`, concise proof-of-craft items (`<25 kB gzip`, `Zero deps`, `React & HTML`), character-accented signature CTA, Radix `Select` animation picker, and accessible glassmorphic stage controls (`01 / 17`, reset, pause/play).
- [x] **17-Bot Roster (`features/roster/`):** Responsive tile grid with dynamic per-character `--tile-accent` highlights, crisp portrait canvases, keyboard navigation, and exact `who.name` button text compliance.
- [x] **Footer Studio (`features/studio/`):** Labeled Light & Dark `<nomi-footer>` preview frames, 6 interactive visit triggers, 4 one-click palette presets, and smoothly revealed (`@starting-style`) `CustomizePanel` built with shadcn `Select`/`Input`/`Switch`/`Field` and refined color swatches.
- [x] **Code & Install Exporter (`features/exporter/`):** Copyable `$ npm install nomibot` terminal bar, `Footer.tsx` / `index.html` header with Radix `Tabs`/`Select` controls, JetBrains Mono syntax highlighting, and resilient clipboard copy feedback.
- [x] **Play Guide & Visitor Gallery (`features/guide/`, `features/gallery/`):** Scannable interactive gesture cards and character favorites strip on the landing page, plus the `React.lazy` code-split 16-card `VisitorGallery` with `Starred` filter, Radix expression `Select`, explicit WebP image dimensions (`loading="lazy"`), persistent star toggles, and dynamic `document.title`.
- [x] Remove retired legacy components (`src/components/{code,editor,gallery,stage}.tsx`, `native-select.tsx`) so zero dead code remains.

---

## Phase 3 — Test Contract Alignment, Verification & Polish — Complete

- [x] Update `playground/tests/site.test.mjs` with `selectRadixOption` helper for Radix `Select` combobox/listbox interactions and `Tabs` surface switching, while preserving every functional, URL, storage, keyboard, reduced-motion, and 5-breakpoint (`320`–`1440`px) overflow assertion.
- [x] Run the full 7-step verification gate from repository root — **all 7 gates passed with `0 errors / 0 warnings`**:
  - `npm.cmd run lint`
  - `npm.cmd run format:check`
  - `npm.cmd run check:pack` — verified **`23,444 B`** compressed tarball across 5 files (`<= 25,000 B` cap)
  - `npm.cmd run lint:tailwind --prefix playground`
  - `npm.cmd test`
  - `npm.cmd run build --prefix playground` — verified `tsc --noEmit` + Vite production build with `React.lazy` gallery code-splitting
  - `npm.cmd test --prefix playground`
- [x] Verify the live `/nomibot/` GitHub Pages preview across desktop & mobile in light and dark modes for typography rhythm, WCAG AA contrast, bezel alignment, scrollbar polish, and zero horizontal overflow.
