# NomiBot Playground — Design System (`playground/docs/design-system.md`)

The playground design system translates **Twig's Warm Retro-Terminal Meadow** palette into a modular Tailwind CSS v4 + shadcn/ui (Radix UI) token architecture that feels cohesive in both light and dark modes while meeting WCAG AA contrast and Modern Web Guidance standards.

---

## 1. Semantic Color Tokens

Defined in `playground/src/styles/tokens.css` under `:root` (light parchment) and `.dark` (twilight indigo), mapped into Tailwind v4 via `@theme inline`.

| Semantic Role            | CSS Variable                                   | Light Mode (`:root`) | Dark Mode (`.dark`) | Usage                                                         |
| :----------------------- | :--------------------------------------------- | :------------------- | :------------------ | :------------------------------------------------------------ |
| Page Canvas              | `--background`                                 | `#fbf9f4`            | `#11121c`           | App background; warm paper vs. deep twilight indigo           |
| Primary Text             | `--foreground`                                 | `#202034`            | `#f7f3e8`           | Headings, body copy, strong labels (Twig ink / cream shell)   |
| Elevated Surface         | `--card`                                       | `#ffffff`            | `#181a28`           | Preview frames, code card, customize drawer, gallery articles |
| Subtle Surface           | `--muted` / `--secondary` / `--surface-subtle` | `#f3efe6`            | `#212437`           | Inset strips, secondary pills, toolbar wells                  |
| Muted Text (WCAG AA)     | `--muted-foreground`                           | `#56556e`            | `#a8a7be`           | Secondary descriptions, metadata, captions (>= 4.5:1)         |
| Primary Accent           | `--primary`                                    | `#c34315`            | `#ff7d45`           | Primary CTAs, active indicators, Twig terracotta-amber        |
| Primary Foreground       | `--primary-foreground`                         | `#fffdf9`            | `#141118`           | Text/icons placed directly on `--primary`                     |
| Terminal Mint Accent     | `--brand-mint`                                 | `#0f766e`            | `#68f6e2`           | Terminal prompt, syntax highlights, live mood accents         |
| Hairline Border          | `--border`                                     | `#e5dfd2`            | `#2d3047`           | Card dividers, bezel edges, surface outlines                  |
| Form Control Outline     | `--input`                                      | `#dcd4c4`            | `#363a54`           | Input fields, select triggers, control borders                |
| Focus Ring               | `--ring`                                       | `#c34315`            | `#ff7d45`           | Visible `:focus-visible` indicator (>= 3:1 contrast)          |
| Destructive / Validation | `--destructive`                                | `#c8332b`            | `#f4665c`           | Invalid URL feedback and reset emphasis                       |
| Dynamic Companion Tint   | `--tile-accent` / `--hero-accent`              | `character.accent`   | `character.accent`  | Active character highlight ring/glow via `oklab` color-mix    |

### Color Mixing & Theme Rules

