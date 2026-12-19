# NomiBot — Brand Identity (`playground/docs/brand.md`)

> **Tagline:** _Tiny pixel companions that live on your footer._

---

## 1. The Idea

Most website footers are dead space — a copyright line, a row of muted links, and nothing that remembers you stopped by. **NomiBot** turns that quiet corner into a tiny living habitat.

A single component (`<NomiBot />` in React or `<nomi-footer></nomi-footer>` in plain HTML) drops a procedural pixel-art robot right beside your credit. It walks across the letters, peeks around your name, curls up for a nap when the page goes quiet, reacts when visitors pet its head or toss it gently across the bar, and remembers how each visitor treats it locally in the browser — with zero external images, zero runtime dependencies, and a lightweight footprint.

---

## 2. The Name & Mascot

- **NomiBot** blends creator **Nomer Israel** (`Nomi`) with **Bot** — approachable, compact, memorable as an npm package (`nomibot`), HTML custom element (`<nomi-footer>` / `<nomi-bot>`), and character universe.
- **Twig** is the default companion and brand ambassador. Drawn on a crisp `32 × 36` logical pixel canvas, Twig combines a cozy cream CRT monitor chassis (`#fff3d9`), a midnight-indigo screen face (`#202034`) glowing with terminal mint-cyan eyes (`#68f6e2`), a leaf sprout on top, and a fluttering terracotta-amber scarf (`#ff7335`). Only Twig wears the scarf; the rest of the cast (Core 17 loaded by default, 15 bundled themes inside `nomibot`, and 13 optional `@nomibot/*` expansion packages) each carry distinct silhouettes, visors, chest emblems, and signature moves.

---

## 3. Visual Identity: Warm Retro-Terminal Meadow

The playground wraps Twig's pixel world in an intentional **Warm Retro-Terminal Meadow** aesthetic rather than a generic SaaS template:

- **Anchored in Twig's Actual Palette:**
  - **Midnight Indigo (`#202034` / `#11121c`):** Drawn directly from Twig's CRT bezel and night-meadow sky, replacing cold generic grays in dark mode and anchoring crisp ink in light mode.
  - **Terracotta-Amber (`#ff7335` / `#c34315` / `#ff7d45`):** Twig's fluttering scarf — used with restraint for primary actions (`#c34315` WCAG AA light `--primary`, `#ff7d45` dark `--primary`), active rings, and tactile accents.
  - **Warm Parchment & Cream (`#fbf9f4` / `#fff3d9`):** Twig's retro hardware shell — keeps light mode soft and tactile like printed stationery, and warms dark-mode typography.
  - **Terminal Mint-Cyan (`#68f6e2` / `#0f766e`):** Twig's glowing CRT screen face — reserved for live terminal prompts, code highlights, mood indicators, and subtle micro-accents.
- **Tactile Framing:** The live pixel meadow sits inside a clean monitor/stage bezel with crisp pixel-scaled rendering (`image-rendering: pixelated`), day and night skyscapes synced to the active theme, and a uniform terracotta-amber active state across the companion roster.
- **Typography Contrast:** Expressive, friendly display headings (**Bricolage Grotesque**), clean UI body copy (**Plus Jakarta Sans**), and developer-grade code & counters (**JetBrains Mono**) reinforce the meeting point of retro hardware craft and modern web engineering.

---

## 4. The Core Personality Matrix

Every companion shares NomiBot's core physics, letter visits, head-rubbing (`P`), drag-and-toss reactions, daily clock routines, and per-site trust memory (`Wary` → `Curious` → `Friendly` → `Affectionate`), while expressing a distinct silhouette, accent palette, and signature move:

