# Changelog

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
