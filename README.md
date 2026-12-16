# NomiBot

Meet **Twig**, a tiny pixel robot who lives beside **Created by Nomer**. He walks across the letters, curls up for a nap and remembers how you treat him.

![Twig waving, drinking coffee, sending a heart, debugging and dancing](https://raw.githubusercontent.com/nmrisrl11/nomibot/main/docs/twig.gif)

[On npm](https://www.npmjs.com/package/nomibot) · [Integration guide](https://github.com/nmrisrl11/nomibot/blob/main/docs/npm.md) · [Report an issue](https://github.com/nmrisrl11/nomibot/issues)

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

### Plain HTML

With a bundler, import `"nomibot/element"` once in your JavaScript and use `<nomi-footer></nomi-footer>`. For a static site, copy `node_modules/nomibot/nomibot.js` alongside your HTML.

```html
<script defer src="./nomibot.js"></script>
<nomi-footer></nomi-footer>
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

Clone the repository and open `index.html` to try individual animations and credit interactions in both themes. No build is required.

For the browser suite, use Node 22+ and run `npm ci`, `npx playwright install chromium`, then `npm test`. Set `NOMIBOT_BROWSER=chrome` to use an installed Chrome.

Created by [Nomer Icban Israel](https://github.com/nmrisrl11). All rights reserved.
