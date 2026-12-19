# Playground expansion integration

> **Status:** Completed for **NomiBot v1.0.0**. See the [collection release ledger](../../docs/release-batches.md), [CHANGELOG.md](../../CHANGELOG.md), and [playground handoff](handoff.md) for current architecture and release state. This note is preserved as the original integration design spec.

## Recover the 317-character baseline

Production and the committed playground show 217 companions. The original working tree adds 100 Developer Universe entries. Preserve its changes to `README.md`, this folder, `index.html`, `public/llms.txt`, `vite.config.ts`, Character Lab, the roster inspector and collection metadata, `src/lib/{bot,catalog,collections,export}.ts` and both browser test files. Preserve the related root changelog entry. Compare those files against consolidated main before porting them. Confirm the five additional themes work before scaling to 1,177.

## Catalog and loader

1. Inspect [catalog](../src/lib/catalog.ts), [collections](../src/lib/collections.ts), [types](../src/types/playground.ts) and [loader](../src/lib/bot.ts). Model Core, bundled themes and expansions separately. Keep site IDs independent from the published base union. Preserve `voidBot` for the base ID `void`. Track package slug, verified version, collection, ID and named export separately.
2. Use the released source catalog and manifests to generate or validate static display metadata at build time. Avoid a second hand-maintained list of 860 names. Check 17 Core + 300 themed + 860 expansion IDs across 13 packages and 43 expansion collections. Do not expose test fixtures. Maintain existing URL IDs.
3. Keep Core eager, defer artwork and deduplicate pending collection loads. The release sources under `expansions/<slug>/` contain definition arrays. Inspect the emitter and Vite optimizer before assuming they self-register like the published collection scripts. Register preview definitions through the shared runtime exactly once. Confirm the production build splits at collection boundaries. Handle a slow load, a failed load with retry and a selection change while loading.
4. Connect routing, search, package and collection filters, inspector, hero, studio, 404 counter and dev-only Character Lab. Keep tile animations bounded to visible content. Verify the Core path requests no expansion artwork at startup. Preserve offline Core behavior and pause hidden or reduced-motion animation.

## Exporter contract

The current [exporter](../src/lib/export.ts) imports the host version from the root manifest and builds base-package paths. Change the install bar, copied code, syntax highlighting and snippets together. Use independently verified host and expansion versions. Here are examples for the release snapshot.

| Selection             | React                                                                                   | HTML alongside the host script    |
| --------------------- | --------------------------------------------------------------------------------------- | --------------------------------- |
| Core                  | Default component from `nomibot` with a string ID                                       | No additional script              |
| One bundled character | Named definition from `nomibot/bots`                                                    | Base `packs/<collection>.js`      |
| Bundled theme         | Side-effect import `nomibot/<collection>` for IDs                                       | Same theme script                 |
| Expansion definition  | Named export from `@nomibot/<slug>` or component and definition from its `/react` entry | Expansion `packs/<collection>.js` |
| Entire expansion      | Import `@nomibot/<slug>/all` for string IDs                                             | Expansion `all.js`                |

For a new app using Funnel, install `npm install nomibot@1.0.0 @nomibot/discovery@1.0.0`. Existing compatible hosts need only Discovery. The host peer range is `^0.6.0 || ^0.7.0 || ^1.0.0`. Use a client component for function-bearing definitions.

```tsx
"use client";

import NomiBot, { funnel } from "@nomibot/discovery/react";

export function Footer() {
	return <NomiBot character={funnel} />;
}
```

For string IDs in a browser bundle, load `nomibot/element` and `@nomibot/discovery/weather`. For plain HTML, copy the base `nomibot.js` and Discovery’s `packs/weather.js` into the paths shown. Check both load orders and verify versioned CDN URLs against the package contents.

```html
<script defer src="./nomibot.js"></script>
<script defer src="./weather.js"></script>
<nomi-footer character="funnel"></nomi-footer>
```

Weather belongs to Discovery. Drizzle and Squall are test-only. Never export `@nomibot/weather`, `nomibot/weather` or a base Weather script. Keep `nomibot/all` limited to bundled themes.

## Acceptance checks

- Extend site and lab tests beyond existing 217 or 317 expectations. Check every package, filtering, empty results, aliases, valid and invalid `?character=` links, browser history, keyboard and mobile navigation, credits, copying and customization. Verify snippets in clean consumers and both script orders. Check tree shaking for a single named definition.
- Compare initial bytes, chunk requests, active canvases, memory and layout stability with the baseline. Check both themes, reduced motion, screen-reader names, focus and contrast. Keep Character Lab out of production. Follow the project UI quality and SEO checks.
- Preserve true 404s, MPA routing, section anchors, privacy controls, production-only analytics, canonical metadata and evergreen copy. Verify a preview before authorizing a main push. The existing Actions workflow can deploy production on a successful main push.
