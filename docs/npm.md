# Using NomiBot

[Quick start and previews](../README.md) · [npm package](https://www.npmjs.com/package/nomibot)

[Customize a footer and copy the code](https://try-nomibot.vercel.app/). Install with `npm install nomibot`. Choose one integration per footer.

| Entry                | Use it for                                                      |
| -------------------- | --------------------------------------------------------------- |
| `nomibot`            | React 18+ and Next.js. Default and named `NomiBot` exports      |
| `nomibot/element`    | Register both custom elements in a browser bundle without React |
| `nomibot/nomibot.js` | Standalone script for static sites                              |

For Fantasy, Everyday and Space, install `npm install nomibot@0.4.0 nomibot-packs@0.1.0`. The [pack guide](../packs/README.md) covers selective imports and plain HTML via jsDelivr.

## React props

React 18+ is an optional peer. The client entry supports Next.js and exports `NomiBotProps` and `NomiBotCharacter` for TypeScript. Server rendering emits the host and visible credit. The browser adds the canvas and controls.

| Prop                              | Default              | Purpose                                                             |
| --------------------------------- | -------------------- | ------------------------------------------------------------------- |
| `character`                       | `"twig"`             | Select a [core or registered pack character](characters.md)         |
| `credit`                          | Created by **Nomer** | String, number or React node. Empty text, null and booleans hide it |
| `className` / `style`             | —                    | Classes and React CSS properties on the host                        |
| `creditClassName` / `creditStyle` | —                    | Classes and React CSS properties on the credit                      |
| `showCredit`                      | `true`               | Set false to hide the credit and skip visits                        |
| `paused`                          | `false`              | Force playback off and hide the local play control                  |
| `seasonal`                        | `false`              | Local October pumpkin or December holly                             |

Standard host attributes such as `id` and `aria-label` pass through. Supply content through `credit` instead of children. Releasing a forced pause preserves any pause the visitor chose. Reduced motion takes priority.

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

Plain text uses a native button. Rich content sits inside a span, so links keep normal focus, keyboard activation and navigation. Use inline markup with visible text. If a rich credit needs keyboard activation, give it an anchor or button. Global CSS can style these elements. Set the host color for pause control contrast, too.

The bot measures rendered letters, including nested text. Long labels wrap and visits use the top line. Keep short labels for the best results. Avoid clipping ancestors and fixed heights.

```tsx
<NomiBot showCredit={false} />
<NomiBot paused={isPanelOpen} seasonal />
```

## HTML and browser bundles

```js
import "nomibot/element";
```

```html
<footer>
	<nomi-footer></nomi-footer>
</footer>
```

On `nomi-footer`, use `credit` for literal text or one child with `slot="credit"` for markup. The slot takes precedence. Use `character="twig"` and the boolean attributes `seasonal`, `paused` and `hide-credit`. Omit a boolean attribute to turn it off. Ordinary classes and inline styles work on the host and slotted child.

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

The default HTML credit exposes `::part(credit)`. The robot and playback control expose `::part(bot)` and `::part(pause)`. To extend the character list, see [Adding a character](characters.md).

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

- **Twig is still.** Check reduced motion, the pause control and whether the footer is visible.
- **Credit interactions are missing.** Make sure the credit exists before connecting the bare bot, its ID matches, and Auto is active.
- **Jumps are clipped.** Check ancestors for overflow clipping. Keep the parent visible above the credit.
- **No component appears.** Verify the script loaded in the browser. Plain HTML needs a closing tag on both custom elements.

## Publishing and maintaining the mirror

Use **npm** for normal installs. The scoped GitHub Packages copy is optional and requires GitHub registry authentication. Both distributions contain the same runtime and types.

1. Run `npm ci`, `npm run lint`, `npm run format:check` and `npm test` with Chromium installed. Run `npm run check:pack` to verify the five published files and compressed size. Before publishing, update the changelog and package version, then publish the unscoped package to npm. Keep the repository URL in package.json.
2. Verify the core version on npm. For a pack release, install playground development dependencies with `npm ci --prefix playground`, run `npm pack ./packs --dry-run`, then publish from the packs directory. Verify both versions and their jsDelivr entry points before deploying the exporter. Publish a stable [GitHub Release](https://github.com/nmrisrl11/nomibot/releases) with the core tag such as `v0.4.0`.
3. Check [the mirror workflow](https://github.com/nmrisrl11/nomibot/actions/workflows/github-packages.yml). It fetches that npm archive, checks its name, version and repository, then publishes `@nmrisrl11/nomibot` using the workflow token. It never publishes to npm.
4. To retry or backfill an existing release, run the workflow from main with the release tag. Existing versions are skipped. Older releases use the GitHub registry’s `previous` tag so they cannot replace `latest`.

The workflow skips prereleases. Leave the project’s default npm registry unchanged.
