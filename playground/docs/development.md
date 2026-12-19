# NomiBot Playground — Development & Tooling (`playground/docs/development.md`)

Everything required to develop, lint, test, update agent skills, and deploy the NomiBot playground alongside the zero-dependency root library.

---

## 1. Prerequisites & Local Setup

- **Runtime:** Node **24** (verified on `v24.14.0`, npm `11.12.0`).
- **Windows PowerShell Note:** When `.ps1` script execution is restricted, invoke `npm.cmd` and `npx.cmd` instead of bare `npm` / `npx`.
- **Editor Extensions:** Install `oxc.oxc-vscode` and `bradlc.vscode-tailwindcss` (see `.vscode/settings.json` — OXC formats on save and sorts Tailwind classes via `playground/src/index.css`).

Run from the repository root:

```powershell
npm.cmd ci
npm.cmd ci --prefix playground
npm.cmd run dev --prefix playground
```

Open the printed local URL (`http://localhost:5173/` for the studio and `http://localhost:5173/docs` for the Fumadocs portal). Open `http://localhost:5173/character-lab` for the dev-only Character Lab Workbench (a lazy-loaded route inside the main app, rewritten by Vite `configureServer` in dev only and completely excluded from production builds) featuring a `6×` Light/Dark loupe, `f=0..39` frame scrubber, pixel grid/bounds overlay, 5-frame expression strip, and viewport-lazy Collection Sheet. Because `playground/vite.config.ts` imports root library source modules directly via `server.fs.allow: [".."]`, edits to `playground/src/` hot-reload immediately, while edits to custom element definitions under `src/` require a browser refresh to re-register `<nomi-bot>` / `<nomi-footer>`. Copy `playground/.env.example` to `playground/.env.local` if you need optional PostHog environment variables locally (analytics remain disabled in dev and on loopback hosts).

---

## 2. Installed Project Agent Skills (`.agents/skills/` & `skills-lock.json`)

All 14 project-scoped skills are installed directly via `npx.cmd skills@latest add` into `.agents/skills/` and tracked in `skills-lock.json` (v2). Root `.oxlintrc.json` and `.oxfmtrc.json` ignore `.agents/**` and `skills-lock.json` so repo checks remain clean.

| Skill                         | Source Repository          | Purpose                                                                      |
| :---------------------------- | :------------------------- | :--------------------------------------------------------------------------- |
| `load-project-context`        | `nmrisrl11/nmrisrl-skills` | Session bootstrap — loads `AGENTS.md`, docs, and active repo context         |
| `sync-and-push`               | `nmrisrl11/nmrisrl-skills` | Doc sync, verification, commit hygiene, and push workflow                    |
| `review-ui-quality`           | `nmrisrl11/nmrisrl-skills` | Visual polish, spacing, hierarchy, and anti-AI-slop review                   |
| `audit-seo-and-discovery`     | `nmrisrl11/nmrisrl-skills` | Metadata, Open Graph, headings, canonical URLs, and Vercel MPA discovery     |
| `shadcn`                      | `shadcn-ui/ui`             | Adding, composing, and maintaining shadcn/ui (Radix Nova) primitives         |
| `vercel-react-best-practices` | `vercel-labs/agent-skills` | Modern React 19 state derivation, memoization, and render performance        |
| `web-design-guidelines`       | `vercel-labs/agent-skills` | Web UI ergonomics, semantics, forms, and responsive layout review            |
| `frontend-a11y`               | `affaan-m/ECC`             | WCAG 2.2 AA contrast, focus rings, ARIA patterns, and keyboard navigation    |
| `emil-design-eng`             | `emilkowalski/skills`      | Design engineering craft, concentric radii, easing, and tactile polish       |
| `break-ui`                    | `emilkowalski/skills`      | Edge-case stress testing (long text, narrow viewports, rapid state changes)  |
| `fix-layout-shift`            | `emilkowalski/skills`      | Eliminating CLS (`tabular-nums`, explicit media dimensions, stable slots)    |
| `mobile-native`               | `emilkowalski/skills`      | Touch target sizing, coarse pointer ergonomics, and mobile viewport polish   |
| `animation-performance`       | `emilkowalski/skills`      | Compositor-only motion (`opacity`, `transform`) and frame-budget discipline  |
| `frontend-design`             | `anthropics/skills`        | Intentional visual direction, typography pairing, and cohesive art direction |

### Updating or Restoring Skills

Never copy skill directories manually from another repository. Always manage them with the Skills CLI from the repository root:

```powershell
# Restore all locked skills from skills-lock.json
npx.cmd skills@latest install -a codex

# Update installed project skills to latest upstream versions
npx.cmd skills@latest update -p -y
```

---

## 3. Adding shadcn/ui Primitives

Run from `playground/` (the CLI reads `playground/components.json` with `style: "radix-nova"` and `iconLibrary: "lucide"`):

```powershell
npx.cmd shadcn@latest add <component>
```

After adding any component:

1. Verify `cn` imports from `@/lib/utils`.
2. Verify every Lucide icon import uses the canonical `*Icon` suffix (e.g., `ChevronDownIcon`, `CheckIcon`, `XIcon`).
3. Keep `playground/src/components/ui/` strictly business-logic-free.

---

## 4. Verification Gate (Lint, Format, Pack, Build & E2E)

Install Playwright's Chromium shell once (`npx.cmd playwright install chromium`), then run every gate from the repository root:

