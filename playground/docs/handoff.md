# NomiBot Playground — Session Handoff (`playground/docs/handoff.md`)

A living engineering snapshot of verified environment details, locked-in conventions, architecture boundaries, and maintenance checkpoints for anyone picking up work on NomiBot.

---

## 1. Verified Environment

- **OS / Shell:** Windows (PowerShell 5.1 — invoke `npm.cmd` and `npx.cmd`)
- **Node / npm:** Node `v24.14.0`, npm `11.12.0`
- **Root Library (`package.json`):** `nomibot` `v0.3.0`, zero runtime dependencies, `esbuild` `0.28.2`, `oxlint` `1.98.0`, `oxfmt` `0.83.0`, `playwright` `1.66.0`
- **Playground (`playground/package.json`):** Private `nomibot-playground`, React `19.3.1`, Vite `8.4.4`, TypeScript `7.0.2`, Tailwind CSS `4.3.5`, `shadcn` `4.24.1` (`radix-nova`, unified `radix-ui` `1.8.4`), `lucide-react` `1.92.0`, `tailwind-lint` `0.17.3`, 4 self-hosted Fontsource font packages (`bricolage-grotesque`, `plus-jakarta-sans`, `jetbrains-mono`, `silkscreen`)
- **Project Skills:** 14 project-scoped skills installed under `.agents/skills/` and pinned in `skills-lock.json` (v2) — ignored cleanly by `.oxlintrc.json` and `.oxfmtrc.json`

---

## 2. Locked-In Conventions & Hard Invariants

1. **Dual-Package Isolation:** Never add playground dependencies, artwork, or CSS to root `package.json` or `src/`. Root `nomibot` must publish strictly 5 files (`README.md`, `index.d.ts`, `index.js`, `nomibot.js`, `package.json`) under **25,000 bytes compressed** (verified at **`23,444 B`** via `npm.cmd run check:pack`). Never hand-edit generated `nomibot.js`.
2. **GitHub Pages Contract:** Preserve `base: "/nomibot/"` in `playground/vite.config.ts`, `server.fs.allow: [".."]`, relative asset paths (`originals/<id>.webp` in JSX; `/bot.svg` favicon in `index.html`), `playground/public/gallery.html` redirect, `?character=<id>` query selection, and `#gallery` / `#install-guide` hash routes.
3. **Feature-First SRP & DRY:** Group domain code under `playground/src/features/{hero,roster,studio,exporter,guide,gallery}` (with `VisitorGallery` code-split via `React.lazy` + `<Suspense>` in `App.tsx`), shared primitives in `components/ui/`, brand SVGs in `components/brand/`, shared chrome in `components/layout/`, hooks in `hooks/`, pure utilities in `lib/`, modular CSS in `styles/`, and shared types in `types/` (`playground.ts`, `nomibot-src.d.ts`). Extract focused modules around ~200–250 lines and delete dead code immediately.
4. **Strict TypeScript & React 19:** Zero `any`, zero `@ts-ignore`/`@ts-expect-error`, discriminated unions over tangled booleans, `@/` cross-folder imports, derive during render (no `useEffect` state mirroring), `useDeferredValue`/`useId`/`React.lazy`, `tabular-nums`, and proper effect/timer/observer cleanup.
5. **Visual Identity & Modular CSS:**
   - **Warm Retro-Terminal Meadow** palette anchored in Twig (`#202034` midnight indigo, `#ff7335` terracotta-amber with WCAG AA `--primary` `#c34315` light / `#ff7d45` dark, `#fff3d9` warm cream, `#68f6e2` terminal mint) with self-hosted `Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono`, and `Silkscreen`.
   - `playground/src/index.css` is strictly an ordered `@import` entrypoint delegating to `src/styles/{fonts,tokens,base,scrollbars,stage}.css`.
   - Use `color-mix(in oklab, ...)` only (never `in oklch` with neutrals).
   - Standards-first custom scrollbars (>= 3:1 thumb contrast against both track & background, `@media (prefers-contrast: more)`, zero `scrollbar-color` transitions, `@supports not (scrollbar-color: auto)` WebKit fallback with `scrollbar-width: auto`).
6. **shadcn/ui, Lucide `*Icon` & WCAG AA Motion:**
   - Use all 12 Radix shadcn primitives (`Badge`, `Button`, `Card`, `Field`, `Input`, `Label`, `ScrollArea`, `Select`, `Separator`, `Switch`, `Tabs`, `Tooltip`) over native `<select>` or unstyled controls. Keep `src/components/ui/` logic-free.
   - Always import Lucide icons with the `*Icon` suffix (`CopyIcon`, `CheckIcon`, `SunIcon`, `MoonIcon`) and type icon props with `type LucideIcon`.
   - WCAG AA contrast (never sub-AA opacity modifiers on readable text), Skip-to-main-content link, single `<main>`, `h1 → h2 → h3`, dynamic `document.title`, `:focus-visible`, `@media (forced-colors: active)`, compositor-only motion (`--ease-out`, zero `transition-all`), and respectful `prefers-reduced-motion` (no `0.01ms` blanket kill).

---

## 3. Architecture & Maintenance Quick Reference

- **Adding an 18th+ character:** Follow `docs/characters.md#adding-a-character` (`src/profiles.js`, `src/heads.js`, `src/signatures.js`, `index.d.ts`, `playground/public/originals/<id>.webp`, tests, and pack check). The playground reads the roster dynamically via `playground/src/lib/bot.ts`.
- **Updating project skills:** Run `npx.cmd skills@latest update -p -y` from the repo root (never copy files manually).
- **Playwright selector invariants (`playground/tests/site.test.mjs`):** Keep `#chosen`, `#characters button` (`textContent === who.name` verbatim), `#signature`, `#animation`, `[data-visit="tour"]`, `#pause`, `#edit`, `#label`, `#linked`, `#url`, `#copy-code`, `#snippet`, `#seasonal`, `#show`, `[aria-label="Dark mode"]`, `a[href="#gallery"]`, `.gallery article` (16 items), and `[aria-label="Star Pixel"]` aligned with E2E coverage across `320`, `390`, `768`, `1024`, and `1440`px viewports.

---

## 4. Verified Overhaul Status & Release Gate

All overhaul phases (Phases 0–3 in `playground/docs/implementation-plan.md`) and MVP acceptance criteria (`playground/docs/mvp.md`) are complete and verified:

- **Published Package Budget:** `23,444 B` compressed across 5 files (`README.md`, `index.d.ts`, `index.js`, `nomibot.js`, `package.json`), under the `25,000 B` cap.
- **Production Bundle & Pages Verification:** `VisitorGallery` is code-split via `React.lazy` + `<Suspense>`, and the live `/nomibot/` GitHub Pages preview is verified across desktop & mobile light/dark themes.
- **Full 7-Gate Verification (`0 errors / 0 warnings`):**

```powershell
npm.cmd run lint
npm.cmd run format:check
npm.cmd run check:pack
npm.cmd run lint:tailwind --prefix playground
npm.cmd test
npm.cmd run build --prefix playground
npm.cmd test --prefix playground
```

All 7 commands pass with exit code `0`, zero warnings, and zero errors.
