# NomiBot

[![npm version](https://img.shields.io/npm/v/nomibot?color=cb3837)](https://www.npmjs.com/package/nomibot)
[![Monthly downloads](https://img.shields.io/npm/dm/nomibot)](https://www.npmjs.com/package/nomibot)
[![CI](https://github.com/nmrisrl11/nomibot/actions/workflows/ci.yml/badge.svg)](https://github.com/nmrisrl11/nomibot/actions/workflows/ci.yml)

**NomiBot** adds a lightweight, zero-dependency pixel companion to your footer. Meet **Twig**, the default, alongside a full cast spanning **Core**, **Fantasy**, **Everyday**, **Space**, **Nature**, **Ocean**, **Cafe**, **Arcade**, **Studio**, **Transit**, and **Cyber** collections. They walk across the letters, curl up for a nap and remember how you treat them.

![Twig waving, drinking coffee, sending a heart, debugging and dancing](https://raw.githubusercontent.com/nmrisrl11/nomibot/main/docs/twig.gif)

**[Try the full cast in the live playground](https://try-nomibot.vercel.app/)** · [GitHub releases](https://github.com/nmrisrl11/nomibot/releases) · [On npm](https://www.npmjs.com/package/nomibot) · [Integration guide](https://github.com/nmrisrl11/nomibot/blob/main/docs/npm.md) · [Report an issue](https://github.com/nmrisrl11/nomibot/issues)

## Add Twig to your footer

```sh
npm install nomibot
```

### React or Next.js

```tsx
import NomiBot from "nomibot";

export default function Footer() {
	return (
		<footer>
			<NomiBot />
		</footer>
	);
}
```

React 18+ with TypeScript declarations included. Add `seasonal` to give Twig holly in December or a pumpkin in October.

## Meet the cast

[Play with Orbit](https://try-nomibot.vercel.app/?character=orbit), try a signature move or drag a companion onto your credit. Choose **Customize** to edit the credit, link and styles. Under **Use this footer**, select React or HTML and a light or dark theme, then choose **Copy code**. Focus a robot and press **P** to pet it.

Try `<NomiBot character="echo" />` or `<nomi-footer character="orbit"></nomi-footer>`. Each character has its own expressions, signature move and trust memory. [Compare personalities and favorite actions](https://github.com/nmrisrl11/nomibot/blob/main/docs/characters.md).

![Pixel, Byte, Sprite, Glitch, Cache, Patch, Voxel, Echo, Kernel, Syntax, Dash, Orbit, Proxy, Vector, Bug and Flux performing their signature moves](https://raw.githubusercontent.com/nmrisrl11/nomibot/main/docs/signatures.gif)

| ID       | Personality  | Signature       |
| -------- | ------------ | --------------- |
| `twig`   | Friendly     | Scarf flutter   |
| `pixel`  | Affectionate | Heart burst     |
| `byte`   | Quick-witted | Binary cascade  |
| `sprite` | Playful      | Leaf flurry     |
| `glitch` | Mischievous  | Signal scramble |
| `cache`  | Drowsy       | Sleep cycle     |
| `patch`  | Caring       | Pixel repair    |
| `voxel`  | Methodical   | Cube spin       |
| `echo`   | Musical      | Beat drop       |
| `kernel` | Steady       | Power surge     |
| `syntax` | Studious     | Code compile    |
| `dash`   | Restless     | Turbo dash      |
| `orbit`  | Dreamy       | Star orbit      |
| `proxy`  | Cautious     | Lockdown        |
| `vector` | Curious      | Compass sweep   |
| `bug`    | Clumsy       | Error bounce    |
| `flux`   | Magnetic     | Magnet pull     |

Use the ID exactly as shown. Every character shares the same controls. Only Twig wears the scarf.

### Themed collections

All ten themed collections ship inside the single `nomibot` package with zero extra installs. The **Core** cast (`twig` through `flux`) loads by default to keep the base bundle lean (~20.1 KiB gzip). Load any themed collection with one subpath import, or pick a single tree-shaken companion:

```tsx
// Load a themed collection (~5.3–6.9 KiB gzip)
import NomiBot from "nomibot";
import "nomibot/cafe";

export default function Footer() {
	return <NomiBot character="boba" />;
}
```

```tsx
// Or import a single tree-shaken companion (+0.4–0.8 KiB gzip)
import NomiBot from "nomibot";
import { boba } from "nomibot/bots";

export default function Footer() {
	return <NomiBot character={boba} />;
}
```

Use `import "nomibot/all"` to register every themed collection at once (`"nomibot/fantasy"`, `"nomibot/everyday"`, `"nomibot/space"`, `"nomibot/nature"`, `"nomibot/ocean"`, `"nomibot/cafe"`, `"nomibot/arcade"`, `"nomibot/studio"`, `"nomibot/transit"`, `"nomibot/cyber"`).

- **Fantasy (`nomibot/fantasy`):** `crown`, `folio`, `hex`, `prism`, `rune`, `veil`, `ember`, `brew`, `wick`, `mimic`, `briar`, `quill`, `spore`, `lute`, `slime`, `dice`, `anvil`, `golem`, `sands`, `moth`
- **Everyday (`nomibot/everyday`):** `crema`, `dial`, `slot`, `snap`, `spool`, `toast`, `bell`, `whirl`, `lumi`, `kettle`, `gram`, `wash`, `keys`, `post`, `bento`, `cord`, `twist`, `tally`, `seam`, `globe`
- **Space (`nomibot/space`):** `flare`, `hatch`, `lander`, `relay`, `scout`, `zenith`, `cosmo`, `halo`, `comet`, `dock`, `nova`, `void`, `luna`, `radar`, `gyro`, `probe`, `glide`, `quasar`, `crater`, `nebula`
- **Nature (`nomibot/nature`):** `acorn`, `cloud`, `petal`, `pebble`, `breeze`, `frost`, `dew`, `pine`, `fern`, `hive`, `sunny`, `brook`, `maple`, `clover`, `cactus`, `bamboo`, `willow`, `moss`, `tulip`, `amber`
- **Ocean (`nomibot/ocean`):** `beacon`, `buoy`, `helm`, `naut`, `sub`, `jelly`, `pearl`, `anchor`, `coral`, `squid`, `crab`, `bottle`, `whale`, `shell`, `otter`, `shark`, `manta`, `puffer`, `kelp`, `conch`
- **Cafe (`nomibot/cafe`):** `boba`, `mochi`, `ramen`, `matcha`, `bao`, `donut`, `honey`, `berry`, `waffle`, `scoop`, `nori`, `pie`, `latte`, `scone`, `flan`, `cocoa`, `bagel`, `muffin`, `taco`, `sushi`
- **Arcade (`nomibot/arcade`):** `cab`, `claw`, `kart`, `pawn`, `pin`, `token`, `juke`, `mecha`, `cube`, `card`, `yoyo`, `boom`, `joy`, `brick`, `paddle`, `medal`, `domino`, `gacha`, `dart`, `plush`
- **Studio (`nomibot/studio`):** `brush`, `ink`, `clay`, `crane`, `ruler`, `film`, `lens`, `yarn`, `chalk`, `stamp`, `washi`, `easel`, `swatch`, `nib`, `kiln`, `loom`, `press`, `spray`, `sketch`, `carve`
- **Transit (`nomibot/transit`):** `loco`, `tram`, `vespa`, `blimp`, `ferry`, `taxi`, `metro`, `prop`, `wagon`, `bike`, `heli`, `cable`, `tuktuk`, `canoe`, `sled`, `drift`, `signal`, `trunk`, `pass`, `jeep`
- **Cyber (`nomibot/cyber`):** `floppy`, `modem`, `pager`, `crt`, `chip`, `laser`, `drone`, `visor`, `coil`, `servo`, `reel`, `vault`, `node`, `volt`, `holo`, `sentry`, `scan`, `plug`, `cell`, `term`

![Sample themed preview: Fantasy, Everyday, and Space companions performing their signature moves](https://raw.githubusercontent.com/nmrisrl11/nomibot/main/docs/collections.gif)

_Preview sample from Fantasy, Everyday, and Space — [browse all ten themed collections live in the playground](https://try-nomibot.vercel.app/#companions)._

## Make it yours

```tsx
<NomiBot
	character="twig"
	credit="Built by Alex"
	className="rounded-xl bg-neutral-950 text-white"
	creditClassName="font-mono text-sm"
	creditStyle={{ color: "#ffe4ad" }}
/>
```

Use a string or a React element with a link. Set `showCredit={false}` for Twig alone, or `paused` to suspend playback. [See every prop and example](https://github.com/nmrisrl11/nomibot/blob/main/docs/npm.md).

![A custom serif credit with a link and a dark monospace signature](https://raw.githubusercontent.com/nmrisrl11/nomibot/main/docs/custom.png)

### Plain HTML

With a bundler, import `"nomibot/element"` (and any `"nomibot/<collection>"` pack) once in your JavaScript and use `<nomi-footer></nomi-footer>`. For a static site, copy `node_modules/nomibot/nomibot.js` (and any `packs/<collection>.js` file you use) alongside your HTML — pack scripts work in any load order.

```html
<script defer src="./nomibot.js"></script>
<nomi-footer credit="Made by Alex"></nomi-footer>

<!-- Optional themed collection pack (load in any order) -->
<script defer src="./packs/cafe.js"></script>
<nomi-footer character="boba" credit="Made by Alex"></nomi-footer>
```

## Light and dark

![The default footer with Twig beside Created by Nomer on light and dark backgrounds](https://raw.githubusercontent.com/nmrisrl11/nomibot/main/docs/footer.png)

The footer inherits your text color and leaves the background transparent. Twig draws himself on a tiny canvas. No stylesheets, sprite downloads or API keys are required.

## Say hello

| Try this                                     | Watch for                                        |
| -------------------------------------------- | ------------------------------------------------ |
| Hover or tap the credit                      | A wave, a heart or a shy peek                    |
| Rub Twig’s head or focus him and press **P** | A smile and growing trust                        |
| Drag and release                             | A soft landing, a tumble or a seat on the credit |
| Give him a quiet minute                      | A nap, sometimes leaning against the last letter |

**Enter** and **Space** activate the focused control. Use the pause button to freeze the scene. Twig respects reduced motion and stops animating when offscreen or in a hidden tab.

Trust stays in the visitor’s browser, per site. [Read about memory, custom credits and controls](https://github.com/nmrisrl11/nomibot/blob/main/docs/npm.md).

## Explore locally

Use Node 24 and run `npm ci`, `npm ci --prefix playground` and `npm run dev --prefix playground` from the repository root. The [playground guide](https://github.com/nmrisrl11/nomibot/blob/main/playground/README.md) covers local development, browser tests, OXC, Tailwind and Vercel deployment.

Run `npm run check:pack` to verify the published npm package files and Core, per-pack, and tarball size guards. Only the Core runtime, React wrapper, collection packs, tree-shakeable `bots.js`, TypeScript declarations, README, and manifest ship on npm (19 files, zero runtime dependencies).

[Adding future characters](https://github.com/nmrisrl11/nomibot/blob/main/docs/characters.md) · [Changelog and migration](https://github.com/nmrisrl11/nomibot/blob/main/CHANGELOG.md)

Created by [Nomer Israel](https://github.com/nmrisrl11). All rights reserved.