| #   | ID       | Name   | Visual Trait   | Personality  | Signature Move  | Favorite Actions      | Accent    | Eyes      |
| --- | -------- | ------ | -------------- | ------------ | --------------- | --------------------- | --------- | --------- |
| 01  | `twig`   | Twig   | Scarf & sprout | Friendly     | Scarf flutter   | Mixed routine         | `#ff7335` | `#68f6e2` |
| 02  | `pixel`  | Pixel  | Heart eyes     | Affectionate | Heart burst     | love, wave, wink      | `#ff5266` | `#ff3c55` |
| 03  | `byte`   | Byte   | Binary         | Quick-witted | Binary cascade  | type, debug, hop      | `#519dff` | `#46f3ff` |
| 04  | `sprite` | Sprite | Leaf eyes      | Playful      | Leaf flurry     | hop, dance, inspect   | `#b5ef4b` | `#c0ff6d` |
| 05  | `glitch` | Glitch | Signal loss    | Mischievous  | Signal scramble | wink, shake, hop      | `#bd66dd` | `#ff5ac8` |
| 06  | `cache`  | Cache  | Sleep mode     | Drowsy       | Sleep cycle     | nap, yawn, stretch    | `#bf91ff` | `#dcbbff` |
| 07  | `patch`  | Patch  | Repair         | Caring       | Pixel repair    | inspect, debug, proud | `#ffb265` | `#ffc275` |
| 08  | `voxel`  | Voxel  | Wireframe      | Methodical   | Cube spin       | look, inspect, nod    | `#fff0dc` | `#43f7f4` |
| 09  | `echo`   | Echo   | Equalizer      | Musical      | Beat drop       | dance, hop, wave      | `#ffd64a` | `#ffe357` |
| 10  | `kernel` | Kernel | Power          | Steady       | Power surge     | proud, nod, stretch   | `#ffc12e` | `#ffd643` |
| 11  | `syntax` | Syntax | Closing tag    | Studious     | Code compile    | type, coffee, debug   | `#3ce7bc` | `#51f8cd` |
| 12  | `dash`   | Dash   | Turbo          | Restless     | Turbo dash      | walk, hop, stretch    | `#ff5149` | `#ff9346` |
| 13  | `orbit`  | Orbit  | Star eyes      | Dreamy       | Star orbit      | look, nap, inspect    | `#df8afa` | `#f6adff` |
| 14  | `proxy`  | Proxy  | Lockdown       | Cautious     | Lockdown        | shy, look, nod        | `#77ebbf` | `#65ffc1` |
| 15  | `vector` | Vector | Direction      | Curious      | Compass sweep   | walk, look, inspect   | `#ddf44a` | `#e4ff41` |
| 16  | `bug`    | Bug    | Alert          | Clumsy       | Error bounce    | sneeze, hop, debug    | `#ff535f` | `#ff91b1` |
| 17  | `flux`   | Flux   | Polarity       | Magnetic     | Magnet pull     | catch, dance, walk    | `#459dff` | `#51deff` |

Opt-in bundled themes inside the single `nomibot` package expand the cast across **AI Agents** (`nomibot/ai`), **Arcade** (`nomibot/arcade`), **Cafe** (`nomibot/cafe`), **Cloud** (`nomibot/cloud`), **Cyber** (`nomibot/cyber`), **DevTools** (`nomibot/devtools`), **Everyday** (`nomibot/everyday`), **Fantasy** (`nomibot/fantasy`), **Frameworks** (`nomibot/frameworks`), **Languages** (`nomibot/languages`), **Nature** (`nomibot/nature`), **Ocean** (`nomibot/ocean`), **Space** (`nomibot/space`), **Studio** (`nomibot/studio`), and **Transit** (`nomibot/transit`), alongside 13 optional `@nomibot/*` expansion packages — see [`docs/characters.md`](../../docs/characters.md) and [`docs/release-batches.md`](../../docs/release-batches.md).

---

## 5. Voice & Microcopy Principles

1. **Warm, Concise, and Literal:** Speak like a thoughtful craftsperson introducing a desk toy — never hyped SaaS copy. Prefer _"Meet Twig."_ and _"Try it in a footer"_ over _"Supercharge your footer engagement with AI-powered micro-delight."_
2. **Show, Then Invite:** Lead with direct verbs (`Scarf flutter`, `Full tour`, `Customize`, `Copy code`) and short observations (`Friendly · Feels curious`).
3. **Honest, Evergreen Clarity:** State durable technical facts plainly (`Lightweight`, `Zero dependencies`, `React & HTML`, `Saved locally per browser`) rather than fragile hardcoded character counts or byte stats that drift as the cast grows.
4. **Respectful Playfulness:** Keep tooltips, error states, and keyboard hints (`Press P to pet`) crisp and accessible — humor lives in the bots' animations, not verbose UI paragraphs.
