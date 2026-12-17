# NomiBot characters

Twig is the default. Select a robot by its lowercase ID in React or HTML.

```tsx
<NomiBot character="echo" credit="Made by Alex" />
```

```html
<nomi-footer character="orbit"></nomi-footer>
```

In the [playground](https://try-nomibot.vercel.app/), browse the full cast across **Core**, **Arcade**, **Cafe**, **Cyber**, **Everyday**, **Fantasy**, **Nature**, **Ocean**, **Space**, **Studio**, and **Transit**, then press the signature button in the Try live bar. Use Auto to see how their routines differ, or deep-link directly with `?character=<id>`.

![Core companion signature moves](signatures.gif)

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

## Themed collections

![Sample themed preview: Fantasy, Everyday, and Space companion signature moves](collections.gif)

_Preview sample from Fantasy, Everyday, and Space — [browse all ten themed collections live in the playground](https://try-nomibot.vercel.app/#companions)._

All ten themed collections (**Arcade**, **Cafe**, **Cyber**, **Everyday**, **Fantasy**, **Nature**, **Ocean**, **Space**, **Studio**, and **Transit**) ship inside the single zero-dependency `nomibot` package as lightweight opt-in subpaths while Core 17 stays lean by default:

- **Collection subpath:** `import "nomibot/fantasy"` (or `arcade`, `cafe`, `cyber`, `everyday`, `nature`, `ocean`, `space`, `studio`, `transit`, `all`), then pass the lowercase ID to `<NomiBot character="rune" />` or `<nomi-footer character="beacon"></nomi-footer>`.
- **Single tree-shaken companion:** `import { boba } from "nomibot/bots"` and pass `<NomiBot character={boba} />` (only that companion is bundled; note `void` is also exported as `voidBot`).
- **Plain HTML:** add `<script defer src="./packs/<collection>.js"></script>` alongside `./nomibot.js` in any order.

Every ID across Core and all ten themed collections is included in the `NomiBotCharacter` TypeScript union out of the box.

| ID       | Collection | Personality   | Signature        | Favorite actions       |
| -------- | ---------- | ------------- | ---------------- | ---------------------- |
| `cab`    | Arcade     | Competitive   | Insert coin      | type, hop, debug       |
| `claw`   | Arcade     | Focused       | Claw drop        | catch, inspect, look   |
| `kart`   | Arcade     | Speedy        | Checkered boost  | walk, hop, proud       |
| `pawn`   | Arcade     | Strategic     | Crown promote    | nod, inspect, proud    |
| `pin`    | Arcade     | Bouncy        | Bumper flash     | hop, dance, catch      |
| `token`  | Arcade     | Lucky         | Coin spin        | hop, dance, proud      |
| `juke`   | Arcade     | Groovy        | Track select     | dance, love, wink      |
| `mecha`  | Arcade     | Heroic        | Beam visor       | proud, nod, inspect    |
| `cube`   | Arcade     | Clever        | Face twist       | debug, inspect, type   |
| `card`   | Arcade     | Charming      | Deck shuffle     | wink, dance, look      |
| `yoyo`   | Arcade     | Showy         | Walk dog         | dance, hop, catch      |
| `boom`   | Arcade     | Spunky        | Fuse fizz        | hop, shake, proud      |
| `joy`    | Arcade     | Competitive   | Combo input      | type, debug, hop       |
| `brick`  | Arcade     | Bouncy        | Block bump       | hop, proud, catch      |
| `paddle` | Arcade     | Focused       | Ball rally       | catch, look, hop       |
| `medal`  | Arcade     | Proud         | High score       | proud, dance, wave     |
| `domino` | Arcade     | Clever        | Tile cascade     | nod, inspect, dance    |
| `gacha`  | Arcade     | Curious       | Capsule pop      | hop, dance, inspect    |
| `dart`   | Arcade     | Sharp         | Bullseye hit     | inspect, look, proud   |
| `plush`  | Arcade     | Cuddly        | Plush hug        | love, nap, wave        |
| `boba`   | Cafe       | Bubbly        | Pearl sip        | coffee, dance, hop     |
| `mochi`  | Cafe       | Squishy       | Mochi squish     | nap, love, shy         |
| `ramen`  | Cafe       | Hearty        | Noodle lift      | coffee, love, proud    |
| `matcha` | Cafe       | Zen           | Foam whisk       | coffee, nap, nod       |
| `bao`    | Cafe       | Warm          | Steamer puff     | nap, love, yawn        |
| `donut`  | Cafe       | Cheerful      | Sprinkle toss    | dance, hop, wave       |
| `honey`  | Cafe       | Mellow        | Honey drip       | love, nap, stretch     |
| `berry`  | Cafe       | Zesty         | Berry pop        | hop, wink, dance       |
| `waffle` | Cafe       | Toasty        | Syrup pour       | stretch, nod, proud    |
| `scoop`  | Cafe       | Breezy        | Swirl chill      | dance, wink, hop       |
| `nori`   | Cafe       | Tidy          | Rice pat         | nod, hop, sit          |
| `pie`    | Cafe       | Cozy          | Oven warm        | nap, love, coffee      |
| `latte`  | Cafe       | Artisanal     | Bloom pour       | coffee, inspect, nod   |
| `scone`  | Cafe       | Refined       | Jam dollop       | coffee, love, wink     |
| `flan`   | Cafe       | Bouncy        | Custard wobble   | dance, hop, wink       |
| `cocoa`  | Cafe       | Toasty        | Mallow float     | coffee, nap, love      |
| `bagel`  | Cafe       | Toasty        | Toasty flip      | hop, walk, nod         |
| `muffin` | Cafe       | Plump         | Crumb rise       | hop, stretch, love     |
| `taco`   | Cafe       | Zesty         | Salsa bounce     | dance, hop, wave       |
| `sushi`  | Cafe       | Zingy         | Wasabi zing      | hop, sneeze, proud     |
| `floppy` | Cyber      | Archival      | Shutter click    | type, nod, inspect     |
| `modem`  | Cyber      | Chatty        | Handshake sync   | type, debug, dance     |
| `pager`  | Cyber      | Prompt        | Alert buzz       | hop, wave, nod         |
| `crt`    | Cyber      | Nostalgic     | Degauss wave     | type, coffee, nap      |
| `chip`   | Cyber      | Logical       | Clock pulse      | debug, inspect, type   |
| `laser`  | Cyber      | Focused       | Beam sweep       | look, inspect, proud   |
| `drone`  | Cyber      | Agile         | Hover scan       | walk, look, catch      |
| `visor`  | Cyber      | Immersive     | Grid boot        | look, dance, inspect   |
| `coil`   | Cyber      | Electric      | Arc crackle      | proud, dance, hop      |
| `servo`  | Cyber      | Precise       | Grip calibrate   | inspect, catch, nod    |
| `reel`   | Cyber      | Methodical    | Tape seek        | debug, type, nod       |
| `vault`  | Cyber      | Guarded       | Code unlock      | nod, inspect, proud    |
| `node`   | Cyber      | Connected     | Packet burst     | type, debug, inspect   |
| `volt`   | Cyber      | Charged       | Peak surge       | hop, inspect, shake    |
| `holo`   | Cyber      | Dreamy        | Holo project     | look, dance, inspect   |
| `sentry` | Cyber      | Vigilant      | Sector sweep     | look, inspect, nod     |
| `scan`   | Cyber      | Snappy        | Line beep        | inspect, nod, catch    |
| `plug`   | Cyber      | Reliable      | Power link       | nod, proud, stretch    |
| `cell`   | Cyber      | Energetic     | Full charge      | hop, dance, proud      |
| `term`   | Cyber      | Focused       | Prompt blink     | type, debug, coffee    |
| `crema`  | Everyday   | Hospitable    | Foam heart       | coffee, wave, love     |
| `dial`   | Everyday   | Nostalgic     | Tune in          | dance, look, nod       |
| `slot`   | Everyday   | Competitive   | Ready set go     | hop, type, dance       |
| `snap`   | Everyday   | Observant     | Instant print    | inspect, look, wink    |
| `spool`  | Everyday   | Sentimental   | Rewind           | dance, nap, yawn       |
| `toast`  | Everyday   | Sunny         | Double pop       | hop, stretch, wave     |
| `bell`   | Everyday   | Punctual      | Wake-up call     | hop, nod, wave         |
| `whirl`  | Everyday   | Carefree      | Turbo breeze     | dance, stretch, walk   |
| `lumi`   | Everyday   | Attentive     | Spotlight sweep  | look, inspect, nod     |
| `kettle` | Everyday   | Comforting    | Steam whistle    | coffee, wave, love     |
| `gram`   | Everyday   | Soulful       | Vinyl spin       | dance, nap, wink       |
| `wash`   | Everyday   | Energetic     | Spin cycle       | hop, dance, type       |
| `keys`   | Everyday   | Literary      | Carriage return  | type, nod, inspect     |
| `post`   | Everyday   | Reliable      | Flag up          | walk, wave, nod        |
| `bento`  | Everyday   | Cozy          | Lid peek         | coffee, love, nap      |
| `cord`   | Everyday   | Chatty        | Line ring        | wave, look, nod        |
| `twist`  | Everyday   | Sweet         | Candy drop       | hop, dance, wink       |
| `tally`  | Everyday   | Precise       | Total sum        | type, inspect, nod     |
| `seam`   | Everyday   | Crafty        | Zigzag stitch    | type, inspect, proud   |
| `globe`  | Everyday   | Wistful       | Snow shake       | nap, look, stretch     |
| `crown`  | Fantasy    | Dignified     | Jewel salute     | proud, wave, nod       |
| `folio`  | Fantasy    | Patient       | Page turn        | type, inspect, nod     |
| `hex`    | Fantasy    | Theatrical    | Arc split        | dance, type, wave      |
| `prism`  | Fantasy    | Enigmatic     | Light split      | look, inspect, stretch |
| `rune`   | Fantasy    | Protective    | Rune seal        | proud, nod, inspect    |
| `veil`   | Fantasy    | Bashful       | Ghost signal     | look, shy, nap         |
| `ember`  | Fantasy    | Feisty        | Dragon breath    | hop, sneeze, proud     |
| `brew`   | Fantasy    | Experimental  | Potion overflow  | inspect, debug, hop    |
| `wick`   | Fantasy    | Gentle        | Flame dance      | nap, love, yawn        |
| `mimic`  | Fantasy    | Sneaky        | Treasure chomp   | look, wink, catch      |
| `briar`  | Fantasy    | Nurturing     | Wild bloom       | love, inspect, stretch |
| `quill`  | Fantasy    | Wise          | Spell scribble   | type, nod, inspect     |
| `spore`  | Fantasy    | Dreamy        | Spore puff       | nap, hop, sneeze       |
| `lute`   | Fantasy    | Melodic       | Chord drift      | dance, wave, wink      |
| `slime`  | Fantasy    | Squishy       | Jelly bounce     | hop, dance, catch      |
| `dice`   | Fantasy    | Lucky         | Nat twenty       | hop, proud, wink       |
| `anvil`  | Fantasy    | Sturdy        | Spark strike     | proud, nod, type       |
| `golem`  | Fantasy    | Steadfast     | Rune stomp       | nod, inspect, sit      |
| `sands`  | Fantasy    | Timeless      | Time flip        | inspect, look, nod     |
| `moth`   | Fantasy    | Luminous      | Wing shimmer     | dance, love, stretch   |
| `acorn`  | Nature     | Plucky        | Nut bounce       | hop, catch, proud      |
| `cloud`  | Nature     | Dreamy        | Sun shower       | nap, look, stretch     |
| `petal`  | Nature     | Cheerful      | Petal sway       | dance, wave, love      |
| `pebble` | Nature     | Balanced      | Cairn stack      | nod, nap, inspect      |
| `breeze` | Nature     | Airy          | Seed drift       | walk, dance, stretch   |
| `frost`  | Nature     | Crisp         | Frost chime      | inspect, nod, look     |
| `dew`    | Nature     | Gentle        | Ripple drop      | shy, love, stretch     |
| `pine`   | Nature     | Sturdy        | Needle rustle    | proud, nod, walk       |
| `fern`   | Nature     | Cozy          | Fresh unfurl     | stretch, coffee, nap   |
| `hive`   | Nature     | Industrious   | Honey buzz       | dance, type, hop       |
| `sunny`  | Nature     | Warmhearted   | Morning beam     | stretch, proud, wave   |
| `brook`  | Nature     | Tranquil      | Lotus bloom      | nap, love, wink        |
| `maple`  | Nature     | Brisk         | Autumn drift     | walk, dance, stretch   |
| `clover` | Nature     | Lucky         | Lucky spin       | hop, dance, wink       |
| `cactus` | Nature     | Spunky        | Cactus bloom     | proud, stretch, hop    |
| `bamboo` | Nature     | Centered      | Stalk sway       | nod, stretch, nap      |
| `willow` | Nature     | Graceful      | Vine curtain     | nap, stretch, love     |
| `moss`   | Nature     | Quiet         | Dew mist         | inspect, nap, coffee   |
| `tulip`  | Nature     | Perky         | Bulb open        | hop, love, wave        |
| `amber`  | Nature     | Timeless      | Resin gleam      | look, inspect, proud   |
| `beacon` | Ocean      | Watchful      | Harbor sweep     | look, proud, nod       |
| `buoy`   | Ocean      | Steadfast     | Swell clang      | hop, wave, nod         |
| `helm`   | Ocean      | Resolute      | Hard starboard   | proud, look, wave      |
| `naut`   | Ocean      | Intrepid      | Deep bubble      | inspect, walk, nod     |
| `sub`    | Ocean      | Adventurous   | Periscope up     | inspect, look, hop     |
| `jelly`  | Ocean      | Drifting      | Drift pulse      | nap, dance, stretch    |
| `pearl`  | Ocean      | Graceful      | Shell gleam      | shy, love, wink        |
| `anchor` | Ocean      | Grounded      | Drop anchor      | proud, nod, stretch    |
| `coral`  | Ocean      | Lively        | Reef shimmer     | dance, love, hop       |
| `squid`  | Ocean      | Elusive       | Ink puff         | wink, look, shy        |
| `crab`   | Ocean      | Snappy        | Claw snap        | walk, dance, hop       |
| `bottle` | Ocean      | Romantic      | Tide letter      | love, look, nap        |
| `whale`  | Ocean      | Gentle        | Spout mist       | love, nap, wave        |
| `shell`  | Ocean      | Timeless      | Spiral glow      | look, nap, inspect     |
| `otter`  | Ocean      | Playful       | Clam tap         | hop, catch, love       |
| `shark`  | Ocean      | Bold          | Fin patrol       | walk, proud, hop       |
| `manta`  | Ocean      | Fluid         | Wing glide       | stretch, dance, nap    |
| `puffer` | Ocean      | Jumpy         | Puff up          | hop, shy, sneeze       |
| `kelp`   | Ocean      | Swaying       | Current sway     | dance, stretch, look   |
| `conch`  | Ocean      | Melodic       | Ocean echo       | wave, love, look       |
| `flare`  | Space      | Daring        | Twin ignition    | hop, walk, stretch     |
| `hatch`  | Space      | Cautious      | Tether catch     | look, catch, shy       |
| `lander` | Space      | Levelheaded   | Touchdown        | walk, proud, nod       |
| `relay`  | Space      | Sociable      | Solar ping       | wave, dance, look      |
| `scout`  | Space      | Meticulous    | Letter scan      | walk, inspect, look    |
| `zenith` | Space      | Contemplative | Star focus       | look, nap, inspect     |
| `cosmo`  | Space      | Inquisitive   | Tractor beam     | inspect, catch, look   |
| `halo`   | Space      | Serene        | Ring tilt        | nap, look, stretch     |
| `comet`  | Space      | Impulsive     | Meteor streak    | walk, hop, sneeze      |
| `dock`   | Space      | Dependable    | Docking sequence | proud, catch, nod      |
| `nova`   | Space      | Radiant       | Supernova burst  | proud, dance, stretch  |
| `void`   | Space      | Mysterious    | Gravity well     | look, nap, debug       |
| `luna`   | Space      | Dreamy        | Tide chime       | nap, love, yawn        |
| `radar`  | Space      | Alert         | Dish sweep       | inspect, look, nod     |
| `gyro`   | Space      | Balanced      | Ring lock        | nod, inspect, proud    |
| `probe`  | Space      | Farsighted    | Golden pulse     | look, inspect, type    |
| `glide`  | Space      | Daring        | Heat reentry     | hop, walk, proud       |
| `quasar` | Space      | Intense       | Polar jet        | dance, hop, debug      |
| `crater` | Space      | Stoic         | Core scan        | nod, nap, catch        |
| `nebula` | Space      | Whimsical     | Star nursery     | dance, love, nap       |
| `brush`  | Studio     | Expressive    | Color stroke     | dance, wave, proud     |
| `ink`    | Studio     | Poetic        | Ink swirl        | type, inspect, nod     |
| `clay`   | Studio     | Grounded      | Wheel spin       | sit, inspect, nod      |
| `crane`  | Studio     | Graceful      | Paper fold       | stretch, dance, wave   |
| `ruler`  | Studio     | Precise       | Line measure     | inspect, type, nod     |
| `film`   | Studio     | Dramatic      | Action clap      | proud, wink, wave      |
| `lens`   | Studio     | Studious      | Slide focus      | inspect, debug, look   |
| `yarn`   | Studio     | Cozy          | Knit loop        | nap, love, sit         |
| `chalk`  | Studio     | Clever        | Chalk sketch     | type, inspect, nod     |
| `stamp`  | Studio     | Formal        | Seal press       | proud, nod, wave       |
| `washi`  | Studio     | Crafty        | Ribbon pull      | type, inspect, wave    |
| `easel`  | Studio     | Artistic      | Master stroke    | inspect, proud, nod    |
| `swatch` | Studio     | Vibrant       | Palette fan      | dance, inspect, wink   |
| `nib`    | Studio     | Refined       | Gold flourish    | type, nod, proud       |
| `kiln`   | Studio     | Toasty        | Glaze fire       | nap, proud, nod        |
| `loom`   | Studio     | Patient       | Shuttle weave    | type, nod, stretch     |
| `press`  | Studio     | Methodical    | Proof print      | nod, type, proud       |
| `spray`  | Studio     | Rebellious    | Tag mist         | shake, dance, hop      |
| `sketch` | Studio     | Dreamy        | Page flip        | type, inspect, look    |
| `carve`  | Studio     | Steady        | Chip curl        | inspect, proud, nod    |
| `loco`   | Transit    | Steady        | Chug puff        | walk, proud, nod       |
| `tram`   | Transit    | Cheerful      | Bell ding        | walk, wave, nod        |
| `vespa`  | Transit    | Breezy        | Scooter zip      | walk, dance, wink      |
| `blimp`  | Transit    | Lofty         | Sky cruise       | nap, look, stretch     |
| `ferry`  | Transit    | Dependable    | Horn blast       | wave, nod, proud       |
| `taxi`   | Transit    | Hustling      | Meter start      | walk, hop, look        |
| `metro`  | Transit    | Punctual      | Express zoom     | walk, proud, type      |
| `prop`   | Transit    | Adventurous   | Propeller spin   | hop, stretch, proud    |
| `wagon`  | Transit    | Easygoing     | Road trip        | nap, coffee, stretch   |
| `bike`   | Transit    | Breezy        | Pedal chime      | walk, hop, wave        |
| `heli`   | Transit    | Nimble        | Rotor lift       | hop, look, catch       |
| `cable`  | Transit    | Scenic        | Summit glide     | look, stretch, nod     |
| `tuktuk` | Transit    | Zippy         | Street weave     | walk, dance, hop       |
| `canoe`  | Transit    | Steady        | Paddle dip       | walk, look, nod        |
| `sled`   | Transit    | Spirited      | Slope rush       | hop, walk, stretch     |
| `drift`  | Transit    | Lofty         | Burner rise      | nap, stretch, look     |
| `signal` | Transit    | Vigilant      | Track clear      | nod, inspect, proud    |
| `trunk`  | Transit    | Worldly       | Sticker pop      | walk, inspect, proud   |
| `pass`   | Transit    | Official      | Border stamp     | inspect, nod, type     |
| `jeep`   | Transit    | Rugged        | Trail bounce     | walk, hop, proud       |

For local side-by-side comparison across light and dark themes, run `npm run dev --prefix playground` and open `/character-lab` (a dev-only route inside the main app, excluded from production builds). Auto uses the real footer engine for visits, taps, pets, dragging, and trust; Signature loops each 40-frame move; Neutral and Happy show static poses.

## Adding a character

Follow the [local setup](../playground/README.md#local-development) with Node 24. The playground imports Core (`src/element.js`) eagerly alongside a static metadata catalog (`playground/src/lib/catalog.ts`) and lazy-loads themed packs from `src/collections/packs/*.js`. Reload after changing a custom element. Generated build outputs (`nomibot.js`, `bots.js`, `bots.d.ts`, and `packs/`) are gitignored and rebuilt by `node scripts/build.mjs` (`npm run build`) before tests and packaging.

### 1. Design the profile

- **Themed collection companion (recommended):** Add an entry to the appropriate module under `src/collections/` (and export it via [src/collections/index.js](../src/collections/index.js)) using the unified `{ profile, head, animate }` schema.
- **Core companion:** Append a profile in [profiles.js](../src/profiles.js) alongside head art in [heads.js](../src/heads.js) and signature animation in [signatures.js](../src/signatures.js).

Pick a unique single-word ASCII name. Its lowercase spelling is the public ID and trust key. Renaming it will break existing selections and saved moods.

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

For a themed bot under `src/collections/*.js`, follow `Ember` (`src/collections/fantasy-wave1.js`) or `Acorn` (`src/collections/nature.js`). Define `head: { neutral, shell: "round" | "square", moving?, gear }` and `animate({ f, pulse, beat, put, part })`. The fourth element in each gear tuple mirrors pixels across the center. Use `shell: "round"` for a rounded visor (`roundShell`) or `shell: "square"` for the CRT shell (`layeredShell`). Animate the moving layer with `part(dx, dy)` and extra pixels with `put(x, y, pattern, mirror)`. Keep all drawn pixels inside `0 <= x <= 31`, `0 <= y <= 35`, and `headY - lift(f) >= 0` across all frames `f = 0..39`, with static gear above the resting gloves (`y <= 25`).

For a Core bot, add a case and signature glyph in `marks` in [heads.js](../src/heads.js), keyed by the exact display name. Use `put(x, y, pattern, outline)` for layers. The head palette uses `a`, `d` and `e` for the three profile colors. Keep the drawing inside the 32 × 36 logical canvas with feet at (16, 33). Check glove clearance, the silhouette against both themes and the visor alignment under shared expressions.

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

- Append the ID to `NomiBotThemedCharacter` (or `NomiBotCoreCharacter`) in [index.d.ts](../index.d.ts) in registry order. `scripts/build.mjs` automatically updates `bots.js`, `bots.d.ts`, and `packs/*.js`.
- The playground loads Core eagerly via [src/element.js](../src/element.js) and lazy-loads themed packs via [bot.ts](../playground/src/lib/bot.ts), reads static metadata from [catalog.ts](../playground/src/lib/catalog.ts), assigns UI theme categories (`Core`, `Arcade`, `Cafe`, `Cyber`, `Everyday`, `Fantasy`, `Nature`, `Ocean`, `Space`, `Studio`, `Transit`) in [collections.ts](../playground/src/lib/collections.ts), and reads Character Lab descriptions from [descriptions.ts](../playground/src/features/character-lab/descriptions.ts).
- Update the roster table above, README previews, integration guide, and changelog (keep user-facing copy evergreen without hardcoded character counts). Keep art in docs or playground.

### 5. Verify

Update the [playground tests](../playground/tests/site.test.mjs) and the roster and signature expectations in [footer.test.mjs](../tests/footer.test.mjs). Run `npx playwright install chromium` once, then `npm test`. Check character switching, wide and wrapped credits, taps, petting, throws, keyboard focus, pauses and reduced motion on a narrow screen.

Run `npm run format`, `npm run lint` and `npm run check:pack`. The package budget guard in `tests/package.mjs` verifies the exact 19 published files and enforces tight Core, per-pack, and tarball compressed size ceilings so accidental bloat is caught immediately. Review growth before changing those guards. See [publishing](npm.md#publishing-and-maintaining-the-mirror).
