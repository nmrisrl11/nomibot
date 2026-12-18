# Publishing NomiBot expansions

The free [nomibot organization](https://www.npmjs.com/settings/nomibot/members) owns the `@nomibot` scope. Check `npm whoami` and `npm org ls nomibot nmrisrl11 --json` before a first release. The expected owner is `nmrisrl11`.

Each expansion has its own version, tag and npm archive. Leave the base package version alone. Use Node 24 and run commands from the repository root. On Windows use `npm.cmd`.

## Rehearse a release

1. Run `npm ci`, `npm run check:pack` and `npm test` with Playwright Chromium installed. Use a clean checkout containing the expansion being reviewed and its build tooling.
2. Run `node scripts/release-expansion.mjs discovery-v0.1.0 preview`. Substitute the exact source slug and version for other packages. The command emits public metadata in `dist/release/discovery/` for inspection. Regular builds under `dist/expansions/` remain private by default.
3. Run `npm pack ./dist/release/discovery --ignore-scripts --json` and record the archive's SHA-512 integrity. Inspect its name, version, license, repository, exports, files and peer range. Keep the existing `UNLICENSED` designation unless a license change is separately approved.
4. Run `npm publish ./nomibot-discovery-0.1.0.tgz --dry-run --ignore-scripts --access public --tag latest --registry=https://registry.npmjs.org/`. Test the archive in clean React and TypeScript consumers with both supported NomiBot lines. Never publish a preview archive.

## First public release

After release approval, set `export const publishable = true;` in **only** the selected package module. Verify its commit in isolation and tag it with the exact slug and version, for example `discovery-v0.1.0`. A tag push runs the [verification workflow](../.github/workflows/publish-expansion.yml) and does not publish. Keep tags separate from the base library's `v*` GitHub Packages mirror.

For the initial publication, use the owner's interactive npm session with 2FA. From a clean checkout of the approved tag, repeat the rehearsal with `release` in place of `preview` and compare the packed integrity with the tested archive. Confirm the version is unused and is intended to become `latest`. Only then run the reviewed publish command without `--dry-run`. Check the published version, public access, integrity and a fresh installation. Allow time for registry processing before retrying any write.

## Subsequent releases

Configure [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/) for each published expansion. Use GitHub Actions, owner `nmrisrl11`, repository `nomibot`, workflow filename `publish-expansion.yml` and environment `npm-expansions`. Configure that GitHub environment with appropriate tag restrictions and reviewer approval. Set up the npm connection close to the next release because an unvalidated connection expires after two days.

Once the workflow is available on the default branch, dispatch it against the reviewed **tag** with `publish` set to `true`. For example, use `gh workflow run publish-expansion.yml --ref discovery-v0.1.1 -f publish=true` for that approved version. A dispatch on a branch is skipped. The workflow checks the tag against the source, rejects private packages, runs tests and clean installs, and verifies the archive checksum before publishing it with OIDC. Only the publish job receives ID-token permission. No npm token is stored in the repository.
