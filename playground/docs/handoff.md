# NomiBot Playground — Session Handoff (`playground/docs/handoff.md`)

A living engineering snapshot of verified environment details, locked-in conventions, architecture boundaries, and maintenance checkpoints for anyone picking up work on NomiBot.

---

## 1. Verified Environment

- **OS / Shell:** Windows (PowerShell 5.1 — invoke `npm.cmd` and `npx.cmd`)
- **Node / npm:** Node `v24.14.0`, npm `11.12.0`
- **Root Library (`package.json`):** `nomibot` (single zero-dependency package with lean Core default and opt-in subpaths for Fantasy, Everyday, Space, Nature, Ocean, Cafe, Arcade, Studio, Transit, and Cyber collections plus tree-shakeable `nomibot/bots`), `esbuild` `0.28.2`, `oxlint` `1.98.0`, `oxfmt` `0.83.0`, `playwright` `1.66.0`, `lefthook` `2.3.3`
- **Playground (`playground/package.json`):** Private `nomibot-playground`, React `19.3.1`, Vite `8.4.4`, TypeScript `7.0.2`, Tailwind CSS `4.3.5`, `shadcn` `4.24.1` (`radix-nova`, unified `radix-ui` `1.8.4`), `lucide-react` `1.92.0`, `@vercel/analytics` `^2.0.1`, `tailwind-lint` `0.17.3`, 3 self-hosted Fontsource variable font packages (`bricolage-grotesque`, `plus-jakarta-sans`, `jetbrains-mono`)
- **Project Skills:** 14 project-scoped skills installed under `.agents/skills/` and pinned in `skills-lock.json` (v2) — ignored cleanly by `.oxlintrc.json` and `.oxfmtrc.json`

---

## 2. Locked-In Conventions & Hard Invariants

