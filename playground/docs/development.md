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

Open the printed local URL ending in `/nomibot/`. Because `playground/vite.config.ts` imports root library modules directly via `server.fs.allow: [".."]`, edits to `playground/src/` hot-reload immediately, while edits to custom element definitions under `src/` require a browser refresh to re-register `<nomi-bot>` / `<nomi-footer>`.

---

## 2. Installed Project Agent Skills (`.agents/skills/` & `skills-lock.json`)

All 14 project-scoped skills are installed directly via `npx.cmd skills@latest add` into `.agents/skills/` and tracked in `skills-lock.json` (v2). Root `.oxlintrc.json` and `.oxfmtrc.json` ignore `.agents/**` and `skills-lock.json` so repo checks remain clean.

| Skill                         | Source Repository          | Purpose                                                                      |
| :---------------------------- | :------------------------- | :--------------------------------------------------------------------------- |
| `load-project-context`        | `nmrisrl11/nmrisrl-skills` | Session bootstrap — loads `AGENTS.md`, docs, and active repo context         |
| `sync-and-push`               | `nmrisrl11/nmrisrl-skills` | Doc sync, verification, commit hygiene, and push workflow                    |
| `review-ui-quality`           | `nmrisrl11/nmrisrl-skills` | Visual polish, spacing, hierarchy, and anti-AI-slop review                   |
| `audit-seo-and-discovery`     | `nmrisrl11/nmrisrl-skills` | Metadata, Open Graph, headings, canonical URLs, and GitHub Pages discovery   |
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
npm.cmd run check:pack                             # Verifies 5 published files & <= 25 kB compressed budget
npm.cmd run lint:tailwind --prefix playground      # Canonical Tailwind v4 class & token validation
npm.cmd test                                       # Builds nomibot.js & runs tests/footer.test.mjs
npm.cmd run build --prefix playground              # tsc --noEmit && vite build (base: "/nomibot/")
npm.cmd test --prefix playground                   # Playwright E2E suite (playground/tests/site.test.mjs)
```

Helpful auto-fix commands:

```powershell
npm.cmd run format
npm.cmd run lint:tailwind --prefix playground -- --fix
```

For manual browser inspection of the production build, run `npm.cmd run preview --prefix playground`.

---

## 5. CI & GitHub Pages Deployment

Defined in `.github/workflows/ci.yml`:

1. **`quality` job** (Node 24): Runs `npm run lint`, `npm run format:check`, `npm run check:pack`, and `npm run lint:tailwind --prefix playground`.
2. **`browser` job** (Node 24 + cached Playwright Chromium): Runs `npm test`, `npm run build --prefix playground`, and `npm test --prefix playground`. On `main` pushes, uploads `playground/dist` as the Pages artifact.
3. **`pages` job**: Runs only after both `quality` and `browser` succeed on `main`, deploying `playground/dist` to `https://nmrisrl11.github.io/nomibot/`.

Publishing the `nomibot` npm package and GitHub Packages mirror is a separate release flow documented in `docs/npm.md#publishing-and-maintaining-the-mirror`.
