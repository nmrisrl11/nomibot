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

- [ ] **09 · Baseline.** Review the playground expansion integration plan, design docs, and real production behavior. Measure initial JS, lazy requests, mobile layout, keyboard navigation, and animation load before changing them.
- [ ] **10 · Restore Developer Universe.** Create `integration/playground-expansions` in a separate worktree from consolidated library state. Port the preserved 16-file playground diff, `playground/docs/expansion-integration.md`, and Unreleased changelog entry, and verify the 317-character state before adding expansions.
- [ ] **11 · Catalog and loading.** Derive and validate 1,177 unique entries against released sources. Keep metadata lightweight, Core eager, other artwork lazy, and package versions independent. Handle duplicate, failed, and out-of-order loads.
- [ ] **12 · Browse.** Support package and collection filters, search by name and inspiration, mobile selection, keyboard focus, inspector, empty states, and deep links. Scale the roster without mounting every animation.
- [ ] **13 · Preview.** Connect hero, footer studio, 404 companion behavior, and dev-only Character Lab. Preserve theme, credits, trust, reduced motion, and gesture controls. Verify all collections and signature frames.
- [ ] **14 · Export.** Generate matching install, React, browser, and HTML snippets per selection. Test actual copied snippets in clean consumers. Keep Core, bundled, and expansion imports distinct.
- [ ] **15 · Performance and accessibility.** Verify lazy network requests, bounded active canvases, offscreen pausing, scroll and focus stability, contrast, touch targets, and responsive layout against the baseline.
- [ ] **16 · Discovery.** Reconcile playground README and docs, metadata, JSON-LD, crawler assets, install guidance, and evergreen copy. Preserve analytics privacy, true 404s, and existing anchors.
- [ ] **17 · Validate.** Rerun all eight gates, UI quality, and SEO audits. Check mobile and desktop, both themes, slow or failed loads, representative links and exports from every package, production chunk boundaries, and exclusion of Character Lab.
- [ ] **18 · Release the site.** Review a preview and rollback plan. Once authorized, merge, monitor CI, and verify the actual production build, URLs, snippets, network behavior, and rollback target. Clean up verified redundant integration branches and worktrees. Record final SHAs, test results, and residual gaps.
