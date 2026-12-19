# NomiBot v1.0.0 Release TODO

Temporary maintainer checklist for resuming and finishing the **NomiBot v1.0.0** release from the paused state on `main`. Delete this file once all post-release checks pass.

---

## Completed & Verified Locally on `main` (Unpushed)

`main` is cleanly ahead of `origin/main` (`af76fbb`) with all code, docs, and tests verified locally (`0` errors, `0` warnings; clean working tree; empty stash):

- **Base library (`nomibot@1.0.0`, MIT):** Relicensed under the MIT License (25 published files including `LICENSE`), opt-in `<nomi-footer>` pause control (`showPause` / `pause-control`, default `false`), box-local drag-scroll anchoring in `src/drag.js` + `src/bot.js`, and reconnect-safe listener/observer cleanup in `src/bot.js` + `src/footer.js`.
- **Optional expansions (13 `@nomibot/*@1.0.0`, MIT):** All 13 expansion packages (`43` collections, `860` companions) bumped to `1.0.0`, MIT-licensed with `LICENSE` included, and updated to `peerDependencies.nomibot: "^0.6.0 || ^0.7.0 || ^1.0.0"`.
- **Playground studio, Fumadocs 17 `/docs` portal & pre-release polish:** Full 1,177-companion studio, mobile navbar exposing direct `Docs` link + Radix `Popover` menu (`Studio`, `Guide`, `Docs`, `GitHub`) with `0px` scroll jitter, redesigned full-width **"Drop it into your footer"** exporter (horizontal-scroll-safe expansion install bar, clean code header without filename pill, 4-column highlights strip), zero `backdrop-filter: blur` across `/` and `/docs`, zero Chrome DevTools form-field issues across `/` and `/docs` (`SearchDialogInput` `id`/`name` + body portal `MutationObserver`), Fumadocs 17 MDX portal (`playground/docs.html`, 11 MDX pages, `playground/src/docs/`, `playground/scripts/docs-vite.ts`, Vercel Web Analytics, per-route canonical/description/robots metadata sync), deferred `search-dialog` over static `docs-search.json`, `PauseIconBadge`, zero-React `404.html` (`lib/bot-runtime.ts`) + trimmed `react-*.js` chunk (`68.14 kB` gz), `temp/` deleted, `llms.txt` + JSON-LD MIT license synced, and cross-surface documentation reconciled.
- **Verification gate (`npm.cmd run check:pack` & test suites):**
  - `npm.cmd run check:pack`: `nomibot.js` `53,579 B` raw / `20,720 B` gz, `nomibot-1.0.0.tgz` `211,862 B`, all 13 expansion archives verified.
  - `npm.cmd test`: **4/4** root Playwright tests passing (including drag + scroll anchoring and opt-in pause regression).
  - `npm.cmd test --prefix playground`: full playground suite passing across `analytics`, `catalog`, `site`, `docs`, and `character-lab`.
  - `lint`, `format:check`, `typecheck`, `lint:tailwind --prefix playground`, and `build --prefix playground` all green (`0` errors, `0` warnings).

---

## Remaining Release Steps (In Order)

### 1. Optional local spot-check

- [ ] Start the local dev server and eyeball `/` and `/docs` (desktop + mobile drawer, search dialog, live companion previews, dark/light themes):
  ```powershell
  npm.cmd run dev --prefix playground
  ```

### 2. Push `main` and verify CI + Vercel production deploy

- [ ] Push `main` to `origin`:
  ```powershell
  git push origin main
  ```
- [ ] Confirm [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) passes all 5 jobs (`checks`, `test-library`, `build-playground`, `test-playground`, `deploy`) and deploys `https://try-nomibot.vercel.app/` and `https://try-nomibot.vercel.app/docs`.

### 3. Rehearse and publish `nomibot@1.0.0` to npm

