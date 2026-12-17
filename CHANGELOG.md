# Changelog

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
