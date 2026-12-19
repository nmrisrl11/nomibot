# NomiBot Playground — MVP Scope & Acceptance Criteria (`playground/docs/mvp.md`)

The NomiBot Playground is both the **front door for developers discovering `nomibot`** and a **live interactive workbench** for testing, customizing, and exporting any of the built-in pixel-art footer companions.

---

## 1. Core User Flows

1. **Meet & Play Immediately (Hero Stage):**
   - Visitor lands on `https://try-nomibot.vercel.app/` (or deep-links directly to `?character=orbit`).
   - Twig (or the selected companion) is alive inside a framed day/night pixel meadow synchronized with the page theme.
   - Visitor triggers the character's **Signature move** or explores all **20 animation modes** (`Auto` first, remaining 19 modes sorted alphabetically A–Z) from the locked-grid **Try live** bar, pets (`P` key or head rub) or drags the bot, observes the fixed-height neutral mood readout (`Friendly · Feels curious`), and can pause/resume or reset trust in one click with zero layout shift.
2. **Switch Across the Full Cast (Split-Pane Companion Browser):**
   - Visitor browses the full 1,177-companion cast across 14 packages and 59 collections in a studio Split-Pane Companion Browser (`#companions`): a package filter (`#roster-package-select`), desktop vertical Collection Rail (`All` + Core, 15 bundled themes, and 43 expansion collections grouped by package with Lucide icons, `tabular-nums` counts, keyboard navigation, and hover/focus lazy pack prefetch) paired with a grouped mobile Radix `Select` + full-width live search across names, inspirations, signatures, collections, and packages, joined shuffle/prev/next controls, a uniform height-bounded scrollable tray of `content-visibility: auto` lazy pixel portrait tiles with one consistent terracotta-amber active state, loading/error retry states, and an upgraded docked active companion inspector (with clickable collection/package jump and subpath/version badges).
   - Selecting a companion updates `?character=<id>` via `history.replaceState`, lazy-loads its collection pack if needed, and live-upgrades the stage & footers with zero layout shift.
3. **Preview & Customize Live Footers (Footer Studio):**
   - Two side-by-side live `<nomi-footer>` previews (`min-h-35`) show the companion simultaneously on **Light surface** and **Dark surface** frames anchored above the controls, keeping the v1.0.0 opt-in pause button cleanly off by default.
   - Six interactive visit triggers (`Full tour`, `Heart`, `Walk across`, `Sit`, `Peek`, `Lean & nap`) let visitors watch the companion interact with the credit text on demand.
   - Toggling **Customize** reveals controls below the previews for credit text, optional HTTP/HTTPS link (always mounted in place with inline validation), font/size, 4 one-click palette presets (`Twig Meadow`, `Warm Paper`, `Mint Terminal`, `Terracotta`), seasonal accessories (October pumpkin / December holly), credit visibility, light/dark surface & credit colors, and Reset to defaults.
4. **Copy Production-Ready Code (Exporter):**
   - Clean vertical workspace under `#install-guide` (**"Drop it into your footer"**): full-width package-aware terminal bar (`npm install nomibot@1.0.0` or `npm install nomibot@1.0.0 @nomibot/<slug>@1.0.0`, `w-21` fixed-width button, horizontal-scroll-safe) in React mode, full-width code card without cluttered filename badges, and a responsive 4-column desktop / 2-column tablet / 1-column mobile `What's included` highlights strip below.
   - Switch between **React** and **HTML**, and between **Light** and **Dark** output palettes.
   - Syntax-highlighted JetBrains Mono snippet updates live with the current character and customizer settings; fixed-width (`w-27`) **Copy code** writes to clipboard (falling back to selecting `#snippet` when clipboard permission is unavailable) and disables cleanly when the custom link URL is invalid.
5. **Explore How NomiBot Works (Guide):**
   - Generic, scannable `How NomiBot works` (`#how-it-works`) gesture cards explain Tap/hover, Pet (`P`), Drag & toss, Living daily routines, local-only trust memory, and lightweight zero-dep footprint, plus a direct link to the integration guide.

---

## 2. In-Scope vs. Deferred Boundaries

| In-Scope (Playground v1 Overhaul)                                                                       | Deferred (Post-MVP — see `roadmap.md`)                     |
| :------------------------------------------------------------------------------------------------------ | :--------------------------------------------------------- |
| Warm Retro-Terminal Meadow light & dark theme with zero-FOUC sync                                       | Custom user-authored sprite/pixel editor                   |
| Self-hosted display, sans, and mono variable fonts (`@fontsource`)                                      | Cloud sync, user accounts, or shareable backend shortlinks |
| Modular `src/styles/` CSS + accessible thin custom scrollbars                                           | Exporting full CSS/Tailwind config theme presets           |
| Feature-first React 19 architecture + Radix shadcn/ui primitives                                        | Multi-bot stage scenes or collaborative cursors            |
| Interactive MPA HTTP 404 meadow page (`404.html`), ErrorBoundary, zero-RTT startup & SectionFallback UI | Audio/chiptune sound effects                               |
| Privacy-first Vercel Web Analytics & SDK-less PostHog (`/ph/capture`)                                   | User profiling, cookies, or third-party ad/session scripts |
| Full Playwright coverage across 5 viewport widths (`320px`–`1440px`)                                    | Automated visual diff snapshots in CI                      |

