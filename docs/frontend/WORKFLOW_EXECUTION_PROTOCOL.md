# ASCENDARY — Frontend Workflow Execution Protocol

> **Document Class:** Permanent Operational Runbook for Frontend Development
> **Repository:** BuildSetu (`https://github.com/donnyravi-alt/Buildsetu_ed.git`)
> **Authoritative Governance:** [MASTER_FRONTEND_CONTROL.md](./MASTER_FRONTEND_CONTROL.md), [AGENTS.md](../../AGENTS.md)
> **Target Branch:** `feature/frontend` *(baseline commit `4f6b189`)*
> **Last Updated:** 2026-12-25

---

## 1. Purpose & Relationship to Master Control

This protocol defines **how** Antigravity executes every remaining ASCENDARY frontend milestone cleanly, predictably, and without regressing completed work.

- [MASTER_FRONTEND_CONTROL.md](./MASTER_FRONTEND_CONTROL.md) is the **source of truth** for *what* the architecture, design tokens, frozen landing page, API contracts, and 9 milestones are.
- This document defines the **step-by-step execution loop** enforced for Prompts 1–9 so every milestone passes objective quality gates before advancing.
- No workflow step may override `AGENTS.md`, `.agents/rules/component-boundaries.md`, or the frozen status of the approved landing page (`/`).

---

## 2. Pre-Flight Checklist (Mandatory Before Every Milestone)

Before editing a single file on any prompt (`Prompt 1` through `Prompt 9`):

1. **Read authoritative context:**
   - [MASTER_FRONTEND_CONTROL.md](./MASTER_FRONTEND_CONTROL.md)
   - [WORKFLOW_EXECUTION_PROTOCOL.md](./WORKFLOW_EXECUTION_PROTOCOL.md)
   - [DEVELOPMENT_STATE.md](../project/DEVELOPMENT_STATE.md) & [MEMORY.md](../../MEMORY.md)
2. **Verify Git safety state:**
   - `git branch --show-current` confirms `feature/frontend` (or an owner-approved feature branch; never `main`).
   - `git status --short` confirms no unintended dirty changes or uncommitted secrets.
3. **Inspect target & neighbor files:**
   - Read existing routes (`src/app/App.tsx`), shared primitives (`src/components/`), styles (`src/styles/tokens.css`, `tailwind.config.js`), and target `src/features/<domain>/` files.
   - Confirm exact installed packages in `frontend/package.json`—never assume an uninstalled library (e.g., `@hookform/resolvers`) is available.
4. **Confirm Milestone 1 Audit Gate:**
   - Do not begin Prompts 2–8 until Prompt 1 (Audit Only) confirms the exact directory layout, service/type interfaces, and dependency plan.

---

## 3. Nine-Stage Execution Pipeline

Every implementation milestone (`Prompt 2` through `Prompt 9`) must follow this exact sequence without skipping stages:

```text
Inspect → Plan → Implement → Self-review → Test → Browser QA → Regression QA → Report → Owner Review
```

### Stage 1 — Inspect
- Map existing components, styles, hooks, types, and assets relevant to the milestone.
- Identify reuse opportunities (`AscendaryLogo`, `GlowSurface`, design tokens, shared UI primitives) and protected boundaries (Landing Page `/`, `backend/`, `database/`, `ai-ml/`).

### Stage 2 — Plan *(Written Before Coding)*
Before writing implementation files, formulate and align an internal plan covering:
- Milestone objective & exact in-scope routes/screens.
- Explicit out-of-scope items (including deferred dark mode toggle and unapproved npm installs).
- Existing files to reuse vs. files to create vs. files to modify.
- Required dependencies (flag `REQUIRES OWNER DECISION` if a new dependency is needed).
- Component hierarchy, mock/service boundaries (`docs/architecture/api-contracts.md`), loading/empty/error/success states.
- Responsive behavior (`1440×900`, `1280×800`, `1024×768`, `768×1024`, `390×844`, `360×780`), keyboard navigation, focus visibility, and `prefers-reduced-motion` handling.
- Unit/integration test & browser QA verification strategy + top regression risks.

### Stage 3 — Implement
- Work only within the milestone's approved scope and file boundaries.
- Enforce light-first Ivory workspace (`#F7F5EF`) with Forest (`#153D32`), Sand (`#E9DFC9`), Graphite (`#252C28`), and restrained Brass (`#B88B55`) accents on Dashboard/Workspace routes; keep Auth aligned cleanly with the forest-green onboarding transition established on `/early-access`.
- Keep high-frequency pointer/scroll effects in `requestAnimationFrame` + DOM refs—zero React re-renders on pointermove or scroll.
- Keep all mock fixtures cleanly behind `src/services/` / typed interfaces and visually badged as preview/mock data until M4/M5 backend APIs connect.

### Stage 4 — Self-Review
Check diffs carefully before running tests:
- No changes to `src/features/landing/` (other than intentional route handoffs approved by scope), `public/assets/video/`, or `video-production/`.
- No changes outside `frontend/` and `docs/` (no `backend/`, `database/`, `ai-ml/` code).
- No unused imports, duplicated CSS/card shells, raw hex drift outside `tokens.css` / `tailwind.config.js`, or unguarded AI-slop patterns.
- All user-visible states handled cleanly (loading, empty, validation/error, success).