- **Use `color-mix(in oklab, ...)` ONLY:** Never use `color-mix(in oklch, ...)` with low-chroma neutrals (avoids Chromium's reddish/magenta interpolation bug on near-neutral colors).
- **Zero FOUC Theme Sync:** `playground/index.html` declares `<meta name="color-scheme" content="light dark">` and runs an inline pre-paint script that synchronizes both `html.dark` and `documentElement.style.colorScheme` from `localStorage["nomibot.theme"]` or `prefers-color-scheme`.
- **Two-State Toggle with System Recovery:** Toggling theme persists `nomibot.theme`, syncs across tabs via `window` `"storage"` events, and supports returning to system defaults cleanly while keeping `html.dark` behavior deterministic.
- **Forced Colors Resilience:** Under `@media (forced-colors: active)`, never rely solely on `box-shadow` or background fills for borders, separators, or focus rings — keep explicit `border` and `outline` declarations.

---

## 2. Typography Stack (Self-Hosted)

All fonts are self-hosted via Fontsource packages in `playground/package.json` and imported in `playground/src/styles/fonts.css` — zero third-party font CDN latency or privacy leakage.

| Token            | Font Family                                     | Package                                    | Role                                                                |
| :--------------- | :---------------------------------------------- | :----------------------------------------- | :------------------------------------------------------------------ |
| `--font-display` | `"Bricolage Grotesque Variable"`, sans-serif    | `@fontsource-variable/bricolage-grotesque` | Hero `h1`, section `h2` titles, character showcase names            |
| `--font-sans`    | `"Plus Jakarta Sans Variable"`, sans-serif      | `@fontsource-variable/plus-jakarta-sans`   | Body text, controls, buttons, form labels, helper microcopy         |
| `--font-mono`    | `"JetBrains Mono Variable"`, ui-monospace, mono | `@fontsource-variable/jetbrains-mono`      | Code exporter, `$ npm install nomibot`, `<kbd>` chips, `01 / 17`    |
| `--font-pixel`   | `"Silkscreen"`, ui-monospace, monospace         | `@fontsource/silkscreen`                   | Sparingly used tiny pixel-bitmap badges/counters on the stage bezel |

- Use `font-mono tabular-nums` on every live numeric readout (`01 / 17`, character indices) to guarantee zero horizontal jitter.
- Maintain a strict heading hierarchy (`h1` → `h2` → `h3`) with comfortable tracking (avoid overly tight negative tracking on short display titles like `"Meet Twig."`).

---

## 3. Layout Geometry & Concentric Radii

- **Container Measure:** Centered max-width layout (`max-w-5xl` / `~1040px`) with generous responsive padding (`px-4 sm:px-6`) and zero horizontal overflow verified at `320px`, `390px`, `768px`, `1024px`, and `1440px`.
- **Concentric Border Radii:** Inner controls subtract the parent's padding so nested corners stay mathematically harmonious:
  - Outer frame `rounded-2xl` (`16px`) + `p-2` (`8px`) → inner surface `rounded-lg` (`8px`) or `rounded-xl` (`12px`) with `p-1.5` (`6px`).
  - Stage bezel `rounded-2xl` → inner pixel meadow viewport `rounded-xl` → floating pill controls `rounded-lg`.
- **Touch & Pointer Targets:** Minimum `24×24px` interactive targets on fine pointers (preferably `32–36px`), expanding comfortably under `@media (pointer: coarse)` for mobile play.

---

## 4. Modular `playground/src/styles/` Architecture

`playground/src/index.css` is strictly an ordered `@import` entrypoint — zero utility overrides or component CSS live directly in `index.css`:

```css
@import "tailwindcss" source("./");
@import "tw-animate-css";
@import "shadcn/tailwind.css";
@import "./styles/fonts.css";
@import "./styles/tokens.css";
@import "./styles/base.css";
@import "./styles/scrollbars.css";
@import "./styles/stage.css";
```

| Stylesheet              | Responsibility                                                                                      |
| :---------------------- | :-------------------------------------------------------------------------------------------------- |
| `styles/fonts.css`      | Self-hosted `@fontsource-variable/*` and `@fontsource/silkscreen` imports                           |
| `styles/tokens.css`     | `@custom-variant dark`, `@theme inline` font/color/radius mappings, `:root` & `.dark` variables     |
| `styles/base.css`       | `@layer base` defaults, `color-scheme`, smooth scroll, `::selection`, focus-visible, reduced-motion |
| `styles/scrollbars.css` | Standards-first custom scrollbars with contrast guarantees and WebKit fallback                      |
| `styles/stage.css`      | Pixel-crisp canvas rules, meadow bezel framing, code syntax tokens, `@starting-style` disclosures   |

---

## 5. Custom Scrollbar Specification (`styles/scrollbars.css`)

Follows Modern Web Guidance for accessible, flicker-free scrollbars across Chromium, Firefox, and Safari:

- **Standard Properties:** `scrollbar-width: thin` and `scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track)` on `html, *` gated inside `@media screen and (pointer: fine) and (forced-colors: none)`.
- **3:1 Contrast Requirement:** `--scrollbar-thumb` achieves **>= 3:1 contrast** against both `--scrollbar-track` and the underlying surface background (required for macOS overlay scrollbars).
- **High-Contrast Mode:** `@media (prefers-contrast: more)` boosts thumb contrast cleanly.
- **No Transitions on `scrollbar-color`:** Avoids the WebKit scrollbar flicker bug.
- **WebKit Fallback:** Scoped strictly inside `@supports not (scrollbar-color: auto)` with `scrollbar-width: auto` reset inside that block, defining rounded, arrow-free thumbs with `@media (hover: hover)` hover/active states.

---

## 6. UI Craft, Motion & Anti-AI-Slop Rules

1. **shadcn/ui Radix Primitives Everywhere:** Replace native `<select>` and bare unstyled buttons with `@/components/ui/*` (`Badge`, `Button`, `Card`, `Field`, `Input`, `Label`, `ScrollArea`, `Select`, `Separator`, `Switch`, `Tabs`, `Tooltip`).
2. **Strict Lucide `*Icon` Rule:** Every icon import uses its canonical `*Icon` suffix (`CopyIcon`, `CheckIcon`, `SparklesIcon`, `SunIcon`, `MoonIcon`). Decorative icons carry `aria-hidden="true"`.
3. **Anti-AI-Slop Restraint:**
   - Flat, crisp active states (`bg-muted text-foreground border`) instead of heavy glowing shadows or rainbow gradients.
   - No gratuitous marketing eyebrow pills stacked above every section heading.
   - Surface frames ("Light surface" / "Dark surface") and terminal headers (`Footer.tsx` / `index.html`) exist for clarity, not ornament.
4. **Restrained, Compositor-Only Motion:**
   - Easing tokens: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` for UI transitions (`150–200ms`), plus subtle spring easing (`cubic-bezier(0.34, 1.56, 0.64, 1)` fallback + `linear(...)` physics curve) for tactile interactive pop.
   - Animate **only** compositor properties (`opacity`, `transform`). **Never use `transition-all`**.
   - Use `@starting-style` + `transition-behavior: allow-discrete` for smooth Customize panel reveals.
   - Gate hover lifts/tints behind `@media (hover: hover) and (pointer: fine)`.
   - Respect `@media (prefers-reduced-motion: reduce)` by disabling spatial motion while keeping instant state/color feedback — **never** apply a blanket `animation-duration: 0.01ms` rule.
5. **WCAG AA Accessibility:**
   - Readable copy uses full `text-foreground` or `text-muted-foreground` — never sub-AA opacity modifiers (`/60`, `/75`, `/80`).
   - Icon-only buttons always carry an explicit `aria-label` and optional shadcn `Tooltip`.
   - Keep the Pause/Play button visible without `aria-pressed` when its accessible label toggles between Pause and Play.
