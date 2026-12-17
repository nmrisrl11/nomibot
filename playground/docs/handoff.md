# NomiBot Playground — Session Handoff (`playground/docs/handoff.md`)

A living engineering snapshot of verified environment details, locked-in conventions, architecture boundaries, and maintenance checkpoints for anyone picking up work on NomiBot.

---

## 1. Verified Environment

- **OS / Shell:** Windows (PowerShell 5.1 — invoke `npm.cmd` and `npx.cmd`)
- **Node / npm:** Node `v24.14.0`, npm `11.12.0`
- **Root Library (`package.json`):** `nomibot` `v0.4.0` (published on npm), zero runtime dependencies, `esbuild` `0.28.2`, `oxlint` `1.98.0`, `oxfmt` `0.83.0`, `playwright` `1.66.0`, `lefthook` `2.3.3`
- **Optional Packs (`packs/package.json`):** `nomibot-packs` `v0.1.0` (published on npm), `peerDependencies: { "nomibot": "^0.4.0" }`, 18 optional companions across `nomibot-packs/{fantasy,everyday,space}` (`7,695 B` compressed / `25,661 B` unpacked across 10 files)
- **Playground (`playground/package.json`):** Private `nomibot-playground`, React `19.3.1`, Vite `8.4.4`, TypeScript `7.0.2`, Tailwind CSS `4.3.5`, `shadcn` `4.24.1` (`radix-nova`, unified `radix-ui` `1.8.4`), `lucide-react` `1.92.0`, `@vercel/analytics` `^2.0.1`, `tailwind-lint` `0.17.3`, 3 self-hosted Fontsource variable font packages (`bricolage-grotesque`, `plus-jakarta-sans`, `jetbrains-mono`)
- **Project Skills:** 14 project-scoped skills installed under `.agents/skills/` and pinned in `skills-lock.json` (v2) — ignored cleanly by `.oxlintrc.json` and `.oxfmtrc.json`

---

## 2. Locked-In Conventions & Hard Invariants

