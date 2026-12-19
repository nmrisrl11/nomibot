# NomiBot TODO for Antigravity

Read [the library handoff](library-handoff.md) first. The [batch ledger](release-batches.md) tracks shipped content. All npm releases are complete (`nomibot@0.7.1` + 13 `@nomibot/*@0.1.0` packages).

## Milestone A · Reconcile the library and main

- [x] **01 · Audit.** Refreshed remote refs/tags, verified live npm versions & peer ranges, compared all 159 dirty checkout files via SHA-256 against `origin/release/adventure-0.1.0`, and verified live production site still serves 217 companions.
- [x] **02 · Protect local work.** Created SHA-256 verified external backup (`nomibot-backup-20261219`) with full `git bundle`, binary diff patch, and all 159 modified/untracked files. Original dirty checkout left untouched.
- [x] **03 · Isolate integration.** Created isolated worktree and `integration/library-consolidation` from refreshed `origin/main` with Node 24, locked root & playground dependencies, and Playwright Chromium.
- [x] **04 · Integrate history.** Fast-forwarded `integration/library-consolidation` cleanly to `origin/release/adventure-0.1.0` (`90a584e`, 16 linear commits including `v0.7.1` and all 13 expansion releases; skipped duplicate Discovery merge).
- [x] **05 · Reconcile files.** Kept authoritative Adventure sources, `publishable = true` manifests, tests, workflows, `expansions/README.md`, and assets; kept 16 playground edits and `CHANGELOG.md` Unreleased entry preserved for Milestone B (zero playground diff).
- [x] **06 · Reconcile docs.** Updated `AGENTS.md`, `README.md`, `docs/README.md`, `docs/characters.md`, `docs/npm.md`, `docs/release-batches.md`, `docs/library-handoff.md`, and `docs/TODO.md` against actual 24-file base checks and all 13 published expansions.
- [x] **07 · Verify.** Passed all nine checks (`lefthook validate`, `lint`, `format:check`, `typecheck`, `lint:tailwind`, `check:pack`, `npm test` 4/4, `playground` build, and `playground` test 15/15) in isolation with 0 warnings and 0 errors. Verified `.github/workflows/publish-expansion.yml` (`npm-expansions` OIDC gate, tag-only verify) and `.github/workflows/github-packages.yml` (base `v*` mirror separation).
- [ ] **08 · Review and clean up.** Confirm merge & production-deployment policy with the user before merging into `main`, verifying CI/deploy outcome, and cleaning up redundant release branches (`release/discovery-0.1.0`, `release/adventure-0.1.0`).

**Checkpoint.** Library sources and npm agree (`nomibot@0.7.1` + 13 `@nomibot/*@0.1.0` packages). The committed playground still targets 217 until Milestone B.

## Milestone B · Integrate the playground

- [x] **09 · Baseline.** Recorded 217-character build baseline (`nomibot` 52.92 kB / 20.37 kB gz, 10 lazy packs, 0 CLS) and verified production `https://try-nomibot.vercel.app/` still serves 217 companions.
- [x] **10 · Restore Developer Universe.** Created `integration/playground-expansions` worktree from `integration/library-consolidation` (`f3d3227`), ported all 16 preserved playground files + `expansion-integration.md` + `CHANGELOG.md` Unreleased entry, and verified the 317-companion state (`60f03de`, 15/15 tests).
- [x] **11 · Catalog and loading.** Added `playground/scripts/generate-catalog.mjs` -> `catalog.generated.ts` (verified by `playground/tests/catalog.test.mjs`) deriving all 1,177 unique entries (17 Core + 300 bundled + 860 expansion across 14 packages and 59 collections, excluding fixtures, preserving `voidBot`), keeping Core eager (`20.37 kB` gz), splitting all 58 lazy collections (`2.38–7.04 kB` gz) via Vite RLE + dev-copy stripping, with deduplicated loads and error/retry recovery.
- [x] **12 · Browse.** Upgraded Split-Pane Companion Browser with `#roster-package-select` (14 packages), scrollable package-grouped desktop Collection Rail & mobile Radix `Select` (59 collections), name/inspiration/package search, scroll-revealed bounded tile grid (`content-visibility: auto`), empty-state recovery, and inspector package/version/retry badges.
- [x] **13 · Preview.** Connected Hero MeadowStage (with loading & retry HUD), Footer Studio light/dark previews, 404 meadow counter (`1177`), and dev-only Character Lab (14 packages + expansion `design`/`motion` notes + bounded live clocks).
- [x] **14 · Export.** Upgraded `export.ts`, `InstallCommandBar`, and `CodeExporter` to emit independent verified package versions (`nomibot@0.7.1`, `@nomibot/<slug>@0.1.0`), `"use client"` + named `/react` imports for expansions, and independently versioned jsDelivr HTML pack scripts verified in both script load orders.
- [x] **15 · Performance and accessibility.** Verified zero eager `pack-*` modulepreloads, zero expansion fetches on Core load, bounded DOM tiles & live clocks, `0px` mobile header & interactive CLS, valid `aria-controls` / form labels / link titles, and 5-viewport (`320–1440px`) zero overflow.
- [x] **16 · Discovery.** Reconciled `playground/index.html`, `playground/public/llms.txt`, `playground/README.md`, `playground/docs/handoff.md`, `AGENTS.md`, and `CHANGELOG.md` while keeping copy evergreen, analytics privacy-guarded, and true HTTP 404s intact.
- [x] **17 · Validate.** Verified all nine checks (`lefthook validate`, `lint`, `format:check`, `typecheck`, `lint:tailwind`, `check:pack`, `npm test` 4/4, `playground` build, and `playground` test 17/17 across analytics, catalog parity, site E2E, and Character Lab) plus UI quality and SEO/discovery checks.
- [ ] **18 · Release the site.** Present final Milestone A + B summary, rollback plan, and branch cleanup plan; await explicit authorization before merging into `main`, triggering CI/Vercel production deploy, and cleaning up redundant branches/worktrees.