- [ ] Confirm npm authentication and rehearse the exact base archive (see [Publishing and maintaining the mirror](npm.md#publishing-and-maintaining-the-mirror)):
  ```powershell
  npm.cmd whoami
  npm.cmd run check:pack
  npm.cmd publish --dry-run
  ```
- [ ] Publish `nomibot@1.0.0` to npm:
  ```powershell
  npm.cmd publish --access public
  ```
- [ ] Verify the live registry entry (`npm.cmd view nomibot@1.0.0`), README rendering, and MIT license badge on `https://www.npmjs.com/package/nomibot`.

### 4. Create and publish GitHub Release `v1.0.0`

- [ ] Create and publish the stable GitHub Release tagged `v1.0.0` (using the `## 1.0.0` notes in [`CHANGELOG.md`](../CHANGELOG.md)) — do **not** mark as prerelease.
- [ ] Confirm [`.github/workflows/github-packages.yml`](../.github/workflows/github-packages.yml) succeeds and mirrors `@nmrisrl11/nomibot@1.0.0` on GitHub Packages.

### 5. Tag and publish all 13 `@nomibot/*@1.0.0` expansion packages

Follow [Publishing NomiBot expansions](expansion-publishing.md) via [`.github/workflows/publish-expansion.yml`](../.github/workflows/publish-expansion.yml) (OIDC trusted publishing with environment `npm-expansions`).

Slugs to tag (`<slug>-v1.0.0`) and publish (`gh workflow run publish-expansion.yml --ref <slug>-v1.0.0 -f publish=true`):

- [ ] `adventure-v1.0.0` (`@nomibot/adventure@1.0.0`)
- [ ] `ancient-v1.0.0` (`@nomibot/ancient@1.0.0`)
- [ ] `arts-v1.0.0` (`@nomibot/arts@1.0.0`)
- [ ] `celebration-v1.0.0` (`@nomibot/celebration@1.0.0`)
- [ ] `culinary-v1.0.0` (`@nomibot/culinary@1.0.0`)
- [ ] `digital-v1.0.0` (`@nomibot/digital@1.0.0`)
- [ ] `discovery-v1.0.0` (`@nomibot/discovery@1.0.0`)
- [ ] `earth-v1.0.0` (`@nomibot/earth@1.0.0`)
- [ ] `engineering-v1.0.0` (`@nomibot/engineering@1.0.0`)
- [ ] `infrastructure-v1.0.0` (`@nomibot/infrastructure@1.0.0`)
- [ ] `legends-v1.0.0` (`@nomibot/legends@1.0.0`)
- [ ] `skills-v1.0.0` (`@nomibot/skills@1.0.0`)
- [ ] `wildlife-v1.0.0` (`@nomibot/wildlife@1.0.0`)

- [ ] Spot-check a clean consumer install (`npm install nomibot @nomibot/<slug>`) to confirm zero peer-dependency warnings on `nomibot@1.0.0`.

### 6. Post-release verification & cleanup

- [ ] Spot-check live production URLs:
  - `https://try-nomibot.vercel.app/` (1,177-companion studio, no console errors)
  - `https://try-nomibot.vercel.app/docs` & subpages (Fumadocs portal, search dialog, theme sync)
  - `https://try-nomibot.vercel.app/docs-search.json` (`200 OK`, `Cache-Control: public, max-age=3600, stale-while-revalidate=86400`)
  - `https://try-nomibot.vercel.app/nonexistent-check` & `/character-lab` (true HTTP `404` via `404.html`)
  - `https://nomibot-app.vercel.app/` (HTTP `308` redirect to `https://try-nomibot.vercel.app/`)
- [ ] Verify jsDelivr CDN serves `https://cdn.jsdelivr.net/npm/nomibot@1.0.0/nomibot.js` and `packs/cafe.js`.
- [ ] Delete this temporary `docs/TODO.md`, remove its maintainer link from [`docs/README.md`](README.md), update [`playground/docs/handoff.md`](../playground/docs/handoff.md) to mark `v1.0.0` shipped, and push the cleanup commit.
