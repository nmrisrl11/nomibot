# NomiBot characters

Twig is the default. Select a robot by its lowercase ID in React or HTML.

```tsx
<NomiBot character="echo" credit="Made by Alex" />
```

```html
<nomi-footer character="orbit"></nomi-footer>
```

In the [playground](https://try-nomibot.vercel.app/), choose from 17 core bots and 18 optional companions, then press the signature button in the Try live bar. Use Auto to see how their routines differ, or deep-link directly with `?character=<id>`.

![Sixteen signature moves](signatures.gif)

| ID       | Personality  | Signature       | Favorite actions      |
| -------- | ------------ | --------------- | --------------------- |
| `twig`   | Friendly     | Scarf flutter   | Mixed routine         |
| `pixel`  | Affectionate | Heart burst     | love, wave, wink      |
| `byte`   | Quick-witted | Binary cascade  | type, debug, hop      |
| `sprite` | Playful      | Leaf flurry     | hop, dance, inspect   |
| `glitch` | Mischievous  | Signal scramble | wink, shake, hop      |
| `cache`  | Drowsy       | Sleep cycle     | nap, yawn, stretch    |
| `patch`  | Caring       | Pixel repair    | inspect, debug, proud |
| `voxel`  | Methodical   | Cube spin       | look, inspect, nod    |
| `echo`   | Musical      | Beat drop       | dance, hop, wave      |
| `kernel` | Steady       | Power surge     | proud, nod, stretch   |
| `syntax` | Studious     | Code compile    | type, coffee, debug   |
| `dash`   | Restless     | Turbo dash      | walk, hop, stretch    |
| `orbit`  | Dreamy       | Star orbit      | look, nap, inspect    |
| `proxy`  | Cautious     | Lockdown        | shy, look, nod        |
| `vector` | Curious      | Compass sweep   | walk, look, inspect   |
| `bug`    | Clumsy       | Error bounce    | sneeze, hop, debug    |
| `flux`   | Magnetic     | Magnet pull     | catch, dance, walk    |

All characters share Twig’s movement, naps, letter visits, taps, petting and drag physics. Personalities weight idle choices, the length of quiet pauses, credit greetings and tap responses. Signature moves also appear in Auto. Twig keeps his scarf. The other robots wear chest emblems.

## Optional packs

![Eighteen optional pack signature moves](packs.gif)

Run `npm.cmd run dev --prefix playground` and open `/character-lab.html`. Auto uses the real footer engine for visits, taps, pets, dragging and trust. Signature loops each 40-frame move. Neutral and Happy show static poses. The three local collections share the core clock and gesture handlers.

| Local module             | Named exports                              |
| ------------------------ | ------------------------------------------ |
| `nomibot-packs/fantasy`  | rune, hex, veil, crown, prism, folio       |
| `nomibot-packs/everyday` | snap, slot, crema, toast, dial, spool      |
| `nomibot-packs/space`    | scout, relay, hatch, flare, zenith, lander |

Install with `npm install nomibot@0.4.0 nomibot-packs@0.1.0`. For plain HTML, copy the versioned module snippet from the playground or see the [pack examples](../packs/README.md).

Import the element first and register the selected designs before mounting a footer. Registration is idempotent and skips server rendering. A named import lets a bundler drop other designs.

```js
import "nomibot/element";
import { registerBots } from "nomibot-packs";
import { rune } from "nomibot-packs/fantasy";
import { relay } from "nomibot-packs/space";

registerBots(rune, relay);
```

Use `character="rune"` or `character="relay"` on the existing React component or HTML element. For TypeScript, extend the registered IDs in the same client module.

```ts
import type {} from "nomibot";
declare module "nomibot" {
	interface NomiBotPacks {
		rune: true;
		relay: true;
	}
}
```

For a complete group, use `import * as fantasy from "nomibot-packs/fantasy"` and `registerBots(...Object.values(fantasy))`. The lab imports the source directly. Pack names must be unique across groups and the core roster because they determine the trust keys.

After building the archives, run `node packs/measure.mjs` to compare minified browser JavaScript with the core alone (`19,717 B` gz), one named bot (`+913 B` gz for `rune`), each full group (`+2,244 B` Fantasy, `+2,138 B` Everyday, `+2,231 B` Space), and all groups together (`+4,946 B` gz; `24,663 B` gz combined). The 10-file `nomibot-packs@0.1.0` tarball is `7,695 B` compressed (`25,661 B` unpacked). Use `npm.cmd run check:pack` for the separate five-file core archive limit (`24,002 B` compressed / `<= 25,000 B`).

## Adding a character

Use Pixel as a small working example. Follow the [local setup](../playground/README.md#local-development) with Node 24. The playground imports the source modules directly. Reload after changing a custom element. The generated root `nomibot.js` is ignored and rebuilt before tests and packaging.

### 1. Design the profile

Append an object in [profiles.js](../src/profiles.js). Pick a unique single-word ASCII name. Its lowercase spelling is the public ID and trust key. Renaming it will break existing selections and saved moods.

```js
{
  name: "Pixel",
  trait: "Heart eyes",
  accent: "#ff5266",
  shade: "#ab193b",
  eyes: "#ff3c55",
  personality: "Affectionate",
  actions: "love wave wink",
  hello: "send",
  tap: "love",
  signature: "Heart burst",
  badge: "o.o./ooo.",
}
```

[The registry](../src/characters.js) supplies the shared palette, chest emblem, empty head cache and lazy [memory](../src/memory.js). Twig is registered separately and keeps the scarf. Keep the display labels short. Personality text is descriptive. Behavior comes from the following fields.

- **actions** weighs three space-separated favorites in [Auto](../src/routines.js). Use existing actions from [timing.js](../src/timing.js) or the special `walk` routine. The first choice also affects pacing.
- **hello** favors `wave`, `send` or `hide` around the credit. **tap** favors a reaction such as `love`, `shy` or `wink`. Check [reactions.js](../src/reactions.js) for supported reactions. Repeated taps and trust still influence the result.
- **badge** uses slash-separated rows, dots for empty pixels and palette keys from [sprites.js](../src/sprites.js). The body maps `o`, `r` and `c` to accent, shade and eyes.

### 2. Draw the silhouette and expressions

Add a case and a signature glyph in `marks` in [heads.js](../src/heads.js), keyed by the exact display name. Use `put(x, y, pattern, outline)` for layers. The head palette uses `a`, `d` and `e` for the three profile colors. Keep the drawing inside the 32 × 36 logical canvas with feet at (16, 33). Check glove clearance, the silhouette against both themes and the visor alignment under shared expressions.

| Frame | Cached head                      |
| ----- | -------------------------------- |
| 0     | Neutral                          |
| 1     | Blink                            |
| 2     | Smile                            |
| 3     | Signature mark                   |
| 4     | Empty visor for shared reactions |

### 3. Animate the signature

Add a matching case in [signatures.js](../src/signatures.js). Use the existing `stamp` helper and frames 0–39. Return to the starting pose by the last frame. For a body offset, use the signature branch of [draw.js](../src/draw.js). Check frame 12 with reduced motion. Keep poses within the moving hit area.

[The bot](../src/bot.js) owns playback and input. Reuse its clock, [drag physics](../src/drag.js), [letter visits](../src/credits.js) and [footer](../src/footer.js). Avoid extra listeners, timers, image downloads and per-frame canvas allocation.

### 4. Connect the public API and previews

- Append the ID to `NomiBotCharacter` in [index.d.ts](../index.d.ts) in registry order. The React wrapper and HTML selector already forward it.
- The playground reads the roster automatically from `Bot.roster` (`src/element.js`) via [bot.ts](../playground/src/lib/bot.ts).
- Update character counts (`playground/index.html`, `playground/public/llms.txt`, docs), the roster above, README previews, integration guide and changelog. Keep art in docs or playground.

### 5. Verify

Update the [playground tests](../playground/tests/site.test.mjs) and the roster and signature expectations in [footer.test.mjs](../tests/footer.test.mjs). Run `npx playwright install chromium` once, then `npm test`. Check character switching, wide and wrapped credits, taps, petting, throws, keyboard focus, pauses and reduced motion on a narrow screen.

Run `npm run format`, `npm run lint` and `npm run check:pack`. The compressed budget is 25 kB for the five published files. Review growth before changing the budget. See [publishing](npm.md#publishing-and-maintaining-the-mirror).
