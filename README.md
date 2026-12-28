# NomiBot

[![npm version](https://img.shields.io/npm/v/nomibot?color=cb3837)](https://www.npmjs.com/package/nomibot)
[![Monthly downloads](https://img.shields.io/npm/dm/nomibot)](https://www.npmjs.com/package/nomibot)
[![License: MIT](https://img.shields.io/npm/l/nomibot?color=2ea043)](https://github.com/nmrisrl11/nomibot/blob/main/LICENSE)
[![CI](https://github.com/nmrisrl11/nomibot/actions/workflows/ci.yml/badge.svg)](https://github.com/nmrisrl11/nomibot/actions/workflows/ci.yml)

**Tiny pixel companions that live on your footer.** Zero runtime dependencies, zero network requests, React 18+ and plain HTML.

![Twig waving, drinking coffee, sending a heart, debugging and dancing](https://raw.githubusercontent.com/nmrisrl11/nomibot/main/docs/assets/animations/twig.gif)

**[Live Playground](https://try-nomibot.vercel.app/)** · **[Documentation](https://try-nomibot.vercel.app/docs)** · [npm](https://www.npmjs.com/package/nomibot) · [Releases](https://github.com/nmrisrl11/nomibot/releases) · [Issues](https://github.com/nmrisrl11/nomibot/issues)

---

## 30-second quick start

### React or Next.js

```sh
npm install nomibot
```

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

TypeScript declarations are included. For non-React bundlers, `import "nomibot/element"` and render `<nomi-footer></nomi-footer>`.

### Plain HTML / CDN

```html
<script defer src="https://cdn.jsdelivr.net/npm/nomibot@1.0.1/nomibot.js"></script>
<nomi-footer credit="Made by Alex"></nomi-footer>
```

---

## Companion model

NomiBot keeps your default bundle tiny while scaling cleanly across three tiers:

| Tier                    | Scope                                            | Install                 | How to load                                                      |
| ----------------------- | ------------------------------------------------ | ----------------------- | ---------------------------------------------------------------- |
| **Core**                | **17** built-in companions (`twig` → `flux`)     | `npm i nomibot`         | Included by default (`~20.2 KiB` gzip) — no extra import         |
| **Bundled Themes**      | **15** themes · **300** companions               | Included in `nomibot`   | `import "nomibot/cafe"` or `import { boba } from "nomibot/bots"` |
| **Optional Expansions** | **13** `@nomibot/*` pkgs · **43** sets · **860** | `npm i @nomibot/<slug>` | `import NomiBot, { rexel } from "@nomibot/discovery/react"`      |

```tsx
// Bundled theme (zero extra install)
import NomiBot from "nomibot";
import "nomibot/cafe";

export function CafeFooter() {
	return <NomiBot character="boba" />;
}
```

```tsx
// Single tree-shaken companion (~0.4–0.8 KiB gzip over Core)
import NomiBot from "nomibot";
import { boba } from "nomibot/bots";

export function SingleBotFooter() {
	return <NomiBot character={boba} />;
}
```

```tsx
"use client";

// Optional expansion package (client component in React Server Components)
import NomiBot, { rexel } from "@nomibot/discovery/react";

export function DiscoveryFooter() {
	return <NomiBot character={rexel} />;
}
```

In plain HTML, add any pack script in any load order (`<script defer src="https://cdn.jsdelivr.net/npm/nomibot@1.0.1/packs/cafe.js"></script>`). Use `import "nomibot/all"` to register all 15 bundled themes at once.

---

## Meet the cast

[Browse all 1,177 companions live in the playground](https://try-nomibot.vercel.app/#companions) or read the [full companion docs](https://try-nomibot.vercel.app/docs). Every character has its own silhouette, expressions, signature move, and local trust memory.

![Core companions performing their signature moves](https://raw.githubusercontent.com/nmrisrl11/nomibot/main/docs/assets/animations/signatures.gif)

<details>
<summary><strong>Core 17</strong> — built into <code>nomibot</code> with zero extra imports</summary>

| ID       | Personality  | Signature       | ID       | Personality | Signature     |
| -------- | ------------ | --------------- | -------- | ----------- | ------------- |
| `twig`   | Friendly     | Scarf flutter   | `kernel` | Steady      | Power surge   |
| `pixel`  | Affectionate | Heart burst     | `syntax` | Studious    | Code compile  |
| `byte`   | Quick-witted | Binary cascade  | `dash`   | Restless    | Turbo dash    |
| `sprite` | Playful      | Leaf flurry     | `orbit`  | Dreamy      | Star orbit    |
| `glitch` | Mischievous  | Signal scramble | `proxy`  | Cautious    | Lockdown      |
| `cache`  | Drowsy       | Sleep cycle     | `vector` | Curious     | Compass sweep |
| `patch`  | Caring       | Pixel repair    | `bug`    | Clumsy      | Error bounce  |
| `voxel`  | Methodical   | Cube spin       | `flux`   | Magnetic    | Magnet pull   |
| `echo`   | Musical      | Beat drop       |          |             |               |

</details>

### Bundled themes (15 themes · 300 companions)

All 15 themes ship inside `nomibot` with zero extra installs. Import a theme subpath, pick one tree-shaken export from `nomibot/bots`, or load `packs/<theme>.js` in plain HTML.

| Theme      | Subpath              | Sample IDs                                    |
| ---------- | -------------------- | --------------------------------------------- |
| AI Agents  | `nomibot/ai`         | `muse`, `lilt`, `duo`, `codie`, `caret`       |
| Arcade     | `nomibot/arcade`     | `cab`, `claw`, `kart`, `mecha`, `gacha`       |
| Cafe       | `nomibot/cafe`       | `boba`, `mochi`, `ramen`, `matcha`, `latte`   |
| Cloud      | `nomibot/cloud`      | `peak`, `mesh`, `ray`, `nimbus`, `sprout`     |
| Cyber      | `nomibot/cyber`      | `floppy`, `modem`, `crt`, `drone`, `holo`     |
| DevTools   | `nomibot/devtools`   | `fork`, `octet`, `cargo`, `slate`, `whisk`    |
| Everyday   | `nomibot/everyday`   | `crema`, `toast`, `kettle`, `gram`, `bento`   |
| Fantasy    | `nomibot/fantasy`    | `crown`, `rune`, `ember`, `brew`, `moth`      |
| Frameworks | `nomibot/frameworks` | `nucleus`, `sprig`, `stitch`, `page`, `aster` |
| Languages  | `nomibot/languages`  | `jolt`, `tys`, `pip`, `oxide`, `rill`         |
| Nature     | `nomibot/nature`     | `acorn`, `cloud`, `petal`, `pine`, `clover`   |
| Ocean      | `nomibot/ocean`      | `beacon`, `jelly`, `pearl`, `whale`, `otter`  |
| Space      | `nomibot/space`      | `flare`, `lander`, `cosmo`, `nova`, `luna`    |
| Studio     | `nomibot/studio`     | `brush`, `ink`, `clay`, `crane`, `easel`      |
| Transit    | `nomibot/transit`    | `loco`, `tram`, `vespa`, `blimp`, `metro`     |

![Sample themed preview: Fantasy, Everyday, and Space companions performing their signature moves](https://raw.githubusercontent.com/nmrisrl11/nomibot/main/docs/assets/animations/collections.gif)

_Sample preview from Fantasy, Everyday, and Space — [browse all 317 base companions](https://github.com/nmrisrl11/nomibot/blob/main/docs/characters.md) or [explore the live playground](https://try-nomibot.vercel.app/#companions)._

### Optional expansions (13 packages · 43 collections · 860 companions)

Every `@nomibot/*` expansion is zero-dependency, MIT-licensed, and compatible with `nomibot` `^0.6.0 || ^0.7.0 || ^1.0.0`.

<details>
<summary><strong>Browse all 13 <code>@nomibot/*</code> expansion packages</strong></summary>

| Package                                                                                            | Collections                                                | Companions |
| -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ---------: |
| [`@nomibot/discovery`](https://github.com/nmrisrl11/nomibot/blob/main/docs/discovery.md)           | `/dinosaurs`, `/science`, `/weather`, `/celestial`         |         80 |
| [`@nomibot/legends`](https://github.com/nmrisrl11/nomibot/blob/main/docs/legends.md)               | `/mythology`, `/haunted`                                   |         40 |
| [`@nomibot/skills`](https://github.com/nmrisrl11/nomibot/blob/main/docs/skills.md)                 | `/sports`, `/professions`                                  |         40 |
| [`@nomibot/infrastructure`](https://github.com/nmrisrl11/nomibot/blob/main/docs/infrastructure.md) | `/databases`, `/observability`                             |         40 |
| [`@nomibot/wildlife`](https://github.com/nmrisrl11/nomibot/blob/main/docs/wildlife.md)             | `/mammals`, `/birds`, `/insects`, `/reptiles`              |         80 |
| [`@nomibot/ancient`](https://github.com/nmrisrl11/nomibot/blob/main/docs/ancient.md)               | `/civilizations`, `/archaeology`, `/wonders`               |         60 |
| [`@nomibot/arts`](https://github.com/nmrisrl11/nomibot/blob/main/docs/arts.md)                     | `/instruments`, `/performance`, `/photography`             |         60 |
| [`@nomibot/culinary`](https://github.com/nmrisrl11/nomibot/blob/main/docs/culinary.md)             | `/cuisine`, `/desserts`, `/fruits`, `/vegetables`          |         80 |
| [`@nomibot/engineering`](https://github.com/nmrisrl11/nomibot/blob/main/docs/engineering.md)       | `/robotics`, `/machinery`, `/construction`, `/energy`      |         80 |
| [`@nomibot/digital`](https://github.com/nmrisrl11/nomibot/blob/main/docs/digital.md)               | `/systems`, `/browsers`, `/communication`, `/productivity` |         80 |
| [`@nomibot/earth`](https://github.com/nmrisrl11/nomibot/blob/main/docs/earth.md)                   | `/minerals`, `/formations`, `/volcanoes`, `/fossils`       |         80 |
| [`@nomibot/celebration`](https://github.com/nmrisrl11/nomibot/blob/main/docs/celebration.md)       | `/festivals`, `/holidays`, `/traditions`                   |         60 |
| [`@nomibot/adventure`](https://github.com/nmrisrl11/nomibot/blob/main/docs/adventure.md)           | `/camping`, `/exploration`, `/survival`, `/extreme`        |         80 |

</details>

---

## Customize & light/dark surfaces

```tsx
<NomiBot
	character="twig"
	credit="Built by Alex"
	className="rounded-xl bg-neutral-950 text-white"
	creditClassName="font-mono text-sm"
	creditStyle={{ color: "#ffe4ad" }}
/>
```

Pass a string or a React element with a link for `credit`. Set `showCredit={false}` for a solo companion, `seasonal` for an October pumpkin or December holly, or `showPause` if you want the opt-in floating pause toggle.

![A custom serif credit with a link and a dark monospace signature](https://raw.githubusercontent.com/nmrisrl11/nomibot/main/docs/assets/examples/custom.png)

![The default footer with Twig beside Created by Nomer on light and dark backgrounds](https://raw.githubusercontent.com/nmrisrl11/nomibot/main/docs/assets/examples/footer.png)

The footer inherits your text color and keeps a transparent background — no stylesheets, image downloads, or API keys required.

---

## Props & interactions reference

| React prop                        | HTML attribute   | Default              | Notes                                                          |
| --------------------------------- | ---------------- | -------------------- | -------------------------------------------------------------- |
| `character`                       | `character`      | `"twig"`             | Lowercase companion ID or a `NomiBotDefinition` object         |
| `credit`                          | `credit` / slot  | Created by **Nomer** | String or React node (`slot="credit"` in HTML for rich markup) |
| `showCredit`                      | `hide-credit`    | `true`               | Hide the credit label and skip letter visits                   |
| `className` / `style`             | `class`/`style`  | —                    | Applied directly to the `<nomi-footer>` host                   |
| `creditClassName` / `creditStyle` | `::part(credit)` | —                    | Styled independently from the host                             |
| `seasonal`                        | `seasonal`       | `false`              | Local calendar accessories (October pumpkin, December holly)   |
| `showPause`                       | `pause-control`  | `false`              | Opt-in floating top-right pause button (new in 1.0)            |
| `paused`                          | `paused`         | `false`              | Programmatically suspend animation playback                    |

| Gesture                                   | Reaction                                         |
| ----------------------------------------- | ------------------------------------------------ |
| Hover or tap the credit                   | A wave, a heart, or a shy peek                   |
| Rub the bot’s head or focus + press **P** | A smile and growing local trust                  |
| Drag and release                          | A soft landing, a tumble, or a seat on a letter  |
| Give them a quiet minute                  | A nap, sometimes leaning against the last letter |

**Accessibility & privacy:** `prefers-reduced-motion: reduce`, offscreen visibility, and hidden tabs pause animation automatically. **Enter** and **Space** activate the focused control. Trust memory is stored strictly per site in `localStorage` with zero accounts, analytics, or network requests.

---

## Documentation & local development

- **[Interactive Documentation](https://try-nomibot.vercel.app/docs)** — Getting started, API reference, collections, and recipes
- **[Integration Guide](https://github.com/nmrisrl11/nomibot/blob/main/docs/npm.md)** — React, Next.js, browser bundles, plain HTML, bare `<nomi-bot>`, and `@nomibot/*` expansions
- **[Character Roster & Authoring](https://github.com/nmrisrl11/nomibot/blob/main/docs/characters.md)** — Full base cast, sprite pipeline, and expansion authoring
- **[Changelog & Migration](https://github.com/nmrisrl11/nomibot/blob/main/CHANGELOG.md)** — Release history and upgrade guides

Run locally with Node 24:

```sh
npm ci && npm ci --prefix playground && npm run dev --prefix playground
```

Run `npm run check:pack` to verify the 25 published base package files (zero runtime dependencies) and Core, per-pack, and tarball size guards. See the [playground guide](https://github.com/nmrisrl11/nomibot/blob/main/playground/README.md) for site development and tests.

## Contributing

Found a bug, have a feature request, or want to suggest a companion? [Choose an issue form](https://github.com/nmrisrl11/nomibot/issues/new/choose). For help getting a footer working, start with [Support](https://github.com/nmrisrl11/nomibot/blob/main/SUPPORT.md).

Read the [contribution guide](https://github.com/nmrisrl11/nomibot/blob/main/CONTRIBUTING.md) and [code of conduct](https://github.com/nmrisrl11/nomibot/blob/main/CODE_OF_CONDUCT.md) before opening a pull request. Please [report security vulnerabilities privately](https://github.com/nmrisrl11/nomibot/blob/main/SECURITY.md).

## License

[MIT License](https://github.com/nmrisrl11/nomibot/blob/main/LICENSE) © [Nomer Israel](https://github.com/nmrisrl11).
