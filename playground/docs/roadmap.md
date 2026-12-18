# NomiBot Playground — Roadmap (`playground/docs/roadmap.md`)

This roadmap outlines thoughtful post-MVP enhancements for the playground while preserving NomiBot's strict core invariants.

---

## 1. Non-Negotiable Scope Boundaries

- **Root Library Stays Tiny & Zero-Dep:** No playground feature may add dependencies to root `package.json`, bloat `nomibot.js`, or push the packed npm archive past the compressed size guard in `tests/package.mjs`.
- **Privacy-First & Zero-Network Library:** Never add accounts, cookies, user profiling, or external API dependencies to the playground, and keep the published `nomibot` npm library 100% zero-network. The playground ships as a static MPA bundle on Vercel (`https://try-nomibot.vercel.app/`) with cookie-free, GPC/DNT-respecting analytics only.
- **Zero Visual Clutter:** New controls or presets must earn their space and preserve the immediate "land and play with Twig in 1 second" experience.

---

## 2. Post-MVP Phases

### v1.1 — Extended Presets & Shareable Configs _(Deferred)_

- **Additional Footer Recipes:** Expand beyond the 4 built-in palette presets (`Twig Meadow`, `Warm Paper`, `Mint Terminal`, `Terracotta`) with layout-focused recipes (e.g., _Minimal Monochrome_, _Link-Only Signature_) that populate both typography and surface options cleanly.
- **Optional URL Config Sharing:** Copy a shareable playground link encoding character + non-default style options (while keeping `?character=<id>` clean and default-first).
- **Framework Snippet Tabs:** Optional copyable Next.js App Router (`"use client"`) and Astro integration tabs alongside React and Plain HTML.

### v1.2 — Companion Deep-Dive & Interactive Sandbox _(Deferred)_

- **Daily Routine Time Scrubber:** Preview how each companion's idle schedule shifts across morning coffee, afternoon hops, evening scarf/yawn, and late-night coding without changing the visitor's system clock.
- **Seasonal Preview Toggle:** Preview October pumpkin and December holly props on demand directly inside the Hero Stage as well as the Footer Studio.
- **Character Comparison Drawer:** Compare two companions side by side (signature moves, favorite idle weights, and palette swatches).

### v2.0 — Community & Creator Tooling

- **Character Contribution Workbench _(Shipped in dev `/character-lab`)_:** Local-dev-only Pixel-Art Creator Workbench with `6×` Light/Dark sprite loupe, `f=0..39` interactive frame scrubber (`f=0` / `f=12` / `f=20` presets), optional `32 × 36` pixel grid + visor/face/glove bounds SVG overlay, 5-frame head strip (`0–4`), live Light/Dark `<nomi-footer>` sandboxes, `1×` Core scale comparison, and a viewport-lazy Collection Sheet.
- **Automated Visual Regression Checks:** Optional Playwright screenshot baselines for light/dark hero, roster, studio, and exporter states on desktop and mobile viewports.