### Stage 5 — Test (Automated Quality Gates)
Run all four scripts defined in `frontend/package.json` from `BuildSetu/frontend`:
1. `npm run typecheck` (`tsc --noEmit`) — must pass with `0` errors.
2. `npm run lint` (`eslint .`) — must pass with `0` errors and `0` warnings.
3. `npm test` (`vitest run`) — all existing tests plus new milestone tests must pass without skipped assertions.
4. `npm run build` (`tsc -b && vite build`) — production bundle must build cleanly.

### Stage 6 — Browser QA
Do not rely on unit tests alone. Start `vite preview` and verify rendered pages in a real browser (`puppeteer-core` + headless Microsoft Edge in this environment; `--no-first-run --disable-extensions --disable-background-networking`, aborting external Google Fonts inside the sandbox):
- Test interactive flows (form validation, tab/route transitions, button states, empty/error states, keyboard navigation).
- Verify responsive layout & `scrollWidth <= innerWidth` (`overflow: false`) across desktop, tablet, and mobile (`390×844` / `360×780`).
- Verify `0` non-font console/page errors.
- Capture and **visually inspect** screenshots of every new screen (desktop + mobile) before reporting.

### Stage 7 — Regression QA
On every milestone touching global styles, shared components, or `App.tsx`:
- Re-verify the frozen landing page (`/`) renders with intact sections, zero console errors, intact sticky video stage, and intact unit tests (`LandingPage.test.tsx`).
- Verify `/early-access` and `/dashboard` navigation links continue working cleanly.

### Stage 8 — Report
Present a concise milestone report to the project owner covering:
1. Exact files created and modified (with clickable links).
2. Existing components reused and any new shared primitives introduced.
3. Confirmed interactive behaviors vs. explicitly labeled mock-data boundaries.
4. Exact output of `typecheck`, `lint`, `vitest` (test count), `build`, and browser screenshot QA (including desktop + mobile viewports).
5. Remaining limitations, untested surfaces (e.g., physical mobile device touch), or `REQUIRES OWNER DECISION` items.
6. Update [DEVELOPMENT_STATE.md](../project/DEVELOPMENT_STATE.md) accurately.

### Stage 9 — Owner Review Gate
- **STOP after Stage 8.** Do **not** auto-advance to the next prompt, modify backend/DB/AI-ML, install unapproved dependencies, commit, push, or merge until the project owner reviews the milestone report and grants explicit approval.

---

## 4. Extension & Tool Usage Protocol

Follow verified local availability documented in [agent-cooperation.md](../development/agent-cooperation.md):

| Tool / Agent | Status Verified | Protocol Rule |
|---|---|---|
| **Antigravity** | Active orchestrator | Executes this 9-stage protocol, maintains architecture alignment and `DEVELOPMENT_STATE.md`. |
| **Roo Code** | Extension installed (`rooveterinaryinc.roo-cline-3.54.0`); not CLI-invocable | Use only if explicitly launched by the owner in IDE on a non-overlapping file scope; never edit the same file concurrently. |
| **GSD / Ralph Loop / CodeRabbit** | Not installed locally | Do **not** invoke or claim usage unless installed and verified; use for conceptual decomposition (GSD), bounded retry criteria, or PR review checklists once integrated. |
| **Headless Edge (`puppeteer-core`)** | Available locally at `msedge.exe` | Standard automated browser QA runner inside the workspace whenever Chrome DevTools MCP is unavailable. |

---

## 5. Git Checkpoint & Commit Protocol

- **Authorizing Rule:** Never stage, commit, push, merge, create PRs, or rewrite history (`--force`, `--hard`, `clean -fd`) without explicit owner instruction.
- **Branch Discipline:** Develop only on `feature/frontend` (or owner-specified feature branches); keep `main` untouched until PR merge.
- **Commit Scope & Hygiene:**
  - Wait for owner checkpoint authorization, then stage cohesive Conventional Commits (`feat(frontend): ...`, `docs(frontend): ...`, `test(frontend): ...`).
  - Run `git diff --check`, verify `npm run typecheck && lint && test && build`, and record committed milestone hashes in [commit-ledger.md](../development/commit-ledger.md) after commits occur.
  - Exclude `.env*`, `node_modules/`, `dist/`, `frontend/tsconfig.*.tsbuildinfo`, temporary screenshots, and scratch artifacts (`*.wav`, render intermediates).
  - Never commit changes directly to `frontend/video-production/dist/` (gitignored; keeps the `66.95 MB` master film preserved locally).

---

## 6. Conflict Resolution Rules

1. **Governance Precedence:** `AGENTS.md` > [MASTER_FRONTEND_CONTROL.md](./MASTER_FRONTEND_CONTROL.md) > [WORKFLOW_EXECUTION_PROTOCOL.md](./WORKFLOW_EXECUTION_PROTOCOL.md) > per-prompt instructions (if a prompt asks for something conflicting with frozen boundaries or backend isolation, surface the conflict and ask the owner rather than silently breaking governance).
2. **Dependency Changes:** Never install new npm packages silently during Prompts 1–9. Stop and request owner approval if a dependency such as `@hookform/resolvers` or a charting/editor package is needed.
3. **API / Backend Unavailability:** Never fabricate network calls or pretend mock data is live database state. Route all client data through `src/services/` interfaces matching [api-contracts.md](../architecture/api-contracts.md) with explicit mock tags.
4. **Ambiguity Handling:** Mark unresolved product/UX questions explicitly as `REQUIRES OWNER DECISION` rather than inventing requirements or metrics.
