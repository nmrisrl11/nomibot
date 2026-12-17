# NomiBot Playground — MVP Scope & Acceptance Criteria (`playground/docs/mvp.md`)

The NomiBot Playground is both the **front door for developers discovering `nomibot`** and a **live interactive workbench** for testing, customizing, and exporting any of the built-in pixel-art footer companions.

---

## 1. Core User Flows

1. **Meet & Play Immediately (Hero Stage):**
   - Visitor lands on `https://try-nomibot.vercel.app/` (or deep-links directly to `?character=orbit`).
   - Twig (or the selected companion) is alive inside a framed day/night pixel meadow synchronized with the page theme.
   - Visitor triggers the character's **Signature move** or explores all **20 animation modes** (`Auto` first, remaining 19 modes sorted alphabetically A–Z) from the locked-grid **Try live** bar, pets (`P` key or head rub) or drags the bot, observes the fixed-height neutral mood readout (`Friendly · Feels curious`), and can pause/resume or reset trust in one click with zero layout shift.
2. **Switch Across the Full Cast (Roster):**
   - Visitor browses the full cast in a compact Companion Dock (`#companions`) with collection filters (`All`, `Core`, `Fantasy`, `Everyday`, `Space`), live search, shuffle, prev/next stepping, a uniform height-bounded scrollable tray of pixel portrait tiles with one consistent terracotta-amber active state, and a docked active companion inspector.
   - Selecting a companion updates `?character=<id>` via `history.replaceState` without losing scroll position or shifting the hero layout.
3. **Preview & Customize Live Footers (Footer Studio):**
   - Two side-by-side live `<nomi-footer>` previews (`min-h-35`) show the companion simultaneously on **Light surface** and **Dark surface** frames anchored above the controls, with crisp inline SVG pause/play icons.
   - Six interactive visit triggers (`Full tour`, `Heart`, `Walk across`, `Sit`, `Peek`, `Lean & nap`) let visitors watch the companion interact with the credit text on demand.
   - Toggling **Customize** reveals controls below the previews for credit text, optional HTTP/HTTPS link (always mounted in place with inline validation), font/size, 4 one-click palette presets (`Twig Meadow`, `Warm Paper`, `Mint Terminal`, `Terracotta`), seasonal accessories (October pumpkin / December holly), credit visibility, light/dark surface & credit colors, and Reset to defaults.
4. **Copy Production-Ready Code (Exporter):**
   - Dedicated copyable terminal bar for `npm install nomibot` (`w-21` fixed-width button) paired with a compact `What's included` highlights card.
   - Switch between **React** (`Footer.tsx`) and **Plain HTML** (`index.html`), and between **Light** and **Dark** output palettes.
   - Syntax-highlighted JetBrains Mono snippet updates live with the current character and customizer settings; fixed-width (`w-27`) **Copy code** writes to clipboard (falling back to selecting `#snippet` when clipboard permission is unavailable) and disables cleanly when the custom link URL is invalid.
5. **Explore How NomiBot Works (Guide):**
   - Generic, scannable `How NomiBot works` (`#how-it-works`) gesture cards explain Tap/hover, Pet (`P`), Drag & toss, Living daily routines, local-only trust memory, and lightweight zero-dep footprint, plus a direct link to the integration guide.

---

## 2. In-Scope vs. Deferred Boundaries

| In-Scope (Playground v1 Overhaul)                                     | Deferred (Post-MVP — see `roadmap.md`)                     |
| :-------------------------------------------------------------------- | :--------------------------------------------------------- |
| Warm Retro-Terminal Meadow light & dark theme with zero-FOUC sync     | Custom user-authored sprite/pixel editor                   |
| Self-hosted display, sans, and mono variable fonts (`@fontsource`)    | Cloud sync, user accounts, or shareable backend shortlinks |
| Modular `src/styles/` CSS + accessible thin custom scrollbars         | Exporting full CSS/Tailwind config theme presets           |
| Feature-first React 19 architecture + Radix shadcn/ui primitives      | Multi-bot stage scenes or collaborative cursors            |
| Static HTTP 404, ErrorBoundary, zero-RTT startup & SectionFallback UI | Audio/chiptune sound effects                               |
| Privacy-first Vercel Web Analytics & SDK-less PostHog (`/ph/capture`) | User profiling, cookies, or third-party ad/session scripts |
| Full Playwright coverage across 5 viewport widths (`320px`–`1440px`)  | Automated visual diff snapshots in CI                      |

---

## 3. Acceptance Criteria (Verified Complete)

- [x] **Zero Library Regression:** Root `package.json` remains dependency-free; `npm.cmd run check:pack` confirms the 5 published files stay within the compressed archive guard in `tests/package.mjs`; `npm.cmd test` passes 100% across Core, Fantasy, Everyday, and Space companions out of the box.
- [x] **Character Deep-Link & Roster Contract:** `?character=orbit` selects Orbit (`#chosen` reads `"Orbit"`); `#characters button` renders the full registered cast with exact character names (`textContent === who.name`) and supports collection filters, live search, shuffle, and prev/next stepping with zero layout shift.
- [x] **Live Synchronization & Zero Layout Shift:** Clicking `#signature` sets `#animation` (`data-value="signature"`) and syncs all 3 `nomi-bot` instances (stage + 2 footers); `[data-visit="tour"]` triggers the credit visit and returns animation mode to `"auto"`. Switching characters, opening Radix `Select`, clicking `#install` / `#copy-code`, and toggling `#linked` / `#show` produce **0px layout shift**.
- [x] **Customize & Export Integrity:** Editing `#label`, toggling `#linked` + `#url` validation, `#seasonal`, `#show`, palette/language selectors, and `button[type="reset"]` update both live footers and `#snippet`; every companion exports clean single-package React/HTML snippets; `#copy-code` disables on invalid URLs and copies cleanly on valid state.
- [x] **Theme, Discovery, Resilience & SEO Integrity:** Toggling dark mode (`[aria-label="Dark mode"]`) persists `html.dark` across reload; `document.title` stays fixed at `"NomiBot — Tiny pixel companions that live on your footer"`; `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, `llms.txt`, `favicon.ico`, evergreen Light Editorial Card `og-image.jpg` (`1200×630` progressive 4:4:4 JPEG with evergreen badges and zero byte/count stats), Google Search Console verification tag, `@graph` JSON-LD, static `404.html`, zero-RTT `#startup-screen`, `AppErrorBoundary`, and `SectionFallback` work cleanly; `playground/dist` contains zero `character-lab` files; `0` untitled `<a>` links and `0` Chrome DevTools form-field Issues (every form control explicitly named).
- [x] **Accessibility & Responsive Invariant:** Skip link, single `<main>`, `h1 → h2 → h3` hierarchy, WCAG AA contrast (`#c34315` light / `#ff7d45` dark `--primary`), valid `aria-controls` targets across all non-collapsed controls (including mounted Radix `<TabsContent>`), keyboard petting (`P`), reduced-motion pause behavior (`#pause:disabled`), `<nomi-footer>` shadowRoot inline SVG pause icon, zero horizontal overflow (`scrollWidth <= innerWidth`) at `320`, `390`, `768`, `1024`, and `1440`px, and zero console/page/network errors.
- [x] **Clean Quality Gate:** `lint`, `format:check`, `typecheck`, `lint:tailwind`, `check:pack`, `vite build` (with Rolldown vendor chunk splitting), both Playwright test suites, and the analytics unit suite pass with **0 errors and 0 warnings**.
