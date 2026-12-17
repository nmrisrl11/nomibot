# Changelog

## 0.4.0

- Add optional character registration and TypeScript support for `nomibot-packs@0.1.0`. The core includes 17 companions led by Twig. Fantasy, Everyday and Space add 18 more with the shared behavior engine.
- Group the playground roster by collection and generate npm imports for React and versioned jsDelivr modules for plain HTML.
- Switch the primary playground domain from `https://nomibot-app.vercel.app/` to `https://try-nomibot.vercel.app/`, keeping `nomibot-app.vercel.app` attached to the same Vercel project via a permanent HTTP 308 Vercel Project Domain Redirect (preserving paths and query strings such as `/?character=orbit` at the Vercel Edge layer without duplicating a redirect rule in `vercel.json`). Harden `vercel.json` with explicit `Cache-Control` headers on `/404` (`public, max-age=0, must-revalidate`) and `/ph/capture` (`no-store`), regenerate `playground/public/og-image.jpg` (`1200×630` progressive 4:4:4 JPEG) for `try-nomibot.vercel.app`, and synchronize canonical, Open Graph, `@graph` JSON-LD, discovery (`robots.txt`, `sitemap.xml`, `llms.txt`), analytics test, and documentation URLs.
- Migrate the playground from GitHub Pages (`/nomibot/`) to Vercel (`https://nomibot-app.vercel.app/`, `base: "/"`), adding `vercel.json` (immutable asset/font caching, security headers, `/ph/capture` rewrite, and `"git": { "deploymentEnabled": false }`), CI-gated prebuilt Vercel deployments in `.github/workflows/ci.yml`, an interactive wandering `<nomi-bot>` pixel-meadow MPA `404.html` (`playground/src/not-found.ts`) + `AppErrorBoundary` + zero-RTT `#startup-screen` + zero-CLS `SectionFallback` UI states, and production-guarded cookie-free Vercel Web Analytics + SDK-less PostHog analytics (with unit tests in `playground/tests/analytics.test.mjs`). The published `nomibot` npm package remains zero-dependency, zero-network, and under 25 kB compressed (`24,002 B`).
- Replace the Unicode `"Ⅱ"` / `"▶"` pause button glyphs in `<nomi-footer>` (`src/footer.js`) with a crisp, CSP-safe inline SVG `<path>` icon (`fill: currentColor`), enable `Bot.preview(canvas, "twig", frame)` for Twig, and skip redundant Shadow DOM remounts when setting the default `character="twig"` (`src/bot.js`), staying well inside the 25 kB compressed npm package budget (`24,002 B`).
- Move the playground to a private React 19, TypeScript 7 and Vite 8 app and redesign it with the Warm Retro-Terminal Meadow palette, self-hosted Latin variable typography (`Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono`), a modular Tailwind v4 design system with arrow-free Chromium scrollbars, feature-first architecture, shadcn/ui Radix controls (with explicit form `name`/`id` attributes, mounted `<TabsContent>` panels for valid `aria-controls`, and alphabetized `#animation` modes), day and night pixel-meadow scenes, anchored light/dark footer previews, zero-layout-shift interactions, a jitter-free decluttered header and 2-row colophon footer (embedding a live `<nomi-footer>` and `Buy me a coffee` link), a generic `How NomiBot works` guide, and highlighted React and HTML exports (retiring the legacy Visitor Gallery view).
- Optimize playground Lighthouse Accessibility (`100 / 100`) and Mobile Performance (`100/100/100/100` Desktop and `90–91/100/100/100` Mobile on live Vercel `https://nomibot-app.vercel.app/`, `94 / 100` Mobile on local `playground/dist` preview, exact `0` CLS, `0 ms` app forced reflow): size the meadow canvas from `ResizeObserver` `entry.contentRect`, batch all 17 roster portrait draws via `IntersectionObserver` + `requestAnimationFrame` without temporary DOM mounts, lazy-mount the collapsed `CustomizePanel` body, progressively mount below-the-fold sections (`useProgressiveMount`), preload all 3 Latin variable `.woff2` fonts (including `JetBrains Mono`), trim `fonts.css` to those 3 Latin variable `@font-face` blocks (removing unused `@fontsource/silkscreen` and non-Latin subsets), and assert zero dangling `aria-controls` IDs in Playwright E2E tests.
- Add centralized site metadata (`playground/src/config/site.ts`), generated `bot.svg` icon/PWA/OG assets (`favicon.ico`, PNG icons, `apple-touch-icon.png`, evergreen Light Editorial Card `og-image.jpg`, `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, `llms.txt`), descriptive `title` attributes across all links, `@graph` JSON-LD, FOUC/FOUT preloads, and Vite 8 chunk splitting.
- Add parallel/multithreaded `lefthook.yml` Git hooks, grouped multi-job cached GitHub Actions CI (`.github/workflows/ci.yml`), root `AGENTS.md`, project-scoped agent skills, and the `playground/docs/` reference suite. See the [playground guide](playground/README.md).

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
