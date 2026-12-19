# Using NomiBot

[Quick start and previews](../README.md) · [Interactive Docs](https://try-nomibot.vercel.app/docs) · [npm package](https://www.npmjs.com/package/nomibot)

[Customize a footer and copy the code](https://try-nomibot.vercel.app/). Install with `npm install nomibot`. Choose one integration per footer.

| Entry                           | Use it for                                                                                                                                                            |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `nomibot`                       | React 18+ and Next.js. Default & named `NomiBot`, `registerBot`, and `registerBots`                                                                                   |
| `nomibot/element`               | Register `<nomi-bot>` and `<nomi-footer>` with Core 17 in a browser bundle                                                                                            |
| `nomibot/nomibot.js`            | Standalone Core 17 script for static sites (`~20.1 KiB` gzip)                                                                                                         |
| `nomibot/<collection>`          | Opt-in pack (`ai`, `arcade`, `cafe`, `cloud`, `cyber`, `devtools`, `everyday`, `fantasy`, `frameworks`, `languages`, `nature`, `ocean`, `space`, `studio`, `transit`) |
| `nomibot/all`                   | Register all themed companions at once                                                                                                                                |
| `nomibot/bots`                  | Pure side-effect-free ESM exporting individual themed bots                                                                                                            |
| `nomibot/packs/<collection>.js` | Plain HTML / CDN pack scripts (identical files to `nomibot/<collection>`)                                                                                             |

The playground pins both npm and jsDelivr exports to the same release. **Core** (`twig` through `flux`) loads by default inside `nomibot` so basic installs stay lean. All themed collections (**AI Agents**, **Arcade**, **Cafe**, **Cloud**, **Cyber**, **DevTools**, **Everyday**, **Fantasy**, **Frameworks**, **Languages**, **Nature**, **Ocean**, **Space**, **Studio**, and **Transit**) ship inside the same zero-dependency `nomibot` package as opt-in subpaths — no extra packages needed.

### Loading themed collections

Choose whichever pattern fits your bundle budget:

```tsx
// 1. Load one themed collection
import NomiBot from "nomibot";
import "nomibot/cafe";

export function CafeFooter() {
	return <NomiBot character="boba" />;
}
```

```tsx
// 2. Tree-shake a single themed companion
import NomiBot from "nomibot";
import { boba } from "nomibot/bots";

export function SingleBotFooter() {
	return <NomiBot character={boba} />;
}
```

> **Note on `void`:** Because `void` is a reserved JavaScript keyword, `nomibot/bots` exports it as `voidBot` (as well as `export { voidBot as void }`, e.g. `import { voidBot } from "nomibot/bots"`).

Collection packs are race-free in any load order: they register via a shared global queue (`globalThis[Symbol.for("nomibot.registry")]`) and automatically upgrade any `<nomi-bot>` or `<nomi-footer>` elements that mounted before the pack finished loading. You can also register custom or individual bot definitions programmatically with `registerBot(def)` / `registerBots(defs)` (from `"nomibot"`) or `customElements.get("nomi-bot").register(defs)`.

For the smallest browser bundle, use a named import from `nomibot/bots` with a tree-shaking bundler. For a picker that switches within a theme, load its collection once. Use `nomibot/all` when every theme needs to be available immediately.

### Developer Universe

Choose `nomibot/ai` for AI Agents, `nomibot/cloud` for Cloud, `nomibot/devtools` for DevTools, `nomibot/frameworks` for Frameworks or `nomibot/languages` for Languages. For example, `import "nomibot/frameworks"` registers Nucleus (`react` inspiration, `nucleus` ID). In plain HTML load `packs/frameworks.js` alongside `nomibot.js`.

#### Languages

Load the collection with `import "nomibot/languages"` or add `packs/languages.js` alongside `nomibot.js` in HTML. Select a lowercase ID such as `oxide` for Rust or `pip` for Python. For a single companion in a tree-shaking React build, use the definition directly.

```tsx
import NomiBot from "nomibot";
import { oxide } from "nomibot/bots";

export function Footer() {
	return <NomiBot character={oxide} />;
}
```

## Optional expansions

Keep using `nomibot`, `nomibot/bots`, bundled collection subpaths, and `nomibot/all` for the 317-companion base roster. Optional `@nomibot/*` expansion packages ship separately under the MIT License, share the host runtime, and add zero network requests or manual registration steps. All 13 expansion packages are published on npm at `1.0.0` and work with NomiBot `0.6.x`, `0.7.x`, and `1.0.x` (`^0.6.0 || ^0.7.0 || ^1.0.0`).

[Discovery](discovery.md) adds Dinosaurs, Science, Weather, and Celestial to the base library. For a new project, install both packages:

```sh
npm install nomibot@1.0.0 @nomibot/discovery@1.0.0
```

In a React client component, pass a named definition directly. If you already import the component from `nomibot`, import just `{ rexel }` from `@nomibot/discovery`. Both forms support tree shaking. In a React Server Components app, keep the definition import and JSX together in a client component (`"use client"`) because definitions contain functions.

```tsx
"use client";

import NomiBot, { rexel } from "@nomibot/discovery/react";

export function Footer() {
	return <NomiBot character={rexel} />;
}
```

For string IDs in a browser bundle, import `nomibot/element` and either `@nomibot/discovery/all` or a single collection subpath such as `@nomibot/discovery/dinosaurs`. The other collection subpaths are `/science`, `/weather`, and `/celestial`.

For plain HTML, copy `nomibot.js` from the base package and `packs/dinosaurs.js` from Discovery into your site. The scripts can load in either order. Use Discovery's `all.js` for all four collections.

```html
<script defer src="./nomibot.js"></script>
<script defer src="./dinosaurs.js"></script>
<nomi-footer character="rexel"></nomi-footer>
```

### More expansion collections

Install any expansion alongside NomiBot `0.6.x`, `0.7.x`, or `1.0.x` (for example, `npm install nomibot@1.0.0 @nomibot/legends@1.0.0`). Append a collection subpath to the package name to load only that collection, or use `/all` to register the entire expansion. Check the [changelog](../CHANGELOG.md) for release versions. For local builds, see the [expansion guide](../expansions/README.md).

| Package                                        | Collections                                                | Companions | Example React import                                            |
| ---------------------------------------------- | ---------------------------------------------------------- | ---------: | --------------------------------------------------------------- |
| [`@nomibot/discovery`](discovery.md)           | `/dinosaurs`, `/science`, `/weather`, `/celestial`         |         80 | `import NomiBot, { rexel } from "@nomibot/discovery/react"`     |
| [`@nomibot/legends`](legends.md)               | `/mythology`, `/haunted`                                   |         40 | `import NomiBot, { mino } from "@nomibot/legends/react"`        |
| [`@nomibot/skills`](skills.md)                 | `/sports`, `/professions`                                  |         40 | `import NomiBot, { smash } from "@nomibot/skills/react"`        |
| [`@nomibot/infrastructure`](infrastructure.md) | `/databases`, `/observability`                             |         40 | `import NomiBot, { tusk } from "@nomibot/infrastructure/react"` |
| [`@nomibot/wildlife`](wildlife.md)             | `/mammals`, `/birds`, `/insects`, `/reptiles`              |         80 | `import NomiBot, { rusko } from "@nomibot/wildlife/react"`      |
| [`@nomibot/ancient`](ancient.md)               | `/civilizations`, `/archaeology`, `/wonders`               |         60 | `import NomiBot, { reedy } from "@nomibot/ancient/react"`       |
| [`@nomibot/arts`](arts.md)                     | `/instruments`, `/performance`, `/photography`             |         60 | `import NomiBot, { fidda } from "@nomibot/arts/react"`          |
| [`@nomibot/culinary`](culinary.md)             | `/cuisine`, `/desserts`, `/fruits`, `/vegetables`          |         80 | `import NomiBot, { pho } from "@nomibot/culinary/react"`        |
| [`@nomibot/engineering`](engineering.md)       | `/robotics`, `/machinery`, `/construction`, `/energy`      |         80 | `import NomiBot, { grip } from "@nomibot/engineering/react"`    |
| [`@nomibot/digital`](digital.md)               | `/systems`, `/browsers`, `/communication`, `/productivity` |         80 | `import NomiBot, { tux } from "@nomibot/digital/react"`         |
| [`@nomibot/earth`](earth.md)                   | `/minerals`, `/formations`, `/volcanoes`, `/fossils`       |         80 | `import NomiBot, { quartz } from "@nomibot/earth/react"`        |
| [`@nomibot/celebration`](celebration.md)       | `/festivals`, `/holidays`, `/traditions`                   |         60 | `import NomiBot, { rio } from "@nomibot/celebration/react"`     |
| [`@nomibot/adventure`](adventure.md)           | `/camping`, `/exploration`, `/survival`, `/extreme`        |         80 | `import NomiBot, { tenty } from "@nomibot/adventure/react"`     |

## React props

React 18+ is an optional peer. The client entry supports Next.js and exports `NomiBot`, `registerBot`, `registerBots`, plus TypeScript types `NomiBotProps`, `NomiBotCoreCharacter` (17), `NomiBotThemedCharacter` (300), `NomiBotCharacter` (317), `NomiBotProfile`, `NomiBotHead`, `NomiBotSignatureContext`, and `NomiBotDefinition`. Server rendering emits the host and visible credit. The browser adds the canvas and controls.

| Prop                              | Default              | Purpose                                                                                  |
| --------------------------------- | -------------------- | ---------------------------------------------------------------------------------------- |
| `character`                       | `"twig"`             | Any [companion ID](characters.md) or a `NomiBotDefinition` from `nomibot/bots`           |
| `credit`                          | Created by **Nomer** | String, number or React node. Empty text, null and booleans hide it                      |
| `className` / `style`             | —                    | Classes and React CSS properties on the host                                             |
| `creditClassName` / `creditStyle` | —                    | Classes and React CSS properties on the credit                                           |
| `showCredit`                      | `true`               | Set false to hide the credit and skip visits                                             |
| `showPause`                       | `false`              | Show the opt-in floating pause button (`                                                 |     | `) in the top-right corner (new in 1.0) |
| `paused`                          | `false`              | Force playback off programmatically (hides the pause button even if `showPause` is true) |
| `seasonal`                        | `false`              | Local October pumpkin or December holly                                                  |

Standard host attributes such as `id` and `aria-label` pass through. Supply content through `credit` instead of children. The top-right pause button is opt-in (`showPause={true}`) so footers stay clutter-free by default; programmatic `paused`, `prefers-reduced-motion: reduce`, and offscreen/hidden-tab auto-pause always work out of the box. Releasing a forced pause preserves any pause the visitor chose when `showPause` is enabled. Reduced motion takes priority.

### Inline styles

```tsx
import { NomiBot, type NomiBotProps } from "nomibot";

const options: NomiBotProps = {
	character: "twig",
	credit: "Made by Alex",
	style: { backgroundColor: "#202034", borderRadius: 16, color: "#fff" },
	creditStyle: { color: "#ffe4ad", fontSize: 16, fontFamily: "monospace", fontStyle: "italic" },
};

export function Signature() {
	return <NomiBot {...options} />;
}
```

### Tailwind and links

```tsx
<NomiBot
	className="rounded-xl bg-neutral-950 text-white"
	creditClassName="text-sm font-medium"
	credit={
		<span>
			Made by{" "}
			<a className="underline" href="/about">
				Alex
			</a>
		</span>
	}
/>
```

Plain text uses a native button. Rich content sits inside a span, so links keep normal focus, keyboard activation and navigation. Use inline markup with visible text. If a rich credit needs keyboard activation, give it an anchor or button. Global CSS can style these elements. Set the host color for credit and optional pause control contrast, too.

The bot measures rendered letters, including nested text. Long labels wrap and visits use the top line. Keep short labels for the best results. Avoid clipping ancestors and fixed heights.

```tsx
<NomiBot showCredit={false} />
<NomiBot showPause />
<NomiBot paused={isPanelOpen} seasonal />
```

## HTML and browser bundles

```js
import "nomibot/element";
// Optional: load any themed collection pack
import "nomibot/cafe";
```

```html
<footer>
	<nomi-footer></nomi-footer>
</footer>
```

For static sites or CDNs without a bundler, load `nomibot.js` (Core 17) and add any `packs/<collection>.js` script in any order:

```html
<script defer src="https://cdn.jsdelivr.net/npm/nomibot/nomibot.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/nomibot/packs/cafe.js"></script>
<nomi-footer character="boba" credit="Designed by Sam"></nomi-footer>
```

On `nomi-footer`, use `credit` for literal text or one child with `slot="credit"` for markup. The slot takes precedence. Use `character="twig"` and the boolean attributes `seasonal`, `paused`, `pause-control`, and `hide-credit`. Omit a boolean attribute to turn it off. The floating top-right pause button (`||`) is hidden by default unless `pause-control` is set. Ordinary classes and inline styles work on the host and slotted child.

```html
<nomi-footer credit="Designed by Sam" class="signature"></nomi-footer>

<nomi-footer class="signature">
	<span slot="credit">Designed by <a href="/about">Sam</a></span>
</nomi-footer>
```

```css
.signature {
	background: #202034;
	color: white;
	border-radius: 1rem;
}
.signature::part(credit),
.signature [slot="credit"] {
	font:
		italic 16px Georgia,
		serif;
}
.signature a {
	color: inherit;
}
.signature::part(pause) {
	color: #ffe4ad;
}
```

The default HTML credit exposes `::part(credit)`. The robot exposes `::part(bot)`, and the opt-in pause button (when `pause-control` is set) exposes `::part(pause)`. To extend the character list, see [Adding a character](characters.md).

## Bring your own credit

Use the bare element when the page already has a credit. Put the credit first, in the same parent and DOM root. Leave space above the credit for jumps. The bare element’s credit attribute references an ID, unlike the footer’s literal text.

```html
<div class="signature-row">
	<button type="button" id="maker">Created by <strong>Nomer</strong></button>
	<nomi-bot id="twig" credit="maker"></nomi-bot>
</div>
<button type="button" id="playback">Pause Twig</button>
```

```css
.signature-row {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 8px;
	padding: 48px 18px 6px;
}
#maker {
	white-space: nowrap;
}
#twig {
	min-width: 0;
}
```

```js
const twig = document.querySelector("#twig");
const playback = document.querySelector("#playback");

playback.addEventListener("click", () => {
	const paused = twig.toggleAttribute("paused");
	playback.textContent = paused ? "Play Twig" : "Pause Twig";
});
```

### Bare element reference

| Member          | Behavior                                                                                      |
| --------------- | --------------------------------------------------------------------------------------------- |
| `character`     | Lowercase character ID. Defaults to `twig`                                                    |
| `credit`        | ID of the credit element. Omit for a solo bot                                                 |
| `mode`          | Defaults to `auto`. Try `signature`, `idle`, `walk`, `wave`, `coffee`, `debug` or `nap`       |
| `paused`        | Boolean attribute that stops playback and disables Twig’s button                              |
| `seasonal`      | Enables the local calendar accessories                                                        |
| `greet("tour")` | Starts a visit in Auto with a credit. Also accepts `credit`, `cross`, `sit`, `peek` or `lean` |
| `mood`          | Reads Curious, Friendly, Affectionate or Wary                                                 |
| `resetTrust()`  | Returns this character’s trust score to neutral                                               |

Call methods after `await customElements.whenDefined("nomi-bot")` and after mounting the bot. With the default footer, find it via `document.querySelector("nomi-footer").shadowRoot.querySelector("nomi-bot")` after both elements are ready.

## Privacy and behavior

Only a trust score and its timestamp are saved in local storage per character under `nomibot.<id>.trust.v1` and `nomibot.<id>.trust.v1.time`. Instances of the same character share a mood. Switching characters resets the current pose and restores the selected character’s trust. Listen on `document` for `nomibot-mood` to refresh a display. If storage is blocked, memory lasts for the page session.

Repeated throws lower trust. Negative scores recover one point every five minutes toward neutral. Petting speeds recovery. The local clock also influences idle actions. The `nomibot` library uses no account, analytics or network service.

## Troubleshooting

- **Twig is still.** Check reduced motion, the `paused` attribute (or the opt-in pause control if enabled), and whether the footer is visible.
- **Credit interactions are missing.** Make sure the credit exists before connecting the bare bot, its ID matches, and Auto is active.
- **Jumps are clipped.** Check ancestors for overflow clipping. Keep the parent visible above the credit.
- **No component appears.** Verify the script loaded in the browser. Plain HTML needs a closing tag on both custom elements.

## Publishing and maintaining the mirror

Use **npm** for normal installs. The scoped GitHub Packages copy is optional and requires GitHub registry authentication. Both distributions contain the same runtime and types.

1. Run `npm ci`, `npm run lint`, `npm run format:check` and `npm test` with Chromium installed. Run `npm run check:pack` to verify the 25 published files (`README.md`, `LICENSE`, `package.json`, `index.js`, `index.d.ts`, `nomibot.js`, `bots.js`, `bots.d.ts`, `packs/pack.d.ts`, and `packs/{ai,arcade,cafe,cloud,cyber,devtools,everyday,fantasy,frameworks,languages,nature,ocean,space,studio,transit,all}.js`) and the Core, per-pack, and tarball size guards. Before publishing, update the changelog and package version, then publish the unscoped MIT-licensed package to npm. Keep the repository URL in package.json.
2. Verify the published version on npm, then publish a stable [GitHub Release](https://github.com/nmrisrl11/nomibot/releases) with a `v*` tag such as `v1.0.0`.
3. Check [the mirror workflow](https://github.com/nmrisrl11/nomibot/actions/workflows/github-packages.yml). It fetches that npm archive, checks its name, version and repository, then publishes `@nmrisrl11/nomibot` using the workflow token. It never publishes to npm.
4. To retry or backfill an existing release, run the workflow from main with the release tag. Existing versions are skipped. Older releases use the GitHub registry’s `previous` tag so they cannot replace `latest`.

The workflow skips prereleases. Leave the project’s default npm registry unchanged.
