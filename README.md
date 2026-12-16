# NomiBot

[![npm version](https://img.shields.io/npm/v/nomibot?color=cb3837)](https://www.npmjs.com/package/nomibot)
[![Monthly downloads](https://img.shields.io/npm/dm/nomibot)](https://www.npmjs.com/package/nomibot)
[![CI](https://github.com/nmrisrl11/nomibot/actions/workflows/ci.yml/badge.svg)](https://github.com/nmrisrl11/nomibot/actions/workflows/ci.yml)

**NomiBot** adds a pixel companion to your footer. Choose from **17 characters**. Meet **Twig**, the default. He walks across the letters, curls up for a nap and remembers how you treat him.

![Twig waving, drinking coffee, sending a heart, debugging and dancing](https://raw.githubusercontent.com/nmrisrl11/nomibot/main/docs/twig.gif)

**[Try all 17 characters in the live playground](https://nmrisrl11.github.io/nomibot/)** · [GitHub releases](https://github.com/nmrisrl11/nomibot/releases) · [On npm](https://www.npmjs.com/package/nomibot) · [Integration guide](https://github.com/nmrisrl11/nomibot/blob/main/docs/npm.md) · [Report an issue](https://github.com/nmrisrl11/nomibot/issues)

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

[Play with Orbit](https://nmrisrl11.github.io/nomibot/?character=orbit), try a signature move or drag a companion onto your credit. Choose **Customize** to edit the credit, link and styles. Under **Use this footer**, select React or HTML and a light or dark theme, then choose **Copy code**. Focus a robot and press **P** to pet it.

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

With a bundler, import `"nomibot/element"` once in your JavaScript and use `<nomi-footer></nomi-footer>`. For a static site, copy `node_modules/nomibot/nomibot.js` alongside your HTML.

```html
<script defer src="./nomibot.js"></script>
<nomi-footer credit="Made by Alex"></nomi-footer>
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

With Node 24, clone the repository, run `npm ci` and `npm run build`, then open `playground/index.html` to try custom credits, fonts, colors, animations and interactions in both themes. Open `playground/gallery.html` for the original visitor artwork alongside the playable designs.

For the browser suite, run `npx playwright install chromium`, then `npm test`. Set `NOMIBOT_BROWSER=chrome` to use an installed Chrome.

Edit the modules in `src/` and rebuild after changes. OXC powers `npm run lint` and `npm run format`. Install the recommended VS Code extension for format on save. CI runs quality and browser checks in parallel. After both pass on `main`, GitHub Pages deploys the playground and the built browser script.

Run `npm run check:pack` to verify the 25 kB compressed budget. The package ships one minified browser script, a React wrapper, types, README and manifest. No required runtime dependencies.

[Adding future characters](https://github.com/nmrisrl11/nomibot/blob/main/docs/characters.md) · [Changelog and migration](https://github.com/nmrisrl11/nomibot/blob/main/CHANGELOG.md)

Created by [Nomer Israel](https://github.com/nmrisrl11). All rights reserved.