---

## 3. Acceptance Criteria (Verified Complete)

- [x] **Zero Library Regression:** Root `package.json` remains MIT-licensed and dependency-free; `npm.cmd run check:pack` confirms the **25 published base files** (including `LICENSE`) and all 13 `@nomibot/*@1.0.0` expansion archives stay within the Core, per-pack, and compressed archive guards in `tests/package.mjs` and `tests/expansions.mjs`; `npm.cmd test` passes 100% across Core 17 standalone, subpath packs, reverse load order, late upgrades, single-bot registration, box-local drag-scroll anchoring, and opt-in `pause-control`.
- [x] **Character Deep-Link & Split-Pane Roster Contract:** `?character=orbit` selects Orbit (`#chosen` reads `"Orbit"`); `#characters button` renders the full 1,177-companion cast from `catalog.ts` (`catalog.generated.ts`) with exact character names (`textContent === who.name`) and supports package filtering, the desktop Collection Rail, mobile Radix `Select`, lazy collection loading (`~53 kB` raw / `~20.3 kB` gz initial `nomibot` chunk + 15 bundled themes + 43 expansion `pack-*` chunks), live search, shuffle, and prev/next stepping with zero layout shift.
- [x] **Live Synchronization & Zero Layout Shift:** Clicking `#signature` sets `#animation` (`data-value="signature"`) and syncs all 3 `nomi-bot` instances (stage + 2 footers); `[data-visit="tour"]` triggers the credit visit and returns animation mode to `"auto"`. Switching characters, opening Radix `Select` / mobile nav `Popover`, clicking `#install` / `#copy-code`, and toggling `#linked` / `#show` produce **0px layout shift**.
- [x] **Customize & Export Integrity:** Editing `#label`, toggling `#linked` + `#url` validation, `#seasonal`, `#show`, palette/language selectors, and `button[type="reset"]` update both live footers and `#snippet`; Core companions export clean 1-line snippets, bundled themes emit `nomibot/<collection>` React imports or `packs/<collection>.js` HTML scripts, and expansions emit `"use client"` + `@nomibot/<slug>/react` or versioned jsDelivr pack scripts; `#copy-code` disables on invalid URLs and copies cleanly on valid state.
- [x] **Theme, Discovery, Resilience, `/docs` Portal & SEO Integrity:** Toggling dark mode (`[aria-label="Dark mode"]`) persists `html.dark` across reload and syncs with `/docs`; `document.title` stays fixed at `"NomiBot — Tiny pixel companions that live on your footer"` on `/`; `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, `llms.txt`, `favicon.ico`, evergreen Light Editorial Card `og-image.jpg` (`1200×630` progressive 4:4:4 JPEG with evergreen badges and zero byte/count stats), Google Search Console verification tag, `@graph` JSON-LD, Fumadocs 17 `/docs` MPA portal (`docs.html` + static `docs-search.json` + deferred `search-dialog`), interactive MPA HTTP 404 meadow page (`404.html`), zero-RTT `#startup-screen`, `AppErrorBoundary`, and `SectionFallback` work cleanly; `playground/dist` contains zero `character-lab` files and zero eager `pack-*` modulepreloads; `0` untitled `<a>` links, `0` backdrop-blur overlays, and `0` Chrome DevTools form-field Issues (every form control explicitly named/ID'd across `/` and `/docs`).
- [x] **Accessibility & Responsive Invariant:** Skip link, single `<main>`, `h1 → h2 → h3` hierarchy, WCAG AA contrast (`#c34315` light / `#ff7d45` dark `--primary`), valid `aria-controls` targets across all non-collapsed controls (`0` dangling IDs), keyboard petting (`P`), reduced-motion pause behavior (`#pause:disabled`), opt-in `<nomi-footer pause-control>` shadowRoot inline SVG pause icon, mobile header exposing `/docs` + mobile nav popover with `0px` scroll jitter, zero horizontal overflow (`scrollWidth <= innerWidth`) at `320`, `390`, `768`, `1024`, and `1440`px, and zero console/page/network errors.
- [x] **Clean Quality Gate:** `lint`, `format:check`, `typecheck`, `lint:tailwind`, `check:pack`, `vite build` (with Rolldown `react`/`pack-*`/`nomibot` & lazy-split below-fold chunk splitting), all Playwright suites (`footer.test.mjs`, `site.test.mjs`, `docs.test.mjs`, `character-lab.test.mjs`), catalog parity (`catalog.test.mjs`), and the analytics unit suite pass with **0 errors and 0 warnings**.
