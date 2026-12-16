# NomiBot characters

Twig is the default. Select a robot by its lowercase ID in React or HTML.

```tsx
<NomiBot character="echo" credit="Made by Alex" />
```

```html
<nomi-footer character="orbit"></nomi-footer>
```

In the [playground](https://nmrisrl11.github.io/nomibot/), choose a character, then press the named signature button. Use Auto to see how their routines differ. The [gallery](https://nmrisrl11.github.io/nomibot/#gallery) compares the original visitor portraits with their playable designs. Select a name to open that character.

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

## Adding a character

Use Pixel as a small working example. Follow the [local setup](../playground/README.md#local-development) with Node 24. The playground imports the source modules directly. Reload after changing a custom element. The generated root `nomibot.js` is ignored and rebuilt before tests and packaging.

### 1. Design the profile

Append an object in [profiles.js](../src/profiles.js). Pick a unique single-word ASCII name. Its lowercase spelling is the public ID, gallery filename stem and trust key. Renaming it will break existing selections and saved moods.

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
- The playground reads the roster automatically. Add a matching lowercase WebP sheet to [originals](../playground/public/originals/) using the existing 2 × 2 layout, or exclude designs without an original from the comparison list in [visitor-gallery.tsx](../playground/src/features/gallery/visitor-gallery.tsx).
- Update character counts, the roster above, README previews, integration guide and changelog. Keep art in docs or playground.

### 5. Verify

Update the [playground tests](../playground/tests/site.test.mjs) and the roster and signature expectations in [footer.test.mjs](../tests/footer.test.mjs). Run `npx playwright install chromium` once, then `npm test`. Check character switching, wide and wrapped credits, taps, petting, throws, keyboard focus, pauses and reduced motion on a narrow screen.

Run `npm run format`, `npm run lint` and `npm run check:pack`. The compressed budget is 25 kB for the five published files. Review growth before changing the budget. See [publishing](npm.md#publishing-and-maintaining-the-mirror).
