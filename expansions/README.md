# Optional expansion packages

Each top-level JavaScript file in this folder defines one MIT-licensed `@nomibot/*` package. The filename supplies its slug. Put collection data and shared helpers in subdirectories. The base build never imports this folder.

For user-facing installation and collection guides, see the [interactive documentation portal](https://try-nomibot.vercel.app/docs) and [docs/npm.md](../docs/npm.md#optional-expansions). For npm release rehearsal and trusted publishing, see [docs/expansion-publishing.md](../docs/expansion-publishing.md).

## Build and test

Export a three-part `version` and a `collections` object whose keys are collection slugs. Each value is an array of 20 companion definitions. See the [two-character test fixture](../tests/fixtures/weather.js) for the definition format. It stays outside the catalog.

From the repository root, run `node scripts/expansions.mjs` to build all packages or append a slug to build one. The [catalog validator](../scripts/expansion-catalog.mjs) checks the whole catalog first. With no packages present, the all-packages build has nothing to emit.

The builder writes private packages to `dist/expansions/<slug>/` (including `LICENSE`, `package.json` with `license: "MIT"` and `peerDependencies.nomibot: "^0.6.0 || ^0.7.0 || ^1.0.0"`, compiled collection scripts, and TypeScript declarations). Only an explicit `publishable = true` export enables publication. Building a package never publishes it.

- Import named definitions from `@nomibot/<slug>` for tree shaking.
- Import the default component and named definitions together from `@nomibot/<slug>/react`. Pass a definition to the component's `character` prop.
- Use `@nomibot/<slug>/all` or a collection subpath for automatic registration. In plain HTML, load the corresponding script alongside `nomibot.js` in either order.

## Compatibility checks

Run `npm run check:pack` to test archive contents, size budgets, named imports, collection scripts and rendered frames. The checks emit private single-collection and multi-collection examples under `dist/tests/`. Run `npm test` for browser checks including both script orders and repeated registration.

To try the fixture with a clean consumer, run `npm pack ./dist/tests/weather` after the package checks. Install the resulting archive alongside NomiBot `0.6.x`, `0.7.x`, or `1.0.x` and React. The example uses only the local test archive.

```tsx
import NomiBot, { drizzle } from "@nomibot/weather/react";

export function Footer() {
	return <NomiBot character={drizzle} />;
}
```
