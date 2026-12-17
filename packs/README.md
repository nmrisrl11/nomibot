# NomiBot packs

Add 18 optional companions to [NomiBot](https://www.npmjs.com/package/nomibot). Each shares the core engine for gestures, credit visits, local trust and reduced motion. The 10-file `nomibot-packs` archive stays under 8 kB compressed; named imports keep bundles tiny (`+913 B` gz for one bot, `~2.1–2.2 kB` gz per collection, or `+4,946 B` gz for all 18 combined).

![Eighteen optional pack companions across Fantasy, Everyday, and Space performing their signature moves](https://raw.githubusercontent.com/nmrisrl11/nomibot/main/docs/packs.gif)

| Import path              | Named exports                              |
| ------------------------ | ------------------------------------------ |
| `nomibot-packs/fantasy`  | crown, folio, hex, prism, rune, veil       |
| `nomibot-packs/everyday` | crema, dial, slot, snap, spool, toast      |
| `nomibot-packs/space`    | flare, hatch, lander, relay, scout, zenith |

## React

```sh
npm install nomibot@0.4.0 nomibot-packs@0.1.0
```

Save this example as `Footer.tsx`. For JavaScript, omit the `declare module` block.

```tsx
"use client";

import NomiBot from "nomibot";
import { registerBots } from "nomibot-packs";
import { rune } from "nomibot-packs/fantasy";

declare module "nomibot" {
	interface NomiBotPacks {
		rune: true;
	}
}

registerBots(rune);

export default function Footer() {
	return <NomiBot character="rune" />;
}
```

Register selected bots before mounting the footer. Named imports allow tree shaking. For a whole collection, use `import * as space from "nomibot-packs/space"` and `registerBots(...Object.values(space))`.

## Plain HTML

Paste this into the body of your page. The template waits for registration before mounting the footer.

```html
<template id="nomibot-relay">
	<nomi-footer character="relay"></nomi-footer>
</template>
<script type="module">
	import "https://cdn.jsdelivr.net/npm/nomibot@0.4.0/nomibot.js";
	import { registerBots } from "https://cdn.jsdelivr.net/npm/nomibot-packs@0.1.0/dist/index.js";
	import { relay } from "https://cdn.jsdelivr.net/npm/nomibot-packs@0.1.0/dist/space.js";

	registerBots(relay);
	const template = document.getElementById("nomibot-relay");
	template.replaceWith(template.content);
</script>
```

[Try all 35 companions and copy a configured snippet](https://try-nomibot.vercel.app/).
