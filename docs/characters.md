# NomiBot characters

Twig is the default. Select a robot by its lowercase ID in React or HTML.

```tsx
<NomiBot character="echo" credit="Made by Alex" />
```

```html
<nomi-footer character="orbit"></nomi-footer>
```

In the [playground](https://try-nomibot.vercel.app/) and [interactive documentation portal](https://try-nomibot.vercel.app/docs), browse the full cast across **Core**, the 15 bundled themes (**AI Agents**, **Arcade**, **Cafe**, **Cloud**, **Cyber**, **DevTools**, **Everyday**, **Fantasy**, **Frameworks**, **Languages**, **Nature**, **Ocean**, **Space**, **Studio**, and **Transit**), and all 13 optional `@nomibot/*` expansion packages, then press the signature button in the Try live bar. Use Auto to see how their routines differ, or deep-link directly with `?character=<id>`.

![Core companion signature moves](assets/animations/signatures.gif)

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

![Sample themed preview: Fantasy, Everyday, and Space companion signature moves](assets/animations/collections.gif)

_Preview sample from Fantasy, Everyday, and Space — [browse all themed collections live in the playground](https://try-nomibot.vercel.app/#companions)._

All themed collections (**AI Agents**, **Arcade**, **Cafe**, **Cloud**, **Cyber**, **DevTools**, **Everyday**, **Fantasy**, **Frameworks**, **Languages**, **Nature**, **Ocean**, **Space**, **Studio**, and **Transit**) ship inside the single zero-dependency `nomibot` package as lightweight opt-in subpaths while Core 17 stays lean by default:

- **Collection subpath:** `import "nomibot/fantasy"` (or `ai`, `arcade`, `cafe`, `cloud`, `cyber`, `devtools`, `everyday`, `frameworks`, `languages`, `nature`, `ocean`, `space`, `studio`, `transit`, `all`), then pass the lowercase ID to `<NomiBot character="rune" />` or `<nomi-footer character="beacon"></nomi-footer>`.
- **Single tree-shaken companion:** `import { boba } from "nomibot/bots"` and pass `<NomiBot character={boba} />` (only that companion is bundled; note `void` is also exported as `voidBot`).
- **Plain HTML:** add `<script defer src="./packs/<collection>.js"></script>` alongside `./nomibot.js` in any order.

Every ID across Core and all themed collections is included in the `NomiBotCharacter` TypeScript union out of the box.

| ID        | Collection | Personality   | Signature        | Favorite actions       |
| --------- | ---------- | ------------- | ---------------- | ---------------------- |
| `muse`    | AI Agents  | Imaginative   | Idea loop        | look, type, love       |
| `lilt`    | AI Agents  | Thoughtful    | Amber insight    | nod, look, coffee      |
| `duo`     | AI Agents  | Versatile     | Twin fusion      | dance, stretch, look   |
| `codie`   | AI Agents  | Autonomous    | Task compile     | type, debug, inspect   |
| `wing`    | AI Agents  | Supportive    | Pair assist      | catch, wave, love      |
| `caret`   | AI Agents  | Attentive     | Snap line        | inspect, type, nod     |
| `gust`    | AI Agents  | Freewheeling  | Code surf        | walk, dance, hop       |
| `pincer`  | AI Agents  | Self-reliant  | Task grab        | catch, inspect, look   |
| `weft`    | AI Agents  | Affectionate  | Heart weave      | love, dance, shy       |
| `sage`    | AI Agents  | Composed      | Step cyclone     | look, nod, sit         |
| `seek`    | AI Agents  | Investigative | Deep dive        | inspect, look, wink    |
| `grin`    | AI Agents  | Witty         | Question flip    | wink, dance, look      |
| `peri`    | AI Agents  | Scholarly     | Citation web     | inspect, catch, look   |
| `finch`   | AI Agents  | Diligent      | Plan scan        | debug, inspect, nod    |
| `tabby`   | AI Agents  | Predictive    | Tail complete    | nap, type, wink        |
| `ampere`  | AI Agents  | Proactive     | Parallel charge  | type, hop, debug       |
| `julesy`  | AI Agents  | Patient       | Task delivery    | coffee, nod, wave      |
| `gander`  | AI Agents  | Enterprising  | Tool draw        | walk, inspect, look    |
| `cello`   | AI Agents  | Methodical    | Plan review      | nod, type, proud       |
| `wren`    | AI Agents  | Cooperative   | Line repair      | debug, wave, love      |
| `cab`     | Arcade     | Competitive   | Insert coin      | type, hop, debug       |
| `claw`    | Arcade     | Focused       | Claw drop        | catch, inspect, look   |
| `kart`    | Arcade     | Speedy        | Checkered boost  | walk, hop, proud       |
| `pawn`    | Arcade     | Strategic     | Crown promote    | nod, inspect, proud    |
| `pin`     | Arcade     | Bouncy        | Bumper flash     | hop, dance, catch      |
| `token`   | Arcade     | Lucky         | Coin spin        | hop, dance, proud      |
| `juke`    | Arcade     | Groovy        | Track select     | dance, love, wink      |
| `mecha`   | Arcade     | Heroic        | Beam visor       | proud, nod, inspect    |
| `cube`    | Arcade     | Clever        | Face twist       | debug, inspect, type   |
| `card`    | Arcade     | Charming      | Deck shuffle     | wink, dance, look      |
| `yoyo`    | Arcade     | Showy         | Walk dog         | dance, hop, catch      |
| `boom`    | Arcade     | Spunky        | Fuse fizz        | hop, shake, proud      |
| `joy`     | Arcade     | Competitive   | Combo input      | type, debug, hop       |
| `brick`   | Arcade     | Bouncy        | Block bump       | hop, proud, catch      |
| `paddle`  | Arcade     | Focused       | Ball rally       | catch, look, hop       |
| `medal`   | Arcade     | Proud         | High score       | proud, dance, wave     |
| `domino`  | Arcade     | Clever        | Tile cascade     | nod, inspect, dance    |
| `gacha`   | Arcade     | Curious       | Capsule pop      | hop, dance, inspect    |
| `dart`    | Arcade     | Sharp         | Bullseye hit     | inspect, look, proud   |
| `plush`   | Arcade     | Cuddly        | Plush hug        | love, nap, wave        |
| `boba`    | Cafe       | Bubbly        | Pearl sip        | coffee, dance, hop     |
| `mochi`   | Cafe       | Squishy       | Mochi squish     | nap, love, shy         |
| `ramen`   | Cafe       | Hearty        | Noodle lift      | coffee, love, proud    |
| `matcha`  | Cafe       | Zen           | Foam whisk       | coffee, nap, nod       |
| `bao`     | Cafe       | Warm          | Steamer puff     | nap, love, yawn        |
| `donut`   | Cafe       | Cheerful      | Sprinkle toss    | dance, hop, wave       |
| `honey`   | Cafe       | Mellow        | Honey drip       | love, nap, stretch     |
| `berry`   | Cafe       | Zesty         | Berry pop        | hop, wink, dance       |
| `waffle`  | Cafe       | Toasty        | Syrup pour       | stretch, nod, proud    |
| `scoop`   | Cafe       | Breezy        | Swirl chill      | dance, wink, hop       |
| `nori`    | Cafe       | Tidy          | Rice pat         | nod, hop, sit          |
| `pie`     | Cafe       | Cozy          | Oven warm        | nap, love, coffee      |
| `latte`   | Cafe       | Artisanal     | Bloom pour       | coffee, inspect, nod   |
| `scone`   | Cafe       | Refined       | Jam dollop       | coffee, love, wink     |
| `flan`    | Cafe       | Bouncy        | Custard wobble   | dance, hop, wink       |
| `cocoa`   | Cafe       | Toasty        | Mallow float     | coffee, nap, love      |
| `bagel`   | Cafe       | Toasty        | Toasty flip      | hop, walk, nod         |
| `muffin`  | Cafe       | Plump         | Crumb rise       | hop, stretch, love     |
| `taco`    | Cafe       | Zesty         | Salsa bounce     | dance, hop, wave       |
| `sushi`   | Cafe       | Zingy         | Wasabi zing      | hop, sneeze, proud     |
| `peak`    | Cloud      | Decisive      | Summit launch    | proud, catch, nod      |
| `mesh`    | Cloud      | Sociable      | Node link        | wave, type, dance      |
| `ray`     | Cloud      | Vigilant      | Solar shield     | inspect, look, proud   |
| `parcel`  | Cloud      | Helpful       | Air mail         | catch, type, wave      |
| `nimbus`  | Cloud      | Sunny         | Cloud gather     | look, wave, hop        |
| `cobalt`  | Cloud      | Resolute      | Sky bridge       | proud, nod, stretch    |
| `atlas`   | Cloud      | Powerful      | Triple balance   | proud, stretch, hop    |
| `station` | Cloud      | Punctual      | Departure        | walk, hop, wave        |
| `bloom`   | Cloud      | Welcoming     | App bloom        | love, wave, dance      |
| `float`   | Cloud      | Relaxed       | Bubble ride      | nap, look, stretch     |
| `aviator` | Cloud      | Fearless      | World flight     | walk, hop, dance       |
| `plum`    | Cloud      | Poised        | Balloon lift     | dance, look, nod       |
| `sprout`  | Cloud      | Generous      | Seed charge      | love, hop, wave        |
| `fuse`    | Cloud      | Excitable     | Device spark     | hop, type, dance       |
| `pod`     | Cloud      | Strategic     | Pod orbit        | inspect, debug, hop    |
| `den`     | Cloud      | Independent   | House lights     | type, coffee, nap      |
| `stack`   | Cloud      | Sturdy        | Plate tower      | proud, nod, inspect    |
| `quilt`   | Cloud      | Artistic      | Image fold       | type, dance, wink      |
| `lift`    | Cloud      | Spontaneous   | Wake pulse       | nap, hop, type         |
| `port`    | Cloud      | Responsible   | Bay guide        | inspect, catch, nod    |
| `floppy`  | Cyber      | Archival      | Shutter click    | type, nod, inspect     |
| `modem`   | Cyber      | Chatty        | Handshake sync   | type, debug, dance     |
| `pager`   | Cyber      | Prompt        | Alert buzz       | hop, wave, nod         |
| `crt`     | Cyber      | Nostalgic     | Degauss wave     | type, coffee, nap      |
| `chip`    | Cyber      | Logical       | Clock pulse      | debug, inspect, type   |
| `laser`   | Cyber      | Focused       | Beam sweep       | look, inspect, proud   |
| `drone`   | Cyber      | Agile         | Hover scan       | walk, look, catch      |
| `visor`   | Cyber      | Immersive     | Grid boot        | look, dance, inspect   |
| `coil`    | Cyber      | Electric      | Arc crackle      | proud, dance, hop      |
| `servo`   | Cyber      | Precise       | Grip calibrate   | inspect, catch, nod    |
| `reel`    | Cyber      | Methodical    | Tape seek        | debug, type, nod       |
| `vault`   | Cyber      | Guarded       | Code unlock      | nod, inspect, proud    |
| `node`    | Cyber      | Connected     | Packet burst     | type, debug, inspect   |
| `volt`    | Cyber      | Charged       | Peak surge       | hop, inspect, shake    |
| `holo`    | Cyber      | Dreamy        | Holo project     | look, dance, inspect   |
| `sentry`  | Cyber      | Vigilant      | Sector sweep     | look, inspect, nod     |
| `scan`    | Cyber      | Snappy        | Line beep        | inspect, nod, catch    |
| `plug`    | Cyber      | Reliable      | Power link       | nod, proud, stretch    |
| `cell`    | Cyber      | Energetic     | Full charge      | hop, dance, proud      |
| `term`    | Cyber      | Focused       | Prompt blink     | type, debug, coffee    |
| `fork`    | DevTools   | Exploratory   | Branch merge     | walk, hop, look        |
| `octet`   | DevTools   | Collaborative | Pull approval    | wave, love, look       |
| `pounce`  | DevTools   | Agile         | Pipeline leap    | hop, catch, proud      |
| `cargo`   | DevTools   | Hardworking   | Box balance      | catch, love, stretch   |
| `skipper` | DevTools   | Confident     | Wheel turn       | proud, look, wave      |
| `slate`   | DevTools   | Flexible      | Pane swap        | type, nod, inspect     |
| `modal`   | DevTools   | Quiet         | Mode switch      | type, wink, debug      |
| `jet`     | DevTools   | Brilliant     | Debug beam       | debug, proud, hop      |
| `courier` | DevTools   | Outgoing      | Request reply    | wave, walk, wink       |
| `lensy`   | DevTools   | Observant     | Pixel zoom       | look, inspect, type    |
| `crate`   | DevTools   | Busy          | Unpack           | catch, dance, wave     |
| `skein`   | DevTools   | Crafty        | Thread chain     | type, inspect, nod     |
| `bun`     | DevTools   | Cheerful      | Oven sprint      | hop, dance, type       |
| `latch`   | DevTools   | Frugal        | Store link       | nod, inspect, sit      |
| `whisk`   | DevTools   | Electric      | Turbine bolt     | dance, shake, hop      |
| `bundle`  | DevTools   | Thorough      | Module cube      | type, inspect, catch   |
| `gale`    | DevTools   | Relentless    | Task rings       | walk, shake, hop       |
| `tick`    | DevTools   | Conscientious | Lint stamp       | debug, inspect, type   |
| `trace`   | DevTools   | Watchful      | Fault trace      | look, debug, inspect   |
| `scope`   | DevTools   | Theatrical    | Scene test       | dance, wave, proud     |
| `crema`   | Everyday   | Hospitable    | Foam heart       | coffee, wave, love     |
| `dial`    | Everyday   | Nostalgic     | Tune in          | dance, look, nod       |
| `slot`    | Everyday   | Competitive   | Ready set go     | hop, type, dance       |
| `snap`    | Everyday   | Observant     | Instant print    | inspect, look, wink    |
| `spool`   | Everyday   | Sentimental   | Rewind           | dance, nap, yawn       |
| `toast`   | Everyday   | Sunny         | Double pop       | hop, stretch, wave     |
| `bell`    | Everyday   | Punctual      | Wake-up call     | hop, nod, wave         |
| `whirl`   | Everyday   | Carefree      | Turbo breeze     | dance, stretch, walk   |
| `lumi`    | Everyday   | Attentive     | Spotlight sweep  | look, inspect, nod     |
| `kettle`  | Everyday   | Comforting    | Steam whistle    | coffee, wave, love     |
| `gram`    | Everyday   | Soulful       | Vinyl spin       | dance, nap, wink       |
| `wash`    | Everyday   | Energetic     | Spin cycle       | hop, dance, type       |
| `keys`    | Everyday   | Literary      | Carriage return  | type, nod, inspect     |
| `post`    | Everyday   | Reliable      | Flag up          | walk, wave, nod        |
| `bento`   | Everyday   | Cozy          | Lid peek         | coffee, love, nap      |
| `cord`    | Everyday   | Chatty        | Line ring        | wave, look, nod        |
| `twist`   | Everyday   | Sweet         | Candy drop       | hop, dance, wink       |
| `tally`   | Everyday   | Precise       | Total sum        | type, inspect, nod     |
| `seam`    | Everyday   | Crafty        | Zigzag stitch    | type, inspect, proud   |
| `globe`   | Everyday   | Wistful       | Snow shake       | nap, look, stretch     |
| `crown`   | Fantasy    | Dignified     | Jewel salute     | proud, wave, nod       |
| `folio`   | Fantasy    | Patient       | Page turn        | type, inspect, nod     |
| `hex`     | Fantasy    | Theatrical    | Arc split        | dance, type, wave      |
| `prism`   | Fantasy    | Enigmatic     | Light split      | look, inspect, stretch |
| `rune`    | Fantasy    | Protective    | Rune seal        | proud, nod, inspect    |
| `veil`    | Fantasy    | Bashful       | Ghost signal     | look, shy, nap         |
| `ember`   | Fantasy    | Feisty        | Dragon breath    | hop, sneeze, proud     |
| `brew`    | Fantasy    | Experimental  | Potion overflow  | inspect, debug, hop    |
| `wick`    | Fantasy    | Gentle        | Flame dance      | nap, love, yawn        |
| `mimic`   | Fantasy    | Sneaky        | Treasure chomp   | look, wink, catch      |
| `briar`   | Fantasy    | Nurturing     | Wild bloom       | love, inspect, stretch |
| `quill`   | Fantasy    | Wise          | Spell scribble   | type, nod, inspect     |
| `spore`   | Fantasy    | Dreamy        | Spore puff       | nap, hop, sneeze       |
| `lute`    | Fantasy    | Melodic       | Chord drift      | dance, wave, wink      |
| `slime`   | Fantasy    | Squishy       | Jelly bounce     | hop, dance, catch      |
| `dice`    | Fantasy    | Lucky         | Nat twenty       | hop, proud, wink       |
| `anvil`   | Fantasy    | Sturdy        | Spark strike     | proud, nod, type       |
| `golem`   | Fantasy    | Steadfast     | Rune stomp       | nod, inspect, sit      |
| `sands`   | Fantasy    | Timeless      | Time flip        | inspect, look, nod     |
| `moth`    | Fantasy    | Luminous      | Wing shimmer     | dance, love, stretch   |
| `nucleus` | Frameworks | Inventive     | Atom spin        | look, type, dance      |
| `sprig`   | Frameworks | Optimistic    | Twin growth      | love, wave, hop        |
| `angle`   | Frameworks | Commanding    | Red rampart      | proud, inspect, nod    |
| `stitch`  | Frameworks | Nimble        | Loop stitch      | dance, wink, hop       |
| `page`    | Frameworks | Driven        | Page portal      | type, inspect, proud   |
| `dune`    | Frameworks | Calm          | Summit rise      | look, shy, nap         |
| `aster`   | Frameworks | Adventurous   | Rocket boots     | hop, walk, dance       |
| `forge`   | Frameworks | Industrious   | Step forge       | proud, nod, type       |
| `biscuit` | Frameworks | Sensible      | Cookie lock      | inspect, nod, look     |
| `track`   | Frameworks | Determined    | Rail ride        | walk, wave, nod        |
| `boot`    | Frameworks | Dependable    | Spring leaf      | stretch, proud, wave   |
| `blink`   | Frameworks | Direct        | Fast route       | walk, dance, wink      |
| `flask`   | Frameworks | Experimental  | Bubble test      | inspect, look, nod     |
| `quark`   | Frameworks | Intense       | Core collapse    | hop, shake, debug      |
| `plume`   | Frameworks | Resilient     | Rekindle         | dance, hop, proud      |
| `sail`    | Frameworks | Breezy        | Wind weave       | walk, dance, stretch   |
| `kite`    | Frameworks | Buoyant       | Kite lift        | hop, dance, catch      |
| `hopper`  | Frameworks | Acrobatic     | Screen hop       | hop, walk, stretch     |
| `nest`    | Frameworks | Nurturing     | Egg cradle       | love, catch, shy       |
| `turbo`   | Frameworks | Competitive   | Speed gate       | hop, walk, proud       |
| `jolt`    | Languages  | Impulsive     | Brace storm      | hop, dance, shake      |
| `tys`     | Languages  | Exacting      | Type guard       | inspect, nod, debug    |
| `pip`     | Languages  | Inquisitive   | Ribbon weave     | look, wave, hop        |
| `oxide`   | Languages  | Protective    | Gear spin        | proud, inspect, catch  |
| `rill`    | Languages  | Restless      | Goroutine race   | walk, hop, look        |
| `roast`   | Languages  | Steadfast     | Steam curl       | coffee, type, yawn     |
| `ripple`  | Languages  | Talkative     | Dollar waves     | wave, wink, type       |
| `garnet`  | Languages  | Elegant       | Facet polish     | love, shy, proud       |
| `plus`    | Languages  | Ambitious     | Operator clash   | proud, hop, stretch    |
| `swoop`   | Languages  | Daring        | Feather dive     | hop, walk, dance       |
| `knot`    | Languages  | Adaptable     | Ribbon fold      | dance, catch, wink     |
| `sharp`   | Languages  | Disciplined   | Hash lock        | nod, inspect, proud    |
| `bitty`   | Languages  | Pragmatic     | Byte stack       | type, nod, sit         |
| `moonie`  | Languages  | Dreamy        | Moon balance     | nap, look, yawn        |
| `plot`    | Languages  | Analytical    | Bar rise         | inspect, look, type    |
| `ziggy`   | Languages  | Fearless      | Zigzag dash      | walk, shake, hop       |
| `vial`    | Languages  | Resilient     | Drop reunion     | catch, love, stretch   |
| `chime`   | Languages  | Upbeat        | Target toss      | hop, catch, wave       |
| `schema`  | Languages  | Meticulous    | Row sort         | debug, inspect, nod    |
| `puck`    | Languages  | Resourceful   | Shell script     | type, wink, debug      |
| `acorn`   | Nature     | Plucky        | Nut bounce       | hop, catch, proud      |
| `cloud`   | Nature     | Dreamy        | Sun shower       | nap, look, stretch     |
| `petal`   | Nature     | Cheerful      | Petal sway       | dance, wave, love      |
| `pebble`  | Nature     | Balanced      | Cairn stack      | nod, nap, inspect      |
| `breeze`  | Nature     | Airy          | Seed drift       | walk, dance, stretch   |
| `frost`   | Nature     | Crisp         | Frost chime      | inspect, nod, look     |
| `dew`     | Nature     | Gentle        | Ripple drop      | shy, love, stretch     |
| `pine`    | Nature     | Sturdy        | Needle rustle    | proud, nod, walk       |
| `fern`    | Nature     | Cozy          | Fresh unfurl     | stretch, coffee, nap   |
| `hive`    | Nature     | Industrious   | Honey buzz       | dance, type, hop       |
| `sunny`   | Nature     | Warmhearted   | Morning beam     | stretch, proud, wave   |
| `brook`   | Nature     | Tranquil      | Lotus bloom      | nap, love, wink        |
| `maple`   | Nature     | Brisk         | Autumn drift     | walk, dance, stretch   |
| `clover`  | Nature     | Lucky         | Lucky spin       | hop, dance, wink       |
| `cactus`  | Nature     | Spunky        | Cactus bloom     | proud, stretch, hop    |
| `bamboo`  | Nature     | Centered      | Stalk sway       | nod, stretch, nap      |
| `willow`  | Nature     | Graceful      | Vine curtain     | nap, stretch, love     |
| `moss`    | Nature     | Quiet         | Dew mist         | inspect, nap, coffee   |
| `tulip`   | Nature     | Perky         | Bulb open        | hop, love, wave        |
| `amber`   | Nature     | Timeless      | Resin gleam      | look, inspect, proud   |
| `beacon`  | Ocean      | Watchful      | Harbor sweep     | look, proud, nod       |
| `buoy`    | Ocean      | Steadfast     | Swell clang      | hop, wave, nod         |
| `helm`    | Ocean      | Resolute      | Hard starboard   | proud, look, wave      |
| `naut`    | Ocean      | Intrepid      | Deep bubble      | inspect, walk, nod     |
| `sub`     | Ocean      | Adventurous   | Periscope up     | inspect, look, hop     |
| `jelly`   | Ocean      | Drifting      | Drift pulse      | nap, dance, stretch    |
| `pearl`   | Ocean      | Graceful      | Shell gleam      | shy, love, wink        |
| `anchor`  | Ocean      | Grounded      | Drop anchor      | proud, nod, stretch    |
| `coral`   | Ocean      | Lively        | Reef shimmer     | dance, love, hop       |
| `squid`   | Ocean      | Elusive       | Ink puff         | wink, look, shy        |
| `crab`    | Ocean      | Snappy        | Claw snap        | walk, dance, hop       |
| `bottle`  | Ocean      | Romantic      | Tide letter      | love, look, nap        |
| `whale`   | Ocean      | Gentle        | Spout mist       | love, nap, wave        |
| `shell`   | Ocean      | Timeless      | Spiral glow      | look, nap, inspect     |
| `otter`   | Ocean      | Playful       | Clam tap         | hop, catch, love       |
| `shark`   | Ocean      | Bold          | Fin patrol       | walk, proud, hop       |
| `manta`   | Ocean      | Fluid         | Wing glide       | stretch, dance, nap    |
| `puffer`  | Ocean      | Jumpy         | Puff up          | hop, shy, sneeze       |
| `kelp`    | Ocean      | Swaying       | Current sway     | dance, stretch, look   |
| `conch`   | Ocean      | Melodic       | Ocean echo       | wave, love, look       |
| `flare`   | Space      | Daring        | Twin ignition    | hop, walk, stretch     |
| `hatch`   | Space      | Cautious      | Tether catch     | look, catch, shy       |
| `lander`  | Space      | Levelheaded   | Touchdown        | walk, proud, nod       |
| `relay`   | Space      | Sociable      | Solar ping       | wave, dance, look      |
| `scout`   | Space      | Meticulous    | Letter scan      | walk, inspect, look    |
| `zenith`  | Space      | Contemplative | Star focus       | look, nap, inspect     |
| `cosmo`   | Space      | Inquisitive   | Tractor beam     | inspect, catch, look   |
| `halo`    | Space      | Serene        | Ring tilt        | nap, look, stretch     |
| `comet`   | Space      | Impulsive     | Meteor streak    | walk, hop, sneeze      |
| `dock`    | Space      | Dependable    | Docking sequence | proud, catch, nod      |
| `nova`    | Space      | Radiant       | Supernova burst  | proud, dance, stretch  |
| `void`    | Space      | Mysterious    | Gravity well     | look, nap, debug       |
| `luna`    | Space      | Dreamy        | Tide chime       | nap, love, yawn        |
| `radar`   | Space      | Alert         | Dish sweep       | inspect, look, nod     |
| `gyro`    | Space      | Balanced      | Ring lock        | nod, inspect, proud    |
| `probe`   | Space      | Farsighted    | Golden pulse     | look, inspect, type    |
| `glide`   | Space      | Daring        | Heat reentry     | hop, walk, proud       |
| `quasar`  | Space      | Intense       | Polar jet        | dance, hop, debug      |
| `crater`  | Space      | Stoic         | Core scan        | nod, nap, catch        |
| `nebula`  | Space      | Whimsical     | Star nursery     | dance, love, nap       |
| `brush`   | Studio     | Expressive    | Color stroke     | dance, wave, proud     |
| `ink`     | Studio     | Poetic        | Ink swirl        | type, inspect, nod     |
| `clay`    | Studio     | Grounded      | Wheel spin       | sit, inspect, nod      |
| `crane`   | Studio     | Graceful      | Paper fold       | stretch, dance, wave   |
| `ruler`   | Studio     | Precise       | Line measure     | inspect, type, nod     |
| `film`    | Studio     | Dramatic      | Action clap      | proud, wink, wave      |
| `lens`    | Studio     | Studious      | Slide focus      | inspect, debug, look   |
| `yarn`    | Studio     | Cozy          | Knit loop        | nap, love, sit         |
| `chalk`   | Studio     | Clever        | Chalk sketch     | type, inspect, nod     |
| `stamp`   | Studio     | Formal        | Seal press       | proud, nod, wave       |
| `washi`   | Studio     | Crafty        | Ribbon pull      | type, inspect, wave    |
| `easel`   | Studio     | Artistic      | Master stroke    | inspect, proud, nod    |
| `swatch`  | Studio     | Vibrant       | Palette fan      | dance, inspect, wink   |
| `nib`     | Studio     | Refined       | Gold flourish    | type, nod, proud       |
| `kiln`    | Studio     | Toasty        | Glaze fire       | nap, proud, nod        |
| `loom`    | Studio     | Patient       | Shuttle weave    | type, nod, stretch     |
| `press`   | Studio     | Methodical    | Proof print      | nod, type, proud       |
| `spray`   | Studio     | Rebellious    | Tag mist         | shake, dance, hop      |
| `sketch`  | Studio     | Dreamy        | Page flip        | type, inspect, look    |
| `carve`   | Studio     | Steady        | Chip curl        | inspect, proud, nod    |
| `loco`    | Transit    | Steady        | Chug puff        | walk, proud, nod       |
| `tram`    | Transit    | Cheerful      | Bell ding        | walk, wave, nod        |
| `vespa`   | Transit    | Breezy        | Scooter zip      | walk, dance, wink      |
| `blimp`   | Transit    | Lofty         | Sky cruise       | nap, look, stretch     |
| `ferry`   | Transit    | Dependable    | Horn blast       | wave, nod, proud       |
| `taxi`    | Transit    | Hustling      | Meter start      | walk, hop, look        |
| `metro`   | Transit    | Punctual      | Express zoom     | walk, proud, type      |
| `prop`    | Transit    | Adventurous   | Propeller spin   | hop, stretch, proud    |
| `wagon`   | Transit    | Easygoing     | Road trip        | nap, coffee, stretch   |
| `bike`    | Transit    | Breezy        | Pedal chime      | walk, hop, wave        |
| `heli`    | Transit    | Nimble        | Rotor lift       | hop, look, catch       |
| `cable`   | Transit    | Scenic        | Summit glide     | look, stretch, nod     |
| `tuktuk`  | Transit    | Zippy         | Street weave     | walk, dance, hop       |
| `canoe`   | Transit    | Steady        | Paddle dip       | walk, look, nod        |
| `sled`    | Transit    | Spirited      | Slope rush       | hop, walk, stretch     |
| `drift`   | Transit    | Lofty         | Burner rise      | nap, stretch, look     |
| `signal`  | Transit    | Vigilant      | Track clear      | nod, inspect, proud    |
| `trunk`   | Transit    | Worldly       | Sticker pop      | walk, inspect, proud   |
| `pass`    | Transit    | Official      | Border stamp     | inspect, nod, type     |
| `jeep`    | Transit    | Rugged        | Trail bounce     | walk, hop, proud       |

For local side-by-side comparison across light and dark themes, run `npm run dev --prefix playground` and open `/character-lab` (a dev-only route inside the main app, excluded from production builds). Auto uses the real footer engine for visits, taps, pets, dragging, and trust; Signature loops each 40-frame move; Neutral and Happy show static poses.

### AI Agents

![AI Agents companions with their inspirations, resting poses and signature poses](assets/collections/ai.png)

- **Muse** (ChatGPT) — A golden light bulb emerges from a tangled thought.
- **Lilt** (Claude) — Amber rays fan out from the pages of a notebook.
- **Duo** (Gemini) — Blue and violet stars meet in a white flash.
- **Codie** (OpenAI Codex) — Code brackets close around a completed task.
- **Wing** (GitHub Copilot) — Two white wings unfold above the pilot goggles.
- **Caret** (Cursor) — A pointer sweeps across a line and snaps it straight.
- **Gust** (Windsurf) — A little board rides the crest of a scrolling wave.
- **Pincer** (OpenClaw) — Twin claws stack a checked card in the tray.
- **Weft** (Lovable) — A pink heart weaves itself into a browser frame.
- **Sage** (Mistral AI) — Four warm bands swirl into a stepped whirlwind.
- **Seek** (DeepSeek) — A lens dips beneath the water and a golden clue surfaces.
- **Grin** (Grok) — A crooked question mark flips up over a pink grin.
- **Peri** (Perplexity) — Reference cards link to a central citation.
- **Finch** (Amazon Q Developer) — A gold scan line finds a missing blueprint tile.
- **Tabby** (Tabnine) — A curled tail flicks the final dots into a solid line.
- **Ampere** (Amp) — A single bolt splits into three racing charges.
- **Julesy** (Google Jules) — An open envelope sends a wrapped parcel skyward.
- **Gander** (Goose) — A wrench and a hammer take turns popping out of a tool bag.
- **Cello** (Cline) — Three green ticks appear in order on a violet checklist.
- **Wren** (Aider) — A silver wrench repairs a missing segment of code.

### Cloud

![Cloud companions with their inspirations, resting poses and signature poses](assets/collections/cloud.png)

- **Peak** (Vercel) — A deployment spark shoots up from a white summit.
- **Mesh** (Netlify) — Teal nodes connect in a diamond around a bright hub.
- **Ray** (Cloudflare) — A sunrise barrier turns incoming sparks away.
- **Parcel** (Render) — A ribboned package rises on twin white trails.
- **Nimbus** (Google Cloud) — Colored raindrops rise into a cotton cloud.
- **Cobalt** (Microsoft Azure) — Ice-blue spans meet between two crystal towers.
- **Atlas** (Amazon Web Services) — Three server blocks wobble on a rising balance beam.
- **Station** (Railway) — A green signal sends a little train across the platform.
- **Bloom** (Heroku) — A violet container opens into a white application window.
- **Float** (DigitalOcean) — A blue drop bobs between expanding bubbles.
- **Aviator** (Fly.io) — A small plane circles a violet globe.
- **Plum** (UpCloud) — A plum balloon hoists a tiny server through wisps of air.
- **Sprout** (Supabase) — A green bolt wakes a seed and two database leaves unfold.
- **Fuse** (Firebase) — Three devices pulse in sequence over a golden flame.
- **Pod** (Kubernetes) — Three miniature pods rotate around a blue helm.
- **Den** (Coolify) — Two windows light up beneath a violet roof.
- **Stack** (OpenStack) — Three red plates separate into a floating server tower.
- **Quilt** (Cloudinary) — A landscape folds inward into a sparkling square.
- **Lift** (AWS Lambda) — An orange function wakes, fires a pulse and settles down.
- **Port** (Portainer) — Twin amber beacons guide a container into a docking bay.

### DevTools

![DevTools companions with their inspirations, resting poses and signature poses](assets/collections/devtools.png)

- **Fork** (Git) — Two commits travel down separate branches and merge.
- **Octet** (GitHub) — Mechanical arms unfold to approve a contribution.
- **Pounce** (GitLab) — Pointed ears leap over three pipeline stages.
- **Cargo** (Docker) — An extra crate slides underneath a wobbling stack.
- **Skipper** (Helm) — Four white grips turn around a ship wheel.
- **Slate** (VS Code) — A divider slides between two live editor panes.
- **Modal** (Neovim) — A block cursor changes color as editing modes switch.
- **Jet** (JetBrains) — A rainbow beam runs across a dark diagnostic panel.
- **Courier** (Postman) — An orange envelope and a mint response cross paths.
- **Lensy** (Chrome DevTools) — A magnifier pulls a yellow pixel out of the grid.
- **Crate** (npm) — Three tiny red packages spring out of a crate.
- **Skein** (Yarn) — A ball of yarn unwinds into four connected links.
- **Bun** (Bun) — A warm bun bursts out of the oven with three speed lines.
- **Latch** (pnpm) — Two dependency paths converge on one golden store.
- **Whisk** (Vite) — A yellow bolt jumps out of a violet turbine.
- **Bundle** (Webpack) — Two loose modules snap into a blue cube.
- **Gale** (Turborepo) — Red and blue task lights race on separate rings.
- **Tick** (ESLint) — A violet stamp lands and leaves a green tick.
- **Trace** (Sentry) — A falling error spark retraces its path to the source.
- **Scope** (Playwright) — A tiny browser opens above two theater masks and checks three actions.

### Frameworks

![Frameworks companions with their inspirations, resting poses and signature poses](assets/collections/frameworks.png)

- **Nucleus** (React) — Three electrons race around the cyan nucleus.
- **Sprig** (Vue) — A matched pair of leaves opens from the V-shaped shoot.
- **Angle** (Angular) — Scarlet panels slide out to shield both sides of the visor.
- **Stitch** (Svelte) — A silver needle sews a dotted seam through orange loops.
- **Page** (Next.js) — Pages flip as two arcs open a doorway.
- **Dune** (Nuxt) — Two green peaks climb above the ridge.
- **Aster** (Astro) — The shuttle lifts off as both boots ignite.
- **Forge** (Laravel) — A hammer strikes the red staircase and throws sparks.
- **Biscuit** (Django) — Two emerald bars lock a cookie behind the gate.
- **Track** (Ruby on Rails) — A tiny locomotive crosses the red sleepers.
- **Boot** (Spring Boot) — A coiled spring launches a leaf-topped boot.
- **Blink** (Express.js) — A white request arrow clears three checkpoints.
- **Flask** (Flask) — Mint bubbles rise at different speeds from a glass flask.
- **Quark** (Quarkus) — Blue energy folds inward and the core flashes white.
- **Plume** (Phoenix) — A white-hot ember grows two wings of flame.
- **Sail** (Tailwind CSS) — Two wind currents flow past a triangular sail.
- **Kite** (Flutter) — A folded blue kite climbs to the right with a fluttering tail.
- **Hopper** (React Native) — A mint jumper leaps between two pocket screens.
- **Nest** (NestJS) — Red twigs tuck around a glowing egg.
- **Turbo** (FastAPI) — A fast arrow streaks through a mint lightning gate.

### Programming language inspirations

Each pair shows the resting pose on cream and the reduced-motion signature on indigo.

![The 20 Languages companions in resting and signature poses](assets/collections/languages.png)

- **Jolt** (JavaScript) — A bolt jumps the gap between two curly braces.
- **Tys** (TypeScript) — A blue type shield rises and earns a bright checkmark.
- **Pip** (Python) — Two curious ribbons weave over and under each other.
- **Oxide** (Rust) — Copper teeth turn around a fixed axle as the side guards spark.
- **Rill** (Go) — Two little runners race down separate lanes in opposite directions.
- **Roast** (Java) — Two wisps of steam drift up from a freshly brewed cup.
- **Ripple** (PHP) — A silver dollar sign sends purple waves through the air.
- **Garnet** (Ruby) — A glint travels across a cut ruby and flashes at its tip.
- **Plus** (C++) — Twin plus charges collide above the helmet in a flash of light.
- **Swoop** (Swift) — An orange plume sweeps up and leaves a fan of stray feathers.
- **Knot** (Kotlin) — Pink and violet bands fold diagonally into a tight knot.
- **Sharp** (C#) — Two pairs of violet blades slide together to lock into a hash.
- **Bitty** (C) — A row of eight memory cells fills one bit at a time.
- **Moonie** (Lua) — A sleepy crescent rocks from side to side beneath a twinkling star.
- **Plot** (R) — Four bars grow at different speeds on a little graph.
- **Ziggy** (Zig) — A golden spark races around the corners of a lightning bolt.
- **Vial** (Elixir) — A violet droplet splits into twins that reunite above the rim.
- **Chime** (Dart) — A folded paper dart flies into the center of a tiny target.
- **Schema** (SQL) — Scattered records settle into two tidy rows beneath a gold header.
- **Puck** (Bash) — A green prompt types a command and leaves a blinking block cursor.

## Adding a character

Follow the [local setup](../playground/README.md#local-development) with Node 24. The playground imports Core (`src/element.js`) eagerly alongside a build-time-derived static metadata catalog (`playground/src/lib/catalog.generated.ts`, generated by `playground/scripts/generate-catalog.mjs`) and lazy-loads all 15 bundled themes from `src/collections/packs/*.js` and 43 expansion collections from `expansions/<slug>/<group>.js`. Reload after changing a custom element. Generated build outputs (`nomibot.js`, `bots.js`, `bots.d.ts`, `packs/`, and `dist/expansions/`) are gitignored and rebuilt by `node scripts/build.mjs` (`npm run build`) and `node scripts/expansions.mjs` before tests and packaging.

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

For themed characters, keep the `animate({ … })` method and optional `lift` callback self-contained. The [pack generator](../scripts/aggregates.mjs) emits their JavaScript directly and shares identical lifts. A callback can use parameters, local variables and built-ins such as `Math`. References to other module-level helpers would lose their scope in the generated pack. The build discovers standalone collections from `src/collections/packs/*.js` and takes aggregate order from `src/collections/index.js`.

For Core characters, add a matching case in [signatures.js](../src/signatures.js). Use the existing `stamp` helper and frames 0–39. Return to the starting pose by the last frame. For a body offset, use the signature branch of [draw.js](../src/draw.js). Check frame 12 with reduced motion. Keep poses within the moving hit area.

[The bot](../src/bot.js) owns playback and input. Reuse its clock, [drag physics](../src/drag.js), [letter visits](../src/credits.js) and [footer](../src/footer.js). Avoid extra listeners, timers, image downloads and per-frame canvas allocation.

### 4. Connect the public API and previews

- Append the ID to `NomiBotThemedCharacter` (or `NomiBotCoreCharacter`) in [index.d.ts](../index.d.ts) in registry order. `scripts/build.mjs` automatically updates `bots.js`, `bots.d.ts`, and `packs/*.js`.
- The playground loads Core eagerly via [src/element.js](../src/element.js) and lazy-loads themed packs via [bot.ts](../playground/src/lib/bot.ts), reads static metadata from [catalog.ts](../playground/src/lib/catalog.ts), assigns UI theme categories in [collections.ts](../playground/src/lib/collections.ts), and reads Character Lab descriptions from [descriptions.ts](../playground/src/features/character-lab/descriptions.ts).
- Update the roster table above, README previews, integration guide, and changelog (keep user-facing copy evergreen without hardcoded character counts). Keep art in docs or playground.

### 5. Verify

Update the [playground tests](../playground/tests/site.test.mjs) and the roster and signature expectations in [footer.test.mjs](../tests/footer.test.mjs). Run `npx playwright install chromium` once, then `npm test`. Check character switching, wide and wrapped credits, taps, petting, throws, keyboard focus, pauses and reduced motion on a narrow screen.

### Checking catalog growth

Use six-digit hex for `accent`, `eyes` and `shade`. The named module stores these colors together in each companion's profile. A bundler can discard the other profiles, layers and animation functions. The all-characters script groups strings by field and reconstructs profiles once at registration. Individual packs use short rows. None of these formats adds work to a frame.

Run `npm run check:pack` before and after adding a collection. It checks the npm archive, the standalone scripts and the complete named module. It also bundles each named export independently with esbuild, checks that only one character remains and limits each minified definition to under 1 KiB gzip, excluding Core. The test compares every signature frame and lift with the source in all three formats.

Tree shaking reduces application downloads. The published archive still contains each themed character in three forms. Splitting the named entry into re-exports alone would leave that cost in the archive. To estimate the cost of another collection, compare the last two roster sizes with the same generator and compression settings. Include the standalone pack and declarations when measuring the archive.

The [package checks](../tests/package.mjs) verify the exact 25 files in the MIT-licensed base package (including `LICENSE`). Keep new opt-in expansion collections outside that archive. The base build never imports the expansion catalog.

### Building an expansion

Add a module like [Discovery](../expansions/discovery.js) at `expansions/<slug>.js`. Export a three-part `version` and a `collections` object mapping each collection slug to its nonempty array of 20 definitions. Put large source arrays in subdirectories. Several collections can share one package and one install.

```js
export const version = "1.0.0";
export const collections = { dinosaurs, science };
```

Run `node scripts/expansions.mjs <slug>` for one package or omit the slug for all. The builder validates the whole catalog before writing to `dist/expansions/<slug>/`. Packages default to private; only explicitly approved public packages export `publishable = true`. Keep the [two-bot fixture](../tests/fixtures/weather.js) in tests. To regenerate a package's roster doc, collection PNG sheets, and local animated gallery, run `node scripts/expansions.mjs <slug>` followed by `node scripts/preview-discovery.mjs <slug>` (for example, `discovery` or `legends`), then open `dist/<slug>.html` locally. All preview files stay outside the npm archive.

The catalog check reserves existing collection slugs and catches duplicate IDs, normalized trait text, signature titles, and matching compressed gear arrays. Compare proposed inspirations and designs with the [release ledger boundaries](release-batches.md#subject-boundaries) and existing sheets before drawing. Two different descriptions can refer to the same subject.

The expansion tests compare the main moving sprite, the uncolored outline above the visor at rest, and the pixel changes across all 40 signature frames against both bundled themed collections and earlier expansions. Review the complete sprite at rest, at frame 12, and during playback to verify recognizable props and motion.

Run `npm run check:pack` to test single imports, side-effect imports, React adapter bundling, source frame parity, and package contents. Each collection stays within 9,000 gzip bytes. A multi-collection package also enforces the 60,000-byte named, 58,000-byte aggregate gzip, and 215,000-byte archive limits. Single-collection packages reuse the same standalone file for the collection and `/all`.

Do not add expansion IDs to the base string union or `nomibot/all`. Pass the typed definition directly in React or load the expansion pack subpath. See [optional expansions](npm.md#optional-expansions) and [expansion publishing](expansion-publishing.md).

Run `npm run format` and `npm run lint`. See [publishing](npm.md#publishing-and-maintaining-the-mirror).
