# NomiBot Playground — References (`playground/docs/references.md`)

Curated design engineering, web platform, accessibility, and companion-UX references that guide decisions across the NomiBot playground.

---

## 1. Design Engineering & Motion Craft

- **Emil Kowalski — Design Engineering Principles** (`emil-design-eng`, `animation-performance`, `fix-layout-shift`, `mobile-native`, `break-ui`):
  - Restrained, purposeful motion with `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (`150–200ms`) and compositor-only animations (`opacity`, `transform`).
  - Concentric border radii, crisp flat active states, zero layout shift (`tabular-nums`, stable slots), and edge-case UI resilience across long strings and narrow viewports.
- **Vercel React & Web Design Guidelines** (`vercel-react-best-practices`, `web-design-guidelines`):
  - Derive state during render rather than synchronizing with `useEffect`, avoid unnecessary re-renders, keep interactive controls snappy with React 19 concurrent primitives, and maintain clean semantic HTML.

---

## 2. Component System & Styling

- **shadcn/ui (Radix Nova) & Radix UI Primitives:**
  - Accessible comboboxes (`Select`), `Tabs`, `Switch`, `Tooltip`, `Card`, `Badge`, `Field`, and `Separator` built on WAI-ARIA patterns while keeping `src/components/ui/` free of domain logic.
- **Tailwind CSS v4 (`@tailwindcss/vite` + `@theme inline`):**
  - CSS-first semantic token architecture split into modular stylesheets (`fonts.css`, `tokens.css`, `base.css`, `scrollbars.css`, `stage.css`) orchestrated by a pure `@import` entrypoint (`src/index.css`), plus standalone HTML-entry stylesheets (`startup.css` for `index.html`, `not-found.css` for `404.html`).
- **Fontsource Self-Hosted Typography:**
  - `@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/plus-jakarta-sans`, and `@fontsource-variable/jetbrains-mono` bundled directly into Vite output for zero external requests and crisp rendering.

---

## 3. Modern Web Platform & Accessibility Guidance

- **WCAG 2.2 AA & WAI-ARIA Authoring Practices (`frontend-a11y`):**
  - Contrast ratios (`>= 4.5:1` text, `>= 3:1` UI components & focus indicators), Skip-to-main-content navigation, clear descriptive canonical `document.title` (WCAG 2.4.2), accessible Pause control with inline SVG iconography (WCAG 2.2.2), and minimum interactive target sizing.
- **Arrow-Free Standards-First Custom Scrollbars:**
  - `scrollbar-width: thin` + `scrollbar-color` (Firefox) with >= 3:1 thumb contrast against both track and surface background, `@media (prefers-contrast: more)`, zero `scrollbar-color` transitions (avoiding WebKit flicker), and `@supports selector(::-webkit-scrollbar)` (resetting both `scrollbar-width: auto` and `scrollbar-color: auto` with `::-webkit-scrollbar-button { display: none; }`) for arrow-free Windows Chromium and WebKit scrollbars.
- **Safe Color Mixing & Discrete Disclosures:**
  - `color-mix(in oklab, ...)` (avoiding Chromium's low-chroma `oklch` neutral hue-shift bug), `<meta name="color-scheme" content="light dark">`, `@media (forced-colors: active)` safe borders, and `@starting-style` + `transition-behavior: allow-discrete` for smooth panel entry.

---

## 4. Pixel-Art & Desktop Companion UX

- **NomiBot Library Architecture (`docs/characters.md`, `docs/npm.md`):**
  - Crisp `32 × 36` logical pixel rendering scaled with `image-rendering: pixelated`, shadow-DOM encapsulation (`<nomi-footer>`, `<nomi-bot>`), zero external sprite sheets, and local-only trust memory.
- **Classic Desk Toys & Tamagotchi-Inspired Micro-Feedback:**
  - Immediate cause-and-effect reactions (petting, tossing, credit visits, idle naps) where personality is communicated through silhouette, timing, and subtle state badges rather than verbose text explanations.
