# NomiBot library handoff for Antigravity

## Start here

**19 December 2026 (PHT). All npm releases are complete (`nomibot@0.7.1` + 13 `@nomibot/*@0.1.0` packages).** Milestone A library reconciliation is staged on `integration/library-consolidation` in an isolated worktree from `origin/main`, fast-forwarded to `origin/release/adventure-0.1.0` (`90a584e`) with reconciled library documentation and zero playground diff. Do not republish to npm.

Keep the original dirty checkout and external verified backup intact until Milestone B ports the preserved 317-character Developer Universe playground edits and integrates all 860 expansion companions. Use descriptive branches without a `codex/` prefix.

## Reconciled state (19 December 2026)

| Surface                                                  | Verified state                                                                                                 | Status and source of truth                                                                                                                                                       |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| npm                                                      | `nomibot@0.7.1` plus 13 public `@nomibot/*@0.1.0` packages, each `latest`                                      | 317 base companions plus 860 optional companions in 43 collections (1,177 total). Each expansion peers on `^0.6.0 \|\| ^0.7.0`.                                                  |
| `integration/library-consolidation`                      | Fast-forwarded to `release/adventure-0.1.0` (`90a584e`) + reconciled library docs                              | Authoritative consolidated library tree matching npm (`0.7.1` + all 13 `publishable = true` expansions, workflows, tests, and updated docs). Zero playground diff.               |
| GitHub and local `main`                                  | `14ec767`, `v0.7.0` (awaiting merge authorization)                                                             | Still predates `0.7.1` and expansions until Milestone A merge is approved.                                                                                                       |
| `release/discovery-0.1.0`                                | `985a2ee`, `discovery-v0.1.0`                                                                                  | Strictly contained ancestor of `release/adventure-0.1.0` (`0 12`). Skip separate merge; eligible for local + remote cleanup once `main` contains `90a584e`.                      |
| `release/adventure-0.1.0`                                | `90a584e`, `adventure-v0.1.0`                                                                                  | 16 linear commits ahead of `main` (`0 16`), matching annotated tag `adventure-v0.1.0`. Eligible for cleanup after `main` contains `90a584e` and CI passes (tags stay intact).    |
| Original dirty working folder                            | Preserved untouched on `main` (`14ec767`) + verified SHA-256 external backup                                   | Holds 16 modified playground files (317-character Developer Universe baseline), `playground/docs/expansion-integration.md`, and `CHANGELOG.md` Unreleased entry for Milestone B. |
| [Production playground](https://try-nomibot.vercel.app/) | Verified live HTTP 200 serving `assets/collections-DTWcUnN3.js` (217 companions, no Developer Universe themes) | Awaits Milestone B (or authorized Milestone A deploy). Remember `.github/workflows/ci.yml` deploys Vercel production on green pushes to `main`.                                  |

## Branch review & deployment coupling

- **Branch graph verified:** `origin/main` (`14ec767`) → `origin/release/discovery-0.1.0` (`985a2ee`, 4 commits) → `origin/release/adventure-0.1.0` (`90a584e`, +12 commits, 16 total ahead of `main`). All 14 permanent release tags (`v0.7.1` and `<slug>-v0.1.0` for all 13 expansions) match `origin`.
- **Safe cleanup rules:** Never delete any release tags. After `main` contains `90a584e` (`git merge-base --is-ancestor origin/<branch> origin/main` exits `0`) and CI is green, `release/discovery-0.1.0` and `release/adventure-0.1.0` can be deleted locally and remotely with user authorization.
- **Deployment coupling:** [CI](../.github/workflows/ci.yml) builds and deploys Vercel production on every green push to `main` when `VERCEL_*` secrets are configured (`vercel.json` `git.deploymentEnabled: false` does not disable Actions). Merging Milestone A directly to `main` will deploy the 217-character playground with `0.7.1` runtime fixes and `0.7.1` exporter version. Confirm before merging into `main` or deploying to production.

## Release evidence

The [batch ledger](release-batches.md) maps all collections. [Discovery](https://www.npmjs.com/package/@nomibot/discovery/v/0.1.0) passed [trusted staging](https://github.com/nmrisrl11/nomibot/actions/runs/50351535357), followed sequentially by Batches 04–15:

| Batch | npm package                                                                              | Added | Git tag                                                                                  | Archive                                                                 | Trusted publisher                                                      |
| ----- | ---------------------------------------------------------------------------------------- | ----: | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 04    | [@nomibot/legends](https://www.npmjs.com/package/@nomibot/legends/v/0.1.0)               |    40 | [legends-v0.1.0](https://github.com/nmrisrl11/nomibot/tree/legends-v0.1.0)               | [Verify](https://github.com/nmrisrl11/nomibot/actions/runs/50432896360) | [Stage](https://github.com/nmrisrl11/nomibot/actions/runs/50433729296) |
| 05    | [@nomibot/skills](https://www.npmjs.com/package/@nomibot/skills/v/0.1.0)                 |    40 | [skills-v0.1.0](https://github.com/nmrisrl11/nomibot/tree/skills-v0.1.0)                 | [Verify](https://github.com/nmrisrl11/nomibot/actions/runs/50434307385) | [Stage](https://github.com/nmrisrl11/nomibot/actions/runs/50435327744) |
| 06    | [@nomibot/infrastructure](https://www.npmjs.com/package/@nomibot/infrastructure/v/0.1.0) |    40 | [infrastructure-v0.1.0](https://github.com/nmrisrl11/nomibot/tree/infrastructure-v0.1.0) | [Verify](https://github.com/nmrisrl11/nomibot/actions/runs/50435833496) | [Stage](https://github.com/nmrisrl11/nomibot/actions/runs/50436670994) |
| 07    | [@nomibot/wildlife](https://www.npmjs.com/package/@nomibot/wildlife/v/0.1.0)             |    80 | [wildlife-v0.1.0](https://github.com/nmrisrl11/nomibot/tree/wildlife-v0.1.0)             | [Verify](https://github.com/nmrisrl11/nomibot/actions/runs/50437215697) | [Stage](https://github.com/nmrisrl11/nomibot/actions/runs/50437996059) |
| 08    | [@nomibot/ancient](https://www.npmjs.com/package/@nomibot/ancient/v/0.1.0)               |    60 | [ancient-v0.1.0](https://github.com/nmrisrl11/nomibot/tree/ancient-v0.1.0)               | [Verify](https://github.com/nmrisrl11/nomibot/actions/runs/50438467045) | [Stage](https://github.com/nmrisrl11/nomibot/actions/runs/50439243224) |
| 09    | [@nomibot/arts](https://www.npmjs.com/package/@nomibot/arts/v/0.1.0)                     |    60 | [arts-v0.1.0](https://github.com/nmrisrl11/nomibot/tree/arts-v0.1.0)                     | [Verify](https://github.com/nmrisrl11/nomibot/actions/runs/50439848513) | [Stage](https://github.com/nmrisrl11/nomibot/actions/runs/50440547884) |
| 10    | [@nomibot/culinary](https://www.npmjs.com/package/@nomibot/culinary/v/0.1.0)             |    80 | [culinary-v0.1.0](https://github.com/nmrisrl11/nomibot/tree/culinary-v0.1.0)             | [Verify](https://github.com/nmrisrl11/nomibot/actions/runs/50441155106) | [Stage](https://github.com/nmrisrl11/nomibot/actions/runs/50441920340) |
| 11    | [@nomibot/engineering](https://www.npmjs.com/package/@nomibot/engineering/v/0.1.0)       |    80 | [engineering-v0.1.0](https://github.com/nmrisrl11/nomibot/tree/engineering-v0.1.0)       | [Verify](https://github.com/nmrisrl11/nomibot/actions/runs/50442449352) | [Stage](https://github.com/nmrisrl11/nomibot/actions/runs/50443207472) |
| 12    | [@nomibot/digital](https://www.npmjs.com/package/@nomibot/digital/v/0.1.0)               |    80 | [digital-v0.1.0](https://github.com/nmrisrl11/nomibot/tree/digital-v0.1.0)               | [Verify](https://github.com/nmrisrl11/nomibot/actions/runs/50443808588) | [Stage](https://github.com/nmrisrl11/nomibot/actions/runs/50444514646) |
| 13    | [@nomibot/earth](https://www.npmjs.com/package/@nomibot/earth/v/0.1.0)                   |    80 | [earth-v0.1.0](https://github.com/nmrisrl11/nomibot/tree/earth-v0.1.0)                   | [Verify](https://github.com/nmrisrl11/nomibot/actions/runs/50444911766) | [Stage](https://github.com/nmrisrl11/nomibot/actions/runs/50445498134) |
| 14    | [@nomibot/celebration](https://www.npmjs.com/package/@nomibot/celebration/v/0.1.0)       |    60 | [celebration-v0.1.0](https://github.com/nmrisrl11/nomibot/tree/celebration-v0.1.0)       | [Verify](https://github.com/nmrisrl11/nomibot/actions/runs/50445939818) | [Stage](https://github.com/nmrisrl11/nomibot/actions/runs/50446722742) |
| 15    | [@nomibot/adventure](https://www.npmjs.com/package/@nomibot/adventure/v/0.1.0)           |    80 | [adventure-v0.1.0](https://github.com/nmrisrl11/nomibot/tree/adventure-v0.1.0)           | [Verify](https://github.com/nmrisrl11/nomibot/actions/runs/50447245172) | [Stage](https://github.com/nmrisrl11/nomibot/actions/runs/50448008741) |

## Verification gate

Run all eight checks from each isolated milestone root with Node 24, locked dependencies in both projects, and Playwright Chromium:

```powershell
npm.cmd run lint
npm.cmd run format:check
npm.cmd run typecheck
npm.cmd run check:pack
npm.cmd run lint:tailwind --prefix playground
npm.cmd test
npm.cmd run build --prefix playground
npm.cmd test --prefix playground
```

## Visual audit record

- Full-body review across all batches (47,080 rendered signature frames) confirmed zero overflow in the 32 × 36 preview, unique upper outlines through row 12, and matching loop endpoints.
- Core `0.7.1` fixes: Core signatures rest at both ends of the loop, Bug lands after two jumps, Dash stays inside bounds, and Flux has a distinct reduced-motion pose.
- Themed & expansion fixes: drawing bounds enforced across all 300 themed definitions (`tests/package.mjs`), out-of-bounds painting fixed on Quill, Lumi, Kettle, Comet, and Dock, Tick's stamp raised above eyes, clearer props on Finch, Cello, Parcel, Den, Quilt, Crate, and Bundle, plus Batches 10–12 visual polish (Alfie, Spud, Viaduct, Zenni, Chromie).
- To refresh any expansion gallery, edit `expansions/<slug>/` and run `node scripts/expansions.mjs <slug>` followed by `node scripts/preview-discovery.mjs <slug>`. Never hand-edit generated bundles.
