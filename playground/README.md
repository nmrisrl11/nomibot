# NomiBot playground

[Live demo](https://nomibot-app.vercel.app/) · [Integration guide](../docs/npm.md) · [Characters](../docs/characters.md)

The playground is a private React 19 + Vite 8 + TypeScript 7 + Tailwind CSS v4 + shadcn/ui (Radix UI) app with self-hosted Latin variable fonts (`Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono`). It has a separate `package.json` and lockfile — the published `nomibot` npm library remains zero-dependency and uses none of the playground's dependencies or production assets.

## Local development

Use Node 24 (on Windows PowerShell where `.ps1` execution is restricted, use `npm.cmd` and `npx.cmd`). Run these commands from the repository root:

```sh
npm ci
npm ci --prefix playground
npm run dev --prefix playground
```

Open the printed local URL (`http://localhost:5173/`). The dev server imports the local library source modules directly (`../src/element.js`, `../src/profiles.js`, `../src/sprites.js`). Reload after editing a custom element so the browser registers the updated definition. Copy `playground/.env.example` to `playground/.env.local` if you want to configure optional PostHog env vars (disabled automatically on localhost/dev).

## Try a footer

1. Pick a companion from the 17-bot roster or open a direct link such as [Orbit](https://nomibot-app.vercel.app/?character=orbit). The URL shares the selected character only.
2. Try the signature move, animation mode menu, petting, dragging, and mood indicator on the live pixel-meadow stage. In Auto, tap the credit or trigger a footer visit (`Full tour`, `Heart`, `Walk across`, `Sit`, `Peek`, `Lean & nap`). Keyboard users can focus a companion and press **P** to pet it.
3. Open **Customize** below the live light and dark footer previews to set credit text, optional HTTP/HTTPS link, typography, palette presets or custom light/dark surface colors, seasonal props, and credit visibility.
4. Under **Use this footer** (`#install-guide`), copy the `npm install nomibot` command, pick React or HTML, switch the Light/Dark surface tab, and click **Copy code**. Playback state and saved trust remain local to the demo; the HTML snippet loads a versioned script from jsDelivr (see the [integration guide](../docs/npm.md) for self-hosting).

The page follows the system color scheme until toggled. Theme (`nomibot.theme`) and per-character trust (`nomibot.<id>.trust.v1`) live exclusively in `localStorage` without an account or profile tracking. In production on Vercel, the playground uses cookie-free Vercel Web Analytics and SDK-less PostHog conversion events (proxied via `/ph/capture`, respecting GPC/DNT, zero PII), while the published `nomibot` npm library itself remains 100% zero-network. Reduced motion follows `prefers-reduced-motion`.

## Architecture & where to edit

`playground/src/` is organized feature-first with modular Tailwind v4 stylesheets and strict TypeScript path aliases (`@/`):

| Path                                                   | Responsibility                                                                                                                                                    |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [index.html](index.html) & [404.html](404.html)        | Multi-entry MPA documents: zero-FOUC theme init, font preloads, zero-RTT `#startup-screen`, crawler `.startup-intro`, and static HTTP 404 page                    |
| [src/main.tsx](src/main.tsx)                           | Minimal React 19 entrypoint (`index.css`, `loadBot()`, `<StrictMode><App /><VercelAnalytics /></StrictMode>`)                                                     |
| [src/App.tsx](src/App.tsx)                             | Top-level page composition (`AppErrorBoundary`, `SectionFallback`, `HeroSection`, `CompanionRoster`, `FooterStudio`, `CodeExporter`, `PlayGuide`), shared hooks   |
| [src/config/site.ts](src/config/site.ts)               | Single source of truth for site metadata, canonical URL, external links, `@graph` JSON-LD, and PWA manifest                                                       |
| [src/components/analytics/](src/components/analytics/) | Production- and host-guarded Vercel Web Analytics wrapper (`vercel-analytics.tsx`)                                                                                |
| [src/components/brand/](src/components/brand/)         | Bespoke Twig SVG logo mark (`NomiBotMark`) and terminal window dots ornament                                                                                      |
| [src/components/layout/](src/components/layout/)       | Shared page chrome (`SkipLink`, editorial `SiteHeader`, `ThemeToggle`, 2-row `SiteFooter` colophon)                                                               |
| [src/components/states/](src/components/states/)       | Runtime `AppErrorBoundary`, `ErrorState` (with stale-chunk recovery), and zero-CLS `SectionFallback`                                                              |
| [src/components/ui/](src/components/ui/)               | 11 business-logic-free shadcn/ui (Radix UI) primitives (`Badge`, `Button`, `Card`, `Field`, `Input`, `Label`, `Select`, `Separator`, `Switch`, `Tabs`, `Tooltip`) |
| [src/features/hero/](src/features/hero/)               | Hero copy, fixed-height `MoodBadge`, Primary/Secondary CTAs, locked-grid `Try live` bar, and clean `MeadowStage`                                                  |
| [src/features/roster/](src/features/roster/)           | 17-companion interactive selector grid with crisp pixel portrait canvases and uniform active styling                                                              |
| [src/features/studio/](src/features/studio/)           | Light & dark footer preview cards anchored above visit triggers and collapsible `CustomizePanel`                                                                  |
| [src/features/exporter/](src/features/exporter/)       | `npm install nomibot` bar, integration highlights card, and syntax-highlighted React/HTML `CodeBlock` with fixed-width copy buttons                               |
| [src/features/guide/](src/features/guide/)             | Generic `How NomiBot works` interactive gesture, daily routine, privacy, and weight cards                                                                         |
| [src/hooks/](src/hooks/)                               | `useTheme`, `useCharacterRoute`, `usePlaygroundState`, race-safe `useCopyToClipboard`, `useReducedMotion`                                                         |
| [src/lib/](src/lib/)                                   | `analytics.ts` (SDK-less PostHog), `bot.ts` (roster/custom elements), `meadow.ts` (offscreen-cached canvas), `export.ts`, `storage.ts`, `utils.ts`                |
| [src/styles/](src/styles/)                             | Modular CSS (`fonts`, `tokens`, `base`, `scrollbars`, `stage`) plus standalone `startup.css` and `not-found.css`                                                  |
| [src/types/](src/types/)                               | Shared playground TypeScript interfaces and ambient library source declarations                                                                                   |

Follow [Adding a character](../docs/characters.md#adding-a-character) to extend the roster. Add shadcn primitives from `playground/` with `npx shadcn@latest add <component>` (Radix Nova style, Lucide `*Icon` imports, `@/` aliases).

## Playground documentation (`playground/docs/`)

| Document                                                   | Purpose                                                                        |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------ |
| [docs/brand.md](docs/brand.md)                             | NomiBot & Twig brand story, Warm Retro-Terminal Meadow identity, microcopy     |
| [docs/design-system.md](docs/design-system.md)             | Semantic light/dark tokens, typography, concentric radii, scrollbars & a11y    |
| [docs/architecture.md](docs/architecture.md)               | Dual-repo boundary, React 19 / Vite 8 / Tailwind v4 stack & Vercel MPA routing |
| [docs/mvp.md](docs/mvp.md)                                 | Section-by-section playground acceptance criteria                              |
| [docs/implementation-plan.md](docs/implementation-plan.md) | Phased overhaul milestones and verification checklist                          |
| [docs/roadmap.md](docs/roadmap.md)                         | Post-MVP enhancements and strict scope boundaries                              |
| [docs/references.md](docs/references.md)                   | Design engineering, shadcn/ui, Modern Web Guidance & motion craft references   |
| [docs/development.md](docs/development.md)                 | Dev setup, installed agent skills inventory, CI/lint/test gates & deploy       |
| [docs/handoff.md](docs/handoff.md)                         | Verified toolchain, conventions, and maintenance guide                         |

Project-level agent skills are tracked in `../.agents/skills/` and `../skills-lock.json` and installed or updated via `npx skills@latest` (see [docs/development.md](docs/development.md)).

## Checks and deployment

Install the recommended OXC and Tailwind CSS VS Code extensions. Oxfmt handles save formatting and class sorting, and parallel/multithreaded `lefthook.yml` runs pre-commit and pre-push gates locally. Run the full verification gate from the repository root:

```sh
npm run lint
npm run format:check
npm run typecheck
npm run check:pack
npm run lint:tailwind --prefix playground
npx playwright install chromium
npm test
npm run build --prefix playground
npm test --prefix playground
```

Use `npm run format` and `npm run lint:tailwind --prefix playground -- --fix` to apply fixes. The root tests build the standalone `nomibot.js` bundle used by the HTML export test. The playground tests launch Vite preview on a temporary loopback port and verify character switching, valid `aria-controls` targets, zero layout shift, SVG pause icons, exports, themes, SEO/PWA discovery assets, and responsive viewports (`320`–`1440`px). For manual inspection run `npm run preview --prefix playground` after building.

[CI](../.github/workflows/ci.yml) runs grouped, cached multi-job checks (`checks` matrix, `test-library`, `build-playground`, `test-playground`, and `deploy`) with lockfile-scoped npm caches, TypeScript/Vite caches, and Playwright Chromium caches. Only a green `main` push deploys the prebuilt Vercel artifact (`vercel.json` disables Git auto-deploy) to `https://nomibot-app.vercel.app/`. Keep Vite `base` at `"/"` (`appType: "mpa"`) and keep `playground/public/` SEO/PWA assets in sync with `src/config/site.ts`. Releasing the npm library is a separate [npm and mirror workflow](../docs/npm.md#publishing-and-maintaining-the-mirror).