```powershell
npm.cmd run lint                                   # oxlint --deny-warnings .
npm.cmd run format:check                           # oxfmt --check . (with Tailwind class sorting)
npm.cmd run typecheck                              # tsc --noEmit (playground TypeScript 7)
npm.cmd run check:pack                             # Verifies 25 published MIT base files, size guards & all 13 @nomibot/* expansions
npm.cmd run lint:tailwind --prefix playground      # Canonical Tailwind v4 class & token validation
npm.cmd test                                       # Builds nomibot.js, bots.js, bots.d.ts & packs/*.js and runs tests/footer.test.mjs
npm.cmd run build --prefix playground              # tsc --noEmit && vite build (base: "/", MPA index + docs + 404 + docs-search.json)
npm.cmd test --prefix playground                   # Runs Playwright E2E, catalog, docs & analytics unit suites
```

Also available at the root: `npm.cmd run lint:tailwind` and `npm.cmd run lint:all` (runs `lint` + `lint:tailwind`).

### Local Git Hooks (`lefthook.yml`)

`lefthook` is installed as a root `devDependency` and wired via a CI/pack/publish-safe `prepare` script (no-op in CI, `LEFTHOOK=0`, or `npm pack`/`publish`). All hooks run in parallel with multithreaded OXC checks:

- **`pre-commit` (`parallel: true`):** `oxlint` (`--deny-warnings`), `tailwind-lint` (for staged `playground/src/**` files), `oxfmt --check`, and `lefthook validate` (when `lefthook.yml` changes).
- **`pre-push` (`parallel: true`):** `npm run typecheck` in parallel with a `piped: true` `library` group (`check:pack` → `test`) so `esbuild` never races on `nomibot.js`.

Helpful auto-fix commands:

```powershell
npm.cmd run format
npm.cmd run lint:tailwind --prefix playground -- --fix
npx.cmd --no-install lefthook validate
```

For manual browser inspection of the production build, run `npm.cmd run preview --prefix playground`.

---

## 5. CI & Vercel Deployment

Defined in `.github/workflows/ci.yml` as a grouped, multi-job cached pipeline (`actions/checkout@v6`, `actions/setup-node@v6`, `actions/cache@v5`, `actions/upload-artifact@v6`, `actions/download-artifact@v8`, pinned `VERCEL_CLI_VERSION: 65.12.1`). Repo-root `vercel.json` sets `"git": { "deploymentEnabled": false }` so GitHub Actions is the sole production deployment gate:

1. **`checks` matrix (`fail-fast: false`, minimal per-job `npm ci` + lockfile-scoped npm caches):**
   - `Lint & Hooks` (`lefthook validate` + `npm run lint:all`)
   - `Format Check` (`npm run format:check`, root deps only)
   - `Typecheck Playground` (TS 7 `--incremental` with `playground/node_modules/.cache/typescript` cache, playground deps only)
   - `Package Budget` (`npm run check:pack`, root deps only)
2. **`test-library` job:** Installs root deps + Playwright version-keyed `~/.cache/ms-playwright` headless shell cache and runs `npm test`.
3. **`build-playground` job:** Installs playground deps + `playground/node_modules/.vite` cache. On `push` to `main` with `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` repository secrets configured (passed via env vars, never `--token` CLI args), runs `vercel pull --yes --environment=production`, strips `="[SENSITIVE]"` lines from `.vercel/.env.production.local`, runs `vercel build --prod`, verifies `index.html`, `docs.html`, `404.html`, and `docs-search.json`, packs only `.vercel/output` into `vercel-output.tar` (`retention-days: 1`), and uploads `.vercel/output/static` as `playground-dist`. On PRs or when secrets are unset, falls back to standalone `npm run build --prefix playground` (`prebuilt=false`) and uploads `playground/dist`.
4. **`test-playground` job (`needs: [build-playground]`):** Downloads prebuilt `playground-dist` without rebuilding, builds root `nomibot.js` for the CDN route mock, reuses the Playwright version-keyed Chromium cache, and runs `npm test --prefix playground` against the exact artifact being deployed.
5. **`deploy` job (`needs: [checks, test-library, build-playground, test-playground]`):** Runs only on green `push` to `main` when `prebuilt == 'true'`. Unpacks `vercel-output.tar` into `.vercel`, deploys via `vercel deploy --prebuilt --prod --yes --archive=tgz --json` with a 2-attempt retry loop and 90s timeout, and publishes the HTTPS deployment URL to the `production` environment (`https://try-nomibot.vercel.app/`).

### Domain Redirect & Edge Caching Notes

- **Primary & Legacy Domains:** `try-nomibot.vercel.app` is the primary production domain on the `nomibot` Vercel project (`VERCEL_PROJECT_ID` unchanged). The legacy `nomibot-app.vercel.app` domain stays attached to the same project with a Vercel Edge **Project Domain Redirect** (`redirect: "try-nomibot.vercel.app"`, HTTP 308, preserving exact paths and query params such as `/?character=orbit`). Keeping this redirect at the Vercel domain layer (with no duplicate host redirect in `vercel.json`) ensures single-hop redirects that persist across deployments and rollbacks while keeping `vercel.json` domain-agnostic.
- **Caching & Invalidation:** On each green `main` deploy, Vercel automatically purges its Edge CDN cache for the project. HTML documents (`/`, `/index.html`, `/docs`, `/docs/(.*)`, `/docs.html`, `/404`, `/404.html`) revalidate immediately via `Cache-Control: public, max-age=0, must-revalidate`, `/docs-search.json` uses `public, max-age=3600, stale-while-revalidate=86400`, `/ph/capture` sets `Cache-Control: no-store`, hashed `/assets/*` files are `immutable` (1 year), icons cache for 30 days, and discovery/OG assets (`og-image.jpg`, `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, `llms.txt`) use `max-age=3600` (1 hour client/crawler TTL).

Publishing the `nomibot` npm package and GitHub Packages mirror is a separate release flow documented in `docs/npm.md#publishing-and-maintaining-the-mirror`.
