# Changelog

## 1.0.1

- Match character IDs regardless of letter case, including when the attribute changes after mount.
- Group layout reads before style updates to reduce forced reflows during animation.
- Guard drag and return calculations when the host has zero width.
- Avoid synchronizing the footer twice on first mount while preserving reconnect behavior.

The public API is unchanged. All 13 optional `@nomibot/*` packages remain at `1.0.0`.

## 1.0.0

- **Breaking change — Opt-in footer pause button:** The floating top-right pause button (`#pause`) on `<nomi-footer>` is now **opt-in** (`showPause` in React, `pause-control` in plain HTML; default `false`) so embedded footers stay clean and clutter-free by default. Programmatic `paused`, `prefers-reduced-motion: reduce`, and offscreen/hidden-tab auto-pause continue working out of the box.
- **Box-local drag-scroll anchoring & lifecycle hardening (`src/drag.js`, `src/bot.js`, `src/footer.js`):** Store drag and landing coordinates relative to the companion host box instead of raw viewport coordinates so scrolling the page during or after dragging never drifts companions outside their footer or preview stage, and harden `connectedCallback()`/`disconnectedCallback()` teardown against duplicate timers/listeners on DOM moves.
- **MIT License:** Relicense `nomibot` and all 13 `@nomibot/*` expansion packages under the **MIT License**, shipping `LICENSE` in the root repository, the 25-file base npm archive, and every expansion archive.
- **Coordinated `@nomibot/*@1.0.0` expansion release:** Update all 13 published `@nomibot/*` expansion packages (43 collections, 860 companions) to `1.0.0` under the MIT License with expanded host peer compatibility (`peerDependencies.nomibot: "^0.6.0 || ^0.7.0 || ^1.0.0"`).
- **Playground 1,177-companion studio & Fumadocs `/docs` portal:**
  - Integrate all five Developer Universe collections and all 13 `@nomibot/*` expansion packages (1,177 total companions across 59 collections) into `https://try-nomibot.vercel.app/` with build-time catalog derivation, per-collection lazy chunking, package and collection filtering, inspiration search, loading/retry states, Character Lab expansion inspection, mobile header `Docs` access + Radix `Popover` nav menu, a redesigned full-width **"Drop it into your footer"** React/HTML exporter, zero `backdrop-filter: blur` overlays, zero-React `404.html` (`lib/bot-runtime.ts`), and trimmed eager `react` vendor chunking.
  - Launch and polish the dedicated Fumadocs 17 documentation portal at `https://try-nomibot.vercel.app/docs` (`playground/docs.html`, 11 MDX pages in `playground/content/docs/`, `playground/src/docs/`, and `playground/scripts/docs-vite.ts`) with interactive `<CompanionPreview />` cards, `PauseIconBadge`, deferred client search over static `docs-search.json` (with labeled, named SearchDialog input and zero backdrop-blur), Vercel Web Analytics, per-route canonical/description/robots metadata sync, responsive single-hairline sidebar chrome, zero layout shift (`CLS = 0`), and a scoped `/docs/:path*` rewrite preserving true HTTP 404 for unknown paths.
  - Overhaul `README.md` for GitHub and npm, refresh `docs/assets/examples/footer.png` and `docs/assets/examples/custom.png`, reconcile `llms.txt`, `sitemap.xml`, and all maintainer/integration guides to v1.0.0, and remove disposable `temp/` artifacts and retired consolidation notes (`docs/library-handoff.md`).

### Upgrading from 0.7.x

Run `npm install nomibot@1.0.0` (and update any installed expansions with `npm install @nomibot/<slug>@1.0.0`). All companion IDs, subpath imports, props, and saved local trust memory are preserved. If you want the built-in floating pause toggle button in the top-right corner of `<nomi-footer>`, pass `showPause` in React (`<NomiBot showPause />`) or add the `pause-control` attribute in HTML (`<nomi-footer pause-control></nomi-footer>`).

## @nomibot/adventure 0.1.0

