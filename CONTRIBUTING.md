# Contributing to NomiBot

A small reproduction, a clearer example, or a keyboard fix is a good first contribution. Browse [good first issues](https://github.com/nmrisrl11/nomibot/labels/good%20first%20issue) or [search existing issues](https://github.com/nmrisrl11/nomibot/issues) before starting. For a new API, collection, or behavior change, describe the use case first so we can agree on scope.

Please follow the [code of conduct](CODE_OF_CONDUCT.md). Report suspected vulnerabilities [privately](SECURITY.md).

## Run the playground

Fork the repository, clone your fork, and create a branch from `main`. Use Node.js 24 and run these commands from the repository root. On Windows PowerShell, use `npm.cmd` and `npx.cmd` if script execution is restricted.

```sh
npm ci
npm ci --prefix playground
npx --no-install playwright install chromium
npm run dev --prefix playground
```

Open the URL printed by Vite. The studio lives at `/`, the documentation at `/docs`, and the local sprite inspector at `/character-lab`. No analytics keys are needed. Reload the browser after editing a custom element so the browser registers the new definition.

## Choose where to work

- **Library** — Edit `src/` for custom elements and behavior, or `index.js` and `index.d.ts` for the React wrapper. Keep the runtime dependency-free and offline. Preserve keyboard controls, reduced motion, and local trust storage.
- **Characters** — Start with the [character guide](docs/characters.md#adding-a-character) and [release ledger](docs/release-batches.md). Suggest an original silhouette, a short signature move, and a collection. Check both themes and the animation frames in Character Lab. Include only artwork you have permission to contribute under the [MIT license](LICENSE).
- **Expansions** — Follow the [expansion guide](expansions/README.md). Keep optional collections outside the base package. After changing roster data, run `npm run sync:catalog --prefix playground` and format the generated catalog with `npx --no-install oxfmt --write playground/src/lib/catalog.generated.ts`.
- **Playground and docs** — Use `playground/src/` for the site and `playground/content/docs/` for the public guides. Check the [playground guide](playground/README.md) for conventions. Test changes with a keyboard and at a narrow viewport.

Edit the source files. The build regenerates `nomibot.js`, `bots.js`, `bots.d.ts`, `packs/`, and `dist/`.

## Verify your change

Add a regression test for a bug fix when possible. Run the following from the root. The playground tests use the production build.

```sh
npm run lint
npm run format:check
npm run typecheck
npm run check:pack
npm run lint:tailwind --prefix playground
npm test
npm run build --prefix playground
npm test --prefix playground
```

## Open a pull request

Use a focused commit title such as `fix(footer): preserve focus after a drag`. Push your branch and open a pull request against `main`. Explain the user impact, link related issues, and list checks run or skipped. For visual changes include a small before-and-after example. Leave publishing, tags, and version changes to the maintainer.
