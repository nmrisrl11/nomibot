# Using NomiBot

[Quick start and previews](../README.md) · [npm package](https://www.npmjs.com/package/nomibot)

Install with `npm install nomibot`. Choose one integration per footer.

| Entry                | Use it for                                                      |
| -------------------- | --------------------------------------------------------------- |
| `nomibot`            | React 18+ and Next.js. Default and named `NomiBot` exports      |
| `nomibot/element`    | Register both custom elements in a browser bundle without React |
| `nomibot/nomibot.js` | Standalone script for static sites                              |

## React

```tsx
import { NomiBot, type NomiBotProps } from "nomibot";

const options: NomiBotProps = { seasonal: true };

export function Signature() {
	return <NomiBot {...options} className="signature" />;
}
```

The React entry is a client component. Server rendering emits the host element. Twig and the credit appear when JavaScript loads. Host attributes such as `id`, `className` and `style` pass through. Children are unsupported.

The optional `seasonal` prop defaults to false. In HTML use `<nomi-footer seasonal></nomi-footer>`. Omit the attribute to disable accessories.

## HTML and browser bundles

```js
import "nomibot/element";
```

```html
<footer>
	<nomi-footer></nomi-footer>
</footer>
```

Both default integrations include a pause button and the interactive **Created by Nomer** credit. Change the surrounding footer’s background and text colors together. Internal styles stay inside the shadow DOM.

## Bring your own credit

Use the bare element when the page already has a credit. Put the credit first, in the same parent and DOM root. Keep the text on one line and leave space for jumps.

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
| `credit`        | ID of the target at connection time. Omit for a solo bot                                      |
| `mode`          | Defaults to `auto`. Try `idle`, `walk`, `wave`, `coffee`, `debug` or `nap`                    |
| `paused`        | Boolean attribute that stops playback and disables Twig’s button                              |
| `seasonal`      | Enables the local calendar accessories                                                        |
| `greet("tour")` | Starts a visit in Auto with a credit. Also accepts `credit`, `cross`, `sit`, `peek` or `lean` |
| `mood`          | Reads Curious, Friendly, Affectionate or Wary                                                 |
| `resetTrust()`  | Returns the shared trust score to neutral                                                     |

Call methods after `await customElements.whenDefined("nomi-bot")` and after mounting the bot. With the default footer, find it via `document.querySelector("nomi-footer").shadowRoot.querySelector("nomi-bot")` after both elements are ready.

## Privacy and behavior

Only a trust score and its timestamp are saved in local storage under `nomibot.twig.trust.v1` and `nomibot.twig.trust.v1.time`. Instances in the same page share a mood. Listen on `document` for `nomibot-mood` to refresh a display. If storage is blocked, memory lasts for the page session.

Repeated throws lower trust. Negative scores recover one point every five minutes toward neutral. Petting speeds recovery. The local clock also influences idle actions. No account, analytics or network service is involved.

## Troubleshooting

- **Twig is still.** Check reduced motion, the pause control and whether the footer is visible.
- **Credit interactions are missing.** Make sure the credit exists before connecting the bare bot, its ID matches, and Auto is active.
- **Jumps are clipped.** Check ancestors for overflow clipping. Keep the parent visible above the credit.
- **No component appears.** Verify the script loaded in the browser. Plain HTML needs a closing tag on both custom elements.