1. **Package Isolation:** Never add playground dependencies, artwork, or CSS to root `package.json` or `src/`. Root `nomibot` publishes strictly 19 files (`README.md`, `package.json`, `index.js`, `index.d.ts`, `nomibot.js`, `bots.js`, `bots.d.ts`, `packs/pack.d.ts`, and `packs/{fantasy,everyday,space,nature,ocean,cafe,arcade,studio,transit,cyber,all}.js`) within the Core, per-pack, and tarball size guards enforced by `npm.cmd run check:pack` (`tests/package.mjs`). Never hand-edit generated `nomibot.js`, `bots.js`, `bots.d.ts`, or `packs/`.
2. **Vercel MPA, SEO & PWA Contract:** Preserve `base: "/"`, `appType: "mpa"` (`index.html` + `404.html`), dev-only `/character-lab` middleware rewrite (`configureServer`, excluded from `vite preview` and `vite build`), `/ph/capture` dev/preview proxy, `optimizePixelCollections` build RLE transform, Rolldown `codeSplitting.groups` (`react`, `radix`, `icons`, `pack-*`), and `server.fs.allow: [".."]` in `playground/vite.config.ts`; keep domain-agnostic repo-root `vercel.json` (`cleanUrls: true`, `git.deploymentEnabled: false`, security + `Cache-Control` headers including explicit `/404` + `/404.html` `public, max-age=0, must-revalidate` and `/ph/capture` `no-store`, `/ph/capture` PostHog rewrite, no SPA catch-all rewrite so unknown paths return true HTTP 404), with legacy `nomibot-app.vercel.app` handled strictly via Vercel Project Domain Redirect (HTTP 308 → `try-nomibot.vercel.app`), runtime metadata/links in `playground/src/config/site.ts`, static SEO/canonical/Google Search Console verification/JSON-LD in `playground/index.html` (`https://try-nomibot.vercel.app/`), generated `playground/public/` icon/PWA/OG/SEO assets (`bot.svg`, `favicon.ico`, `icons/*`, `apple-touch-icon.png`, evergreen Light Editorial Card `og-image.jpg` 1200×630 progressive 4:4:4 JPEG with evergreen badges and zero byte/count stats, `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, `llms.txt`), fixed canonical `document.title`, descriptive `title` attributes on every `<a>` element (`0` untitled links), explicit `name`/`id` attributes on every form control (`0` Chrome DevTools Issues), `?character=<id>` query selection, and `#companions` / `#footer-studio` / `#install-guide` / `#how-it-works` section anchors.
3. **Feature-First SRP & DRY:** Group domain code under `playground/src/features/{hero,roster,studio,exporter,guide,character-lab}` (with `roster/` implementing the Split-Pane Companion Browser and `character-lab/` implementing the dev-only Pixel-Art Creator Workbench lazy-loaded only at `/character-lab` under `import.meta.env.DEV` so `playground/dist` has zero `character-lab` files), site config in `config/site.ts`, standalone 404 meadow runtime in `src/not-found.ts` (live wandering `<nomi-bot>` using Core eagerly + lazy pack swap), shared primitives in `components/ui/`, analytics wrapper in `components/analytics/`, brand SVGs in `components/brand/`, editorial chrome in `components/layout/`, runtime error/loading states in `components/states/` (`AppErrorBoundary`, `ErrorState`, `SectionFallback`), hooks in `hooks/` (including race-safe `useCopyToClipboard`), pure utilities in `lib/` (`bot.ts`, static `catalog.ts`, `collections.ts`, SDK-less PostHog `analytics.ts`), modular CSS in `styles/` (plus `.roster-tile` `content-visibility: auto`, standalone `startup.css`, and `not-found.css`), and shared types in `types/` (`playground.ts`). Extract focused modules around ~200–250 lines and delete dead code immediately.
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

- **Adding a character:** Follow `docs/characters.md#adding-a-character` (`src/collections/*.js` and `src/collections/index.js` for themed bots, or `src/profiles.js`/`src/heads.js`/`src/signatures.js` for Core; update `index.d.ts`, `playground/src/lib/catalog.ts`, `playground/src/lib/collections.ts`, inspect at `/character-lab` in dev, update tests, and run `check:pack`). The playground loads Core eagerly (`../../../src/element.js`) and lazy-loads themed packs via `playground/src/lib/bot.ts`, while user-facing copy stays evergreen without hardcoded character counts.
- **Updating project skills:** Run `npx.cmd skills@latest update -p -y` from the repo root (never copy files manually).
- **Playwright selector & layout invariants (`playground/tests/site.test.mjs` & `playground/tests/character-lab.test.mjs`):** Keep `#chosen`, `#characters button` (`textContent === who.name` verbatim), desktop `<nav aria-label="Collections">` (`aria-pressed`), mobile `#roster-collection-select` (`name="rosterCollection"`), `#companion-search`, `#roster-shuffle`, `#roster-prev`, `#roster-next`, `#signature`, `#animation` (`Auto` first + remaining 19 options A–Z), `#companions`, `#footer-studio`, `[data-visit="tour"]`, `#pause` (and `<nomi-footer>` shadowRoot `#pause svg path`), `#edit`, `#label`, `#linked`, `#url`, `#install`, `#copy-code`, `#snippet` (Core 1-line & themed subpath/pack exports), `#seasonal`, `#show`, `[aria-label="Dark mode"]`, `footer nomi-footer.site-footer-bot` (`::part(pause)` hidden, `Plus Jakarta Sans` `::part(credit)`) + `Resources` `Buy me a coffee` link (single trailing icon, no leading icon), Google Search Console `<meta name="google-site-verification">`, evergreen UI copy (no hardcoded byte sizes or bot counts), zero `character-lab` files and zero eager `pack-*` modulepreloads in `playground/dist`, `0` untitled `<a>` elements (initial & `#linked`), `0` dangling `aria-controls` IDs across all non-collapsed elements, mobile sticky-header `0px` scroll stability (`scrollY` 0–1600), fixed `document.title`, zero layout shift across character switches / Select open / Copy buttons / Customize toggles, SEO/PWA asset 200 checks + JSON-LD, and 5-viewport (`320`, `390`, `768`, `1024`, `1440`px) zero-overflow assertions aligned.

---

## 4. Verified Overhaul Status & Release Gate

All overhaul phases (Phases 0–5 in `playground/docs/implementation-plan.md`) and MVP acceptance criteria (`playground/docs/mvp.md`) are complete and verified:

- **Single-Package Subpath Architecture (`nomibot`):** Core 17 (`nomibot.js`, `20.1 KiB` gzip) loads by default; all ten themed collections (`Fantasy`, `Everyday`, `Space`, `Nature`, `Ocean`, `Cafe`, `Arcade`, `Studio`, `Transit`, `Cyber`) live in `src/collections/` and build into `packs/*.js` (`5.3–6.9 KiB` gzip each) plus pure tree-shakeable `bots.js` (`+0.4–0.8 KiB` gzip per bot) inside the single 19-file zero-dependency `nomibot` package, guarded by `npm.cmd run check:pack` (`tests/package.mjs`).
- **Playground Lazy Loading, Split-Pane Browser & Character Lab Workbench:** Initial `nomibot` chunk reduced from `266.18 kB` (`85.12 kB` gz) to **`52.88 kB` (`20.36 kB` gz)** (**5.03× raw / 4.18× gz**) via static `catalog.ts` + Core-only `bot.ts` + 10 lazy RLE-optimized `pack-*.js` chunks (`5.33–7.04 kB` gz each); `#companions` upgraded to a Split-Pane Companion Browser (desktop Collection Rail + mobile Radix `Select` + `content-visibility: auto` lazy tiles + Docked Inspector); dev-only `/character-lab` upgraded to a focused Pixel-Art Creator Workbench (`6×` Light/Dark loupe, `f=0..39` scrubber, `32×36` pixel grid/bounds overlay, 5-frame expression strip, 2 live footers, and viewport-lazy Collection Sheet).
- **Browser, SEO & Live Vercel Lighthouse (`v13.8.0`, `https://try-nomibot.vercel.app/` — verified baseline):**
  - **Desktop:** `100` Performance / `100` Accessibility / `100` Best Practices / `100` SEO / `100` Agentic Browsing — exact `0` CLS (`0.00004`), `0.4 s` FCP/LCP, `10 ms` TBT, `0.8 s` Speed Index, `60 ms` TTFB.
  - **Mobile:** `90–91` Performance / `100` Accessibility / `100` Best Practices / `100` SEO / `100` Agentic Browsing — exact `0` CLS, `1.0 s` FCP, `2.7 s` LCP, `270–280 ms` TBT, `2.1–2.3 s` Speed Index (`94` Performance on local `playground/dist` preview).
  - **Hygiene & Assets:** `0` Chrome DevTools Issues (every Radix Select/Switch/Input control explicitly named), `0` untitled `<a>` links, `0` dangling `aria-controls` IDs, `0.00px` interactive & mobile-scroll shift, Google Search Console verification tag, evergreen SEO/OG descriptions, and refreshed Light Editorial Card `og-image.jpg` (`1200×630`, progressive 4:4:4 JPEG displaying `try-nomibot.vercel.app` with evergreen badges `Lightweight`, `Zero deps`, `React & HTML`).
- **Production Bundle, Hooks & CI:** Vite 8 builds the MPA bundle (`index.html` + `404.html` — zero `character-lab` files) with `react`, `radix`, and `icons` chunks and content-hashed assets; `lefthook.yml` runs parallel/multithreaded pre-commit & pre-push checks; `.github/workflows/ci.yml` runs grouped multi-job cached checks and deploys prebuilt Vercel artifacts to `https://try-nomibot.vercel.app/` on green `main` pushes (`vercel.json` disables Git auto-deploy, and `nomibot-app.vercel.app` permanently 308-redirects via Vercel Project Domain Redirect).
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

- **Published Release (`v0.5.0` — Verified Live):**
  - **npm:** `nomibot@0.5.0` is live as `latest` on npm, shipping all Core, Fantasy, Everyday, and Space companions directly inside the single zero-dependency 5-file package (with the retired separate packs package deprecated in favor of `nomibot@0.5.0+`).
  - **GitHub Releases & GitHub Packages:** [`v0.5.0`](https://github.com/nmrisrl11/nomibot/releases/tag/v0.5.0) (**Latest** — `NomiBot v0.5.0 · All companions built in, new Companion Dock`, tagged at `a086835` with `docs/collections.gif`) is live, and `.github/workflows/github-packages.yml` (run `#5` / `49986128656`) mirrored `@nmrisrl11/nomibot@0.5.0` as **Latest** on GitHub Packages.
  - **CI & Vercel Production:** `NomiBot · CI & Vercel Deployment` (run `#18` / `49984875041` on `a086835`) passed and deployed the redesigned Companion Dock, dev-only `/character-lab` exclusion, Google Search Console verification, and evergreen `og-image.jpg` to `https://try-nomibot.vercel.app/`.
- **Post-Deploy Live Spot-Check:** After GitHub Actions deploys `main` to `https://try-nomibot.vercel.app/`, confirm the interactive wandering `<nomi-bot>` meadow `404.html` on an unknown path (true HTTP 404, including `/character-lab`), the `/ph/capture` `no-store` header, the single-hop HTTP 308 redirect from `https://nomibot-app.vercel.app/?character=orbit`, Google Search Console verification tag, and the refreshed evergreen `og-image.jpg` / concise OG metadata live (Vercel purges its Edge CDN cache automatically on deploy; `index.html` revalidates immediately via `max-age=0, must-revalidate`, while `og-image.jpg`/`robots.txt`/`sitemap.xml`/`llms.txt` carry a 1-hour `max-age=3600` TTL).
- **Social Card Validators (Login-Gated):** After the next production deploy (so crawlers cache the updated `og-image.jpg` on first scrape), preview `https://try-nomibot.vercel.app/` in Meta Sharing Debugger, LinkedIn Post Inspector, and X draft composer to confirm cached social cards render the Light Editorial Card `og-image.jpg` crisply.
- **Optional `v1.1` Roadmap:** See `playground/docs/roadmap.md` for post-MVP enhancements (extended footer recipes, optional URL config sharing, Next.js/Astro snippet tabs).
