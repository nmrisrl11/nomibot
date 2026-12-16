# Changelog

## Unreleased

- Move the playground to a private React 19, TypeScript and Vite app and redesign it with the Warm Retro-Terminal Meadow palette, self-hosted typography (`Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono`, `Silkscreen`), a modular Tailwind v4 design system, feature-first architecture, shadcn/ui Radix controls, day and night pixel-meadow scenes, a comparison gallery and highlighted React and HTML exports.
- Add root `AGENTS.md`, project-scoped agent skills and the `playground/docs/` reference suite. See the [playground guide](playground/README.md). The published library API is unchanged.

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