1. **Package Isolation:** Never add playground dependencies, artwork, or CSS to root `package.json` or `src/`. Root `nomibot` must publish strictly 5 files (`README.md`, `index.d.ts`, `index.js`, `nomibot.js`, `package.json`) under **25,000 bytes compressed** (verified at **`24,002 B`** via `npm.cmd run check:pack`, including the CSP-safe inline SVG pause/play icon in `src/footer.js` and Twig `Bot.preview` / default-character guard in `src/bot.js`). Never hand-edit generated `nomibot.js`.
2. **Vercel MPA, SEO & PWA Contract:** Preserve `base: "/"`, `appType: "mpa"` (`index.html` + `404.html`), `/ph/capture` dev/preview proxy, Rolldown `codeSplitting.groups` (`react`, `radix`, `icons`), and `server.fs.allow: [".."]` in `playground/vite.config.ts`; keep domain-agnostic repo-root `vercel.json` (`cleanUrls: true`, `git.deploymentEnabled: false`, security + `Cache-Control` headers including explicit `/404` + `/404.html` `public, max-age=0, must-revalidate` and `/ph/capture` `no-store`, `/ph/capture` PostHog rewrite, no SPA catch-all rewrite so unknown paths return true HTTP 404), with legacy `nomibot-app.vercel.app` handled strictly via Vercel Project Domain Redirect (HTTP 308 → `try-nomibot.vercel.app`), runtime metadata/links in `playground/src/config/site.ts`, static SEO/canonical/JSON-LD in `playground/index.html` (`https://try-nomibot.vercel.app/`), generated `playground/public/` icon/PWA/OG/SEO assets (`bot.svg`, `favicon.ico`, `icons/*`, `apple-touch-icon.png`, evergreen Light Editorial Card `og-image.jpg` 1200×630 progressive 4:4:4 JPEG with synced `og:image:alt` and zero static bot counts, `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, `llms.txt`), fixed canonical `document.title`, descriptive `title` attributes on every `<a>` element (`0` untitled links), explicit `name`/`id` attributes on all 12 form controls (`0` Chrome DevTools Issues), `?character=<id>` query selection, and `#companions` / `#footer-studio` / `#install-guide` / `#how-it-works` section anchors.
3. **Feature-First SRP & DRY:** Group domain code under `playground/src/features/{hero,roster,studio,exporter,guide,character-lab}`, site config in `config/site.ts`, standalone 404 meadow runtime in `src/not-found.ts` (live wandering `<nomi-bot>`), shared primitives in `components/ui/`, analytics wrapper in `components/analytics/`, brand SVGs in `components/brand/`, editorial chrome in `components/layout/`, runtime error/loading states in `components/states/` (`AppErrorBoundary`, `ErrorState`, `SectionFallback`), hooks in `hooks/` (including race-safe `useCopyToClipboard`), pure utilities in `lib/` (including `collections.ts` pack registry and SDK-less PostHog `analytics.ts`), modular CSS in `styles/` (plus standalone `startup.css` and `not-found.css`), and shared types in `types/` (`playground.ts`). Extract focused modules around ~200–250 lines and delete dead code immediately.
4. **Strict TypeScript & React 19:** Zero `any`, zero `@ts-ignore`/`@ts-expect-error`, discriminated unions over tangled booleans, `@/` cross-folder imports, derive during render (no `useEffect` state mirroring), `useDeferredValue`/`useId`, `tabular-nums`, and proper effect/timer/observer cleanup.
5. **Visual Identity, Zero-CLS & Modular CSS:**
   - **Warm Retro-Terminal Meadow** palette anchored in Twig (`#202034` midnight indigo, `#ff7335` terracotta-amber with WCAG AA `--primary` `#c34315` light / `#ff7d45` dark, `#fff3d9` warm cream, `#68f6e2` terminal mint) with self-hosted Latin variable fonts (`Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono` declared as Latin-only `@font-face` blocks in `styles/fonts.css` and all 3 preloaded in `index.html`; unused `@fontsource/silkscreen` was removed from `playground/package.json`).
   - `playground/src/index.css` is strictly an ordered `@import` entrypoint delegating to `src/styles/{fonts,tokens,base,scrollbars,stage}.css`.
   - Use `color-mix(in oklab, ...)` only (never `in oklch` with neutrals).
   - Arrow-free Chromium scrollbars (`@supports selector(::-webkit-scrollbar)` resetting both `scrollbar-width: auto` and `scrollbar-color: auto` with `::-webkit-scrollbar-button { display: none; }`) paired with Firefox `scrollbar-width: thin` (`>= 3:1` thumb contrast, `@media (prefers-contrast: more)`, zero `scrollbar-color` transitions).
   - Zero-CLS, Zero-App-Reflow & Scroll Stability guarantees: `html body[data-scroll-locked] { margin-right: 0 !important; padding-right: 0 !important; }`, GPU-promoted `.site-header` (`min-h-svh`, solid mobile background, uniform `h-9` controls inside `h-14` flex row for `0px` mobile scroll jitter), invariant Hero slogan + locked `sm:grid-cols-[minmax(0,1fr)_9.5rem]` Try-live bar, `ResizeObserver` `entry.contentRect` meadow sizing (no synchronous initial reflow), `IntersectionObserver` + `rAF`-batched portrait draws, progressive top-to-bottom below-fold mounting (`useProgressiveMount` in `App.tsx`, bypassing immediately for below-fold URL hashes), anchored Footer Studio previews (`min-h-35`) above a lazy-mounted `CustomizePanel` (`<form id="styles">` shell always present for `aria-controls`), and fixed-width copy buttons (`w-21` on `#install`, `w-27` on `#copy-code`).
6. **shadcn/ui, Lucide `*Icon` & WCAG AA Motion:**
   - Use all 11 Radix shadcn primitives (`Badge`, `Button`, `Card`, `Field`, `Input`, `Label`, `Select`, `Separator`, `Switch`, `Tabs`, `Tooltip`) over native `<select>` or unstyled controls. Keep `src/components/ui/` logic-free.
   - Always import Lucide icons with the `*Icon` suffix (`CopyIcon`, `CheckIcon`, `SunIcon`, `MoonIcon`) and type icon props with `type LucideIcon`.
   - WCAG AA contrast (never sub-AA opacity modifiers on readable text), Skip-to-main-content link, single `<main>`, `h1 → h2 → h3`, fixed canonical `document.title`, `:focus-visible`, `@media (forced-colors: active)`, calm compositor-only motion (`--ease-out`, zero `transition-all`, no jumpy hover/active translate/scale), opacity-only `@starting-style` disclosures, and respectful `prefers-reduced-motion` (no `0.01ms` blanket kill).

---

## 3. Architecture & Maintenance Quick Reference

- **Adding a core or optional pack character:** For core bots, follow `docs/characters.md#adding-a-character` (`src/profiles.js`, `src/heads.js`, `src/signatures.js`, `index.d.ts`, `playground/index.html` & `playground/public/llms.txt` character counts, tests, and `check:pack`). For optional pack bots, add to `packs/{fantasy,everyday,space}.ts`, register in `playground/src/lib/collections.ts`, inspect in `/character-lab.html`, and measure with `node packs/measure.mjs`. The playground reads the combined 35-bot roster dynamically via `playground/src/lib/bot.ts`.
- **Updating project skills:** Run `npx.cmd skills@latest update -p -y` from the repo root (never copy files manually).
- **Playwright selector & layout invariants (`playground/tests/site.test.mjs`):** Keep `#chosen`, `#characters button` (`textContent === who.name` verbatim), `#signature`, `#animation` (`Auto` first + remaining 19 options A–Z), `#companions`, `#footer-studio`, `[data-visit="tour"]`, `#pause` (and `<nomi-footer>` shadowRoot `#pause svg path`), `#edit`, `#label`, `#linked`, `#url`, `#install`, `#copy-code`, `#snippet`, `#seasonal`, `#show`, `[aria-label="Dark mode"]`, `footer nomi-footer.site-footer-bot` (`::part(pause)` hidden, `Plus Jakarta Sans` `::part(credit)`) + `Resources` `Buy me a coffee` link (single trailing icon, no leading icon), `0` untitled `<a>` elements (initial & `#linked`), `0` dangling `aria-controls` IDs across all non-collapsed elements (including Radix `Tabs`/`TabsContent`), no `"17 bots"` badge in header/footer, mobile sticky-header `0px` scroll stability (`scrollY` 0–1600), fixed `document.title`, zero layout shift across character switches / Select open / Copy buttons / Customize toggles, SEO/PWA asset 200 checks + JSON-LD, and 5-viewport (`320`, `390`, `768`, `1024`, `1440`px) zero-overflow assertions aligned.

---

## 4. Verified Overhaul Status & Release Gate

All overhaul phases (Phases 0–5 in `playground/docs/implementation-plan.md`) and MVP acceptance criteria (`playground/docs/mvp.md`) are complete and verified:

- **Core release archive (`nomibot@0.4.0`):** `24,002 B` compressed / `61,050 B` unpacked published on npm (`24,153 B` compressed locally with updated `README.md`, `847 B` headroom under the `25,000 B` cap) across 5 files (`README.md`, `index.d.ts`, `index.js`, `nomibot.js`, `package.json`).
- **Optional packs archive (`nomibot-packs@0.1.0`):** `7,695 B` compressed / `25,661 B` unpacked published on npm (`~7.9 kB` compressed locally with updated `packs/README.md`) across 10 files (`README.md`, `package.json`, `dist/{index,fantasy,everyday,space}.{js,d.ts}`); `node packs/measure.mjs` verified `+913 B` gz for 1 bot (`rune`), `+2,138–2,244 B` gz per collection, and `+4,946 B` gz for all 18 optional bots combined (`24,663 B` gz with core).
- **Browser, SEO & Live Vercel Lighthouse (`v13.8.0`, `https://try-nomibot.vercel.app/` — verified on the pre-packs live Vercel baseline):**
  - **Desktop:** `100` Performance / `100` Accessibility / `100` Best Practices / `100` SEO / `100` Agentic Browsing — exact `0` CLS (`0.00004`), `0.4 s` FCP/LCP, `10 ms` TBT, `0.8 s` Speed Index, `60 ms` TTFB.
  - **Mobile:** `90–91` Performance / `100` Accessibility / `100` Best Practices / `100` SEO / `100` Agentic Browsing — exact `0` CLS, `1.0 s` FCP, `2.7 s` LCP, `270–280 ms` TBT, `2.1–2.3 s` Speed Index (`94` Performance on local `playground/dist` preview).
  - **Hygiene & Assets:** `0` Chrome DevTools Issues (`12 / 12` Radix Select/Switch/Input controls named), `0` untitled `<a>` links, `0` dangling `aria-controls` IDs, `0.00px` interactive & mobile-scroll shift, concise SEO/OG descriptions, and evergreen Light Editorial Card `og-image.jpg` (`1200×630`, progressive 4:4:4 JPEG displaying `try-nomibot.vercel.app`).
- **Production Bundle, Hooks & CI:** Vite 8 builds the MPA bundle (`index.html` + `404.html`) with `react`, `radix`, and `icons` chunks and content-hashed assets (with full React + HTML syntax highlighting for optional `nomibot-packs` exports verified in `playground/tests/site.test.mjs`); `lefthook.yml` runs parallel/multithreaded pre-commit & pre-push checks; `.github/workflows/ci.yml` runs grouped multi-job cached checks (including the `Optional Packs` 10-file build/pack gate) and deploys prebuilt Vercel artifacts to `https://try-nomibot.vercel.app/` on green `main` pushes (`vercel.json` disables Git auto-deploy, and `nomibot-app.vercel.app` permanently 308-redirects via Vercel Project Domain Redirect).
- **Full 9-Check Verification Gate (`0 errors / 0 warnings`):**

```powershell
npx.cmd --no-install lefthook validate
npm.cmd run lint
npm.cmd run format:check
npm.cmd run typecheck
npm.cmd run lint:tailwind --prefix playground
npm.cmd run check:pack
npm.cmd test
npm.cmd run build --prefix playground
npm.cmd test --prefix playground
```

All 9 commands pass with exit code `0`, zero warnings, and zero errors.

---

## 5. Release and deployment checks

- **npm Publish State (Verified Live):** Both `nomibot@0.4.0` (`24,002 B` compressed / `61,050 B` unpacked) and `nomibot-packs@0.1.0` (`7,695 B` compressed / `25,661 B` unpacked) are published on npm. Core `0.4.0` includes the SVG playback control, Twig preview and default-character guard, and optional character registration; the playground groups 17 core bots plus 6 each in Fantasy, Everyday, and Space (Twig default; `/character-lab.html` dev-only) with syntax-highlighted `nomibot-packs` React & HTML exports.
- **GitHub Releases & Mirror (Verified Live at `8c5caad`):**
  - [`v0.4.0`](https://github.com/nmrisrl11/nomibot/releases/tag/v0.4.0) (**Latest** — `NomiBot v0.4.0 · Optional packs, SVG controls, and the new playground`) is published with `docs/packs.gif` (`720×432`) verified; `.github/workflows/github-packages.yml` run `#3` (`49974969334`) succeeded and mirrored `@nmrisrl11/nomibot@0.4.0` to GitHub Packages.
  - [`nomibot-packs@0.1.0`](https://github.com/nmrisrl11/nomibot/releases/tag/nomibot-packs%400.1.0) (`nomibot-packs v0.1.0 · Fantasy, Everyday, and Space`) is published with `docs/packs.gif` (`720×432`) verified; `github-packages.yml` run `#4` (`49975017903`) cleanly skipped via the `startsWith(..., 'v')` guard.
- **Post-Deploy Live Spot-Check:** After GitHub Actions deploys `main` to `https://try-nomibot.vercel.app/`, confirm the interactive wandering `<nomi-bot>` meadow `404.html` on an unknown path (true HTTP 404), the `/ph/capture` `no-store` header, the single-hop HTTP 308 redirect from `https://nomibot-app.vercel.app/?character=orbit`, and the updated `og-image.jpg` / concise OG metadata live (Vercel purges its Edge CDN cache automatically on deploy; `index.html` revalidates immediately via `max-age=0, must-revalidate`, while `og-image.jpg`/`robots.txt`/`sitemap.xml`/`llms.txt` carry a 1-hour `max-age=3600` TTL). The pre-packs deployment scored `100/100/100/100` Desktop and `90–91/100/100/100` Mobile (exact `0` CLS).
- **Social Card Validators (Login-Gated):** After the next production deploy (so crawlers cache the updated `og-image.jpg` on first scrape), preview `https://try-nomibot.vercel.app/` in Meta Sharing Debugger, LinkedIn Post Inspector, and X draft composer to confirm cached social cards render the Light Editorial Card `og-image.jpg` crisply.
- **Optional `v1.1` Roadmap:** See `playground/docs/roadmap.md` for post-MVP enhancements (extended footer recipes, optional URL config sharing, Next.js/Astro snippet tabs).