- Add 80 optional companions across Camping, Exploration, Survival and Extreme for NomiBot 0.6.x and 0.7.x. See the [Adventure roster](docs/adventure.md) and [installation guide](docs/npm.md#more-expansion-collections).

## @nomibot/celebration 0.1.0

- Add 60 optional companions across Festivals, Holidays and Traditions for NomiBot 0.6.x and 0.7.x. See the [Celebration roster](docs/celebration.md) and [installation guide](docs/npm.md#more-expansion-collections).

## @nomibot/earth 0.1.0

- Add 80 optional companions across Minerals, Formations, Volcanoes and Fossils for NomiBot 0.6.x and 0.7.x. See the [Earth roster](docs/earth.md) and [installation guide](docs/npm.md#more-expansion-collections).

## @nomibot/digital 0.1.0

- Add 80 optional companions across Systems, Browsers, Communication and Productivity for NomiBot 0.6.x and 0.7.x. See the [Digital Universe roster](docs/digital.md) and [installation guide](docs/npm.md#more-expansion-collections).

## @nomibot/engineering 0.1.0

- Add 80 optional companions across Robotics, Machinery, Construction and Energy for NomiBot 0.6.x and 0.7.x. See the [Engineering roster](docs/engineering.md) and [installation guide](docs/npm.md#more-expansion-collections).

## @nomibot/culinary 0.1.0

- Add 80 optional companions across Cuisine, Desserts, Fruits and Vegetables for NomiBot 0.6.x and 0.7.x. See the [Culinary World roster](docs/culinary.md) and [installation guide](docs/npm.md#more-expansion-collections).

## @nomibot/arts 0.1.0

- Add 60 optional companions across Instruments, Performance and Photography for NomiBot 0.6.x and 0.7.x. See the [Creative Arts roster](docs/arts.md) and [installation guide](docs/npm.md#more-expansion-collections).

## @nomibot/ancient 0.1.0

- Add 60 optional companions across Civilizations, Archaeology and Wonders for NomiBot 0.6.x and 0.7.x. See the [Ancient World roster](docs/ancient.md) and [installation guide](docs/npm.md#more-expansion-collections).

## @nomibot/wildlife 0.1.0

- Add 80 optional companions across Mammals, Birds, Insects and Reptiles for NomiBot 0.6.x and 0.7.x. See the [Wildlife roster](docs/wildlife.md) and [installation guide](docs/npm.md#more-expansion-collections).

## @nomibot/infrastructure 0.1.0

- Add 40 optional companions across Databases and Observability for NomiBot 0.6.x and 0.7.x. See the [Infrastructure roster](docs/infrastructure.md) and [installation guide](docs/npm.md#more-expansion-collections).

## @nomibot/skills 0.1.0

- Add 40 optional companions across Sports and Professions for NomiBot 0.6.x and 0.7.x. See the [Skills & Sports roster](docs/skills.md) and [installation guide](docs/npm.md#more-expansion-collections).

## @nomibot/legends 0.1.0

- Add 40 optional companions across Mythology and Haunted for NomiBot 0.6.x and 0.7.x. See the [Legends roster](docs/legends.md) and [installation guide](docs/npm.md#more-expansion-collections).

## @nomibot/discovery 0.1.0

- Add 80 optional companions across Dinosaurs, Science, Weather and Celestial. Install Discovery separately alongside NomiBot 0.6.x or 0.7.x. The base package is unchanged.
- Use named imports, the React entry, individual collection scripts or the full expansion. See the [Discovery roster](docs/discovery.md) and [installation guide](docs/npm.md#optional-expansions).

## 0.7.1

- Return Core companions to their starting pose at the end of each signature loop. Keep Bug and Dash inside the preview and give Flux a distinct reduced-motion pose.
- Prevent clipped effects on Quill, Lumi, Kettle, Comet and Dock. Keep Tick's stamp above its eyes.
- Make the props of Finch, Cello, Parcel, Den, Quilt, Crate and Bundle easier to distinguish at footer size. All 317 character IDs and existing imports stay the same.

## 0.7.0

- Add 100 Developer Universe companions across Languages, Frameworks, AI Agents, Cloud and DevTools. Each collection has 20 characters with individual pixel art and signature animations.
- Import one definition from `nomibot/bots`, load a collection with `nomibot/languages`, `nomibot/frameworks`, `nomibot/ai`, `nomibot/cloud` or `nomibot/devtools`, or use the corresponding HTML script. All existing imports still work.
- Group profiles, sprite layers and animations at build time. Verify tree shaking for every named export and compare all 40 frames per themed companion across named, collection and aggregate builds. Core and the existing size limits are unchanged.

## 0.6.0

- **Single-Package Subpath Architecture:** Keep everything inside one zero-dependency `nomibot` npm package (19 published files) while keeping the default **Core 17** runtime ultra-lightweight (`nomibot.js` 20.1 KiB gzip / 18.0 KiB brotli):
  - **Opt-in collection subpaths (`5.3–6.9 KiB` gzip each):** `nomibot/fantasy`, `nomibot/everyday`, `nomibot/space`, `nomibot/nature`, `nomibot/ocean`, `nomibot/cafe`, `nomibot/arcade`, `nomibot/studio`, `nomibot/transit`, `nomibot/cyber`, plus `nomibot/all` (`52.6 KiB` gzip). Each pack works identically as an ESM import (`import "nomibot/cafe"`) and as a plain HTML `<script defer src=".../packs/cafe.js">` in any load order, automatically upgrading already-mounted `<nomi-bot>` and `<nomi-footer>` instances via a shared global registry queue.
  - **Tree-shakeable single-bot imports (`nomibot/bots`):** Pure side-effect-free ESM exporting all 200 individual themed companions (`import { boba } from "nomibot/bots"; <NomiBot character={boba} />`, adding `+0.4–0.8 KiB` gzip over Core), alongside `registerBot`, `registerBots`, and `Bot.register`.
- Expand the cast to **217 zero-dependency companions** across **Core** (17), **Fantasy** (20), **Everyday** (20), **Space** (20), **Nature** (20), **Ocean** (20), **Cafe** (20), **Arcade** (20), **Studio** (20), **Transit** (20), and **Cyber** (20), each with an individual pixel silhouette, signature move, reactions, and local trust memory.
- Add build-time RLE pixel compression, multiline trailing-dot trimming, and dev-only description stripping in `scripts/build.mjs`, guarded by Core, per-pack, and tarball size budgets in `tests/package.mjs`.
- Redesign and optimize the playground (`https://try-nomibot.vercel.app/`): lazy-load all ten themed packs on demand via a static metadata catalog (`catalog.ts`) and build-time Vite RLE chunking (reducing the initial `nomibot` chunk **4.18×** gzip to `20.36 kB` gz), upgrade `#companions` to a Split-Pane Companion Browser (desktop Collection Rail + mobile Radix `Select` + `content-visibility: auto` lazy portrait tiles + upgraded Docked Inspector), emit clean 1-line Core snippets and automatic subpath/pack lines for themed companions in the Code Exporter, and upgrade the dev-only `/character-lab` route into a focused Pixel-Art Creator Workbench (`6×` Light/Dark loupe, `f=0..39` scrubber, pixel grid/bounds overlay, 5-frame expression strip, and viewport-lazy Collection Sheet).

### Upgrading from 0.5.0

Run `npm install nomibot@0.6.0`. All **Core** companions (`twig` through `flux`) work unchanged with zero extra imports. If you use a **Fantasy**, **Everyday**, or **Space** companion (or one of the new **Nature**, **Ocean**, **Cafe**, **Arcade**, **Studio**, **Transit**, or **Cyber** companions), add one matching subpath import (`import "nomibot/fantasy"`), pass a tree-shaken bot from `"nomibot/bots"` (`<NomiBot character={rune} />`), or load `"nomibot/all"` (or `packs/<collection>.js` in plain HTML). Saved local trust memory is preserved.

## 0.5.0

- Build all Fantasy, Everyday, and Space companions directly into `nomibot`, eliminating separate pack setup and registration so every character ID works out of the box in React and plain HTML. The 5-file npm package remains zero-dependency, zero-network, and guarded by `npm run check:pack`.
- Redesign the playground Companion Dock / Roster Browser (`https://try-nomibot.vercel.app/`) with collection tabs, deferred search, shuffle, prev/next steppers, and a docked inspector.
- Move Character Lab to a dev-only `/character-lab` route (lazy-loaded in development and excluded from production builds), add Google Search Console verification, refresh `og-image.jpg` and `docs/collections.gif` with evergreen visuals, and apply Vite, Canvas, and caching optimizations.

### Upgrading from 0.4.0

Run `npm install nomibot@0.5.0`. Existing `<NomiBot />`, `<nomi-footer>`, and `<nomi-bot>` integrations work unchanged, keeping Twig as the default and preserving saved local trust memory.

If you previously used `nomibot-packs`, uninstall it, remove any `registerBots(...)` calls or `NomiBotPacks` references, and pass any character ID directly to `<NomiBot character="..." />` or `<nomi-footer character="..."></nomi-footer>`.

## 0.4.0

- Add Fantasy, Everyday, and Space themed collections sharing the core behavior engine (originally introduced as a separate companion package in 0.4.0, later unified directly into `nomibot`).
- Replace the Unicode `"Ⅱ"` / `"▶"` pause button glyphs in `<nomi-footer>` (`src/footer.js`) with a crisp, CSP-safe inline SVG `<path>` icon (`fill: currentColor`), enable `Bot.preview(canvas, "twig", frame)` for Twig, and skip redundant Shadow DOM remounts when setting the default `character="twig"` (`src/bot.js`). The 5-file npm package remains zero-dependency, zero-network, and guarded by `npm run check:pack`.
- Move the playground to a private React 19, TypeScript 7, Tailwind CSS v4, shadcn/ui (Radix), and Vite 8 MPA hosted on Vercel (`https://try-nomibot.vercel.app/`, `base: "/"`), grouping companions by collection (Core, Fantasy, Everyday, Space), generating React and plain HTML snippets, adding the local dev-only Character Lab inspector, and retiring the legacy Visitor Gallery view.
- Add Warm Retro-Terminal Meadow light and dark themes, self-hosted Latin variable fonts (`Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono`), arrow-free Chromium scrollbars, day/night offscreen-cached pixel-meadow scenes, anchored light/dark footer previews, zero-layout-shift interactions (`CLS = 0`), a decluttered header and 2-row colophon footer, an interactive wandering `<nomi-bot>` MPA `404.html`, `AppErrorBoundary`, zero-RTT `#startup-screen`, zero-CLS `SectionFallback`, and production-guarded cookie-free Vercel Web Analytics + SDK-less PostHog analytics (`/ph/capture` proxy, GPC/DNT-aware, zero PII).
- Harden hosting, SEO, and CI: repo-root `vercel.json` (immutable `/assets/*` caching, explicit `/404` + `/404.html` `must-revalidate`, `/ph/capture` `no-store`, security headers, `"git": { "deploymentEnabled": false }`, with legacy `nomibot-app.vercel.app` redirected via HTTP 308 Vercel Project Domain Redirect), generated `bot.svg` icon/PWA/OG/discovery assets (`og-image.jpg`, `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, `llms.txt`, `@graph` JSON-LD), parallel `lefthook.yml` hooks, grouped multi-job cached CI (`.github/workflows/ci.yml`), root `AGENTS.md`, project agent skills, and the `playground/docs/` reference suite. See the [playground guide](playground/README.md).

### Upgrading from 0.3.0

Run `npm install nomibot@0.4.0`. Existing `<NomiBot />`, `<nomi-footer>`, and `<nomi-bot>` integrations keep Twig as the default and preserve saved local trust memory. For local playground development, run `npm ci`, `npm ci --prefix playground`, and `npm run dev --prefix playground`.

## 0.3.0

- Add all 16 visitor robots alongside Twig, with distinct expressions, signature moves, preferences and separate trust memory.
- Add the character picker, light and dark comparison gallery and favorites. Twig keeps the original scarf and saved memory.
- Split the source into modules and minify the standalone browser script. The npm entry points stay the same.
- Add OXC, parallel CI checks and a compressed package size check.

### Upgrading from 0.2.0

Run `npm install nomibot@0.3.0`. Twig remains the default. Set `character="pixel"` to try a new companion. For local development, run `npm ci` and `npm run build` before opening `playground/index.html`.

## 0.2.0

- Customize the footer and credit independently with React classes and inline styles. Supply plain text or rich credit content, including links.
- Set `showCredit={false}` for a solo bot and `paused` to suspend playback. The HTML equivalents are `hide-credit` and `paused`.
- Select Twig with `character="twig"`. Twig is the only shipped character.
- Try live typography, color, link and visibility controls in the playground. Wrapped credits use the top line for letter visits.

### Upgrading from 0.1.0

Run `npm install nomibot@0.2.0`. Existing `<NomiBot />`, `seasonal`, `<nomi-footer>` and bare `<nomi-bot>` integrations keep their defaults and trust memory.

React now renders the credit as a slotted child. Check global button styles and any CSS that targeted the previous internal markup. Use the public props instead of private selectors.

## 0.1.0

First release of Twig with React, custom elements, credit visits, trust and gesture reactions.
