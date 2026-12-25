# BuildSetu Project Memory

Concise persistent project context for AI coding agents and human contributors.

## Project Identity & Stage
- **Repository / Project:** BuildSetu (`https://github.com/donnyravi-alt/Buildsetu_ed`)
- **Official Product & Brand:** **ASCENDARY** *(rebranded from SkillBridge AI on 2026-12-24; philosophy: `DISCOVER → DEVELOP → DEMONSTRATE → RISE`)*
- **Current Phase:** `FRONTEND DEVELOPMENT`
- **Current Milestone:** `MILESTONES 1–4 IMPLEMENTED — MILESTONE 4 (STUDENT DASHBOARD) AWAITING OWNER VISUAL APPROVAL`
- **Current Branch:** `feature/frontend` (HEAD `4f6b189`, branched from `main` at `6ab7f5c`)

## Approved Decisions
- **Target Audience & Initial Skills:** CSE/IT college students; Python, DSA, DBMS, SQL.
- **Product Workflow:** `1. Diagnose → 2. Learn → 3. Verify → 4. Match → 5. Improve` (public-facing brand philosophy: `DISCOVER → DEVELOP → DEMONSTRATE → RISE`).
- **MVP Scope:** Student profiles, AI assessment, gap analysis, personalized learning, practical coding verification, internship matching (Phase B after verification trust), and readiness dashboard.
- **Tech Stack (`ADR-0002` — Accepted 2026-12-24):** React + Vite + TypeScript (`frontend/`), Tailwind CSS, React Router, TanStack Query, React Hook Form, Zod, Lucide React; FastAPI + Python (`backend/`); PostgreSQL (`database/` + `FOR UPDATE SKIP LOCKED` pilot job queue); Managed Containers + Dedicated pull-based Sandbox VM (`infrastructure/`).
- **Architecture:** Strict 5-domain separation (`frontend/`, `backend/`, `ai-ml/`, `database/`, `infrastructure/`) and 5-subcomponent `ai-ml/` separation (`models/`, `datasets/`, `training/`, `inference/`, `evaluation/`) per `ADR-0001`.
- **Phase A AI/ML Simplification:** Deterministic rubric engine for `Diagnose` gap calculation; optional AI `/v1/feedback` hints only (never overrides deterministic grades).
- **Theme Policy:** Light-first ivory workspace (`#F7F5EF`) with forest-green shell (`#102E26` / `#153D32`). Dark/light mode toggle remains deferred until after Milestone 9.

## Implemented vs. Planned Status
- **Implemented (Frontend on `feature/frontend`):**
  - **Committed (`4f6b189`):** Frozen ASCENDARY landing page (`/`), scroll-driven sticky cinematic intro video & web assets, design tokens, `AscendaryLogo`, and rebranding.
  - **Milestone 1 (Uncommitted docs):** `docs/frontend/{FRONTEND_AUDIT_REPORT,MASTER_FRONTEND_CONTROL,WORKFLOW_EXECUTION_PROTOCOL}.md`.
  - **Milestone 2 (Uncommitted):** Authentication UI (`/login`, `/register`, `/forgot-password`, `/reset-password`, `/verify-email`), `/early-access` Sign In / Sign Up bridge, memory-only `AuthContext`, `ProtectedRoute`, `authService.ts` contract adapter, Zod schemas + custom `zodResolver.ts`, single-brand auth layout, `vite-env.d.ts`, and `AuthFlow.test.tsx` (`12` tests).
  - **Milestone 3 (Uncommitted):** Framed `AppShell`, collapsible forest-green `Sidebar`, aligned `56px` `Topbar`, focus-trapped `MobileNavigation` drawer, single-source-of-truth `navigation.ts` (`7` primary + `2` account routes), reusable `components/ui/workspace/` primitives, `ModuleFoundationPage.tsx`, and `DashboardFoundation.test.tsx` (`7` tests).
  - **Milestone 4 (Uncommitted — Awaiting Owner Visual Approval):** `StudentDashboardPage.tsx` replacing `DashboardFoundationPage.tsx`, 8 modular components under `components/student/`, `types/dashboard.ts`, `services/dashboardService.ts` (honest empty defaults; zero fabricated metrics), `STUDENT_DASHBOARD_IMPLEMENTATION.md`, and `StudentDashboard.test.tsx` (`6` tests).
  - **Temporary Dev-Only Preview (Uncommitted — Remove Before Backend Auth Integration):** `frontend/src/features/dev-preview/` + `frontend/tests/DevPreview.test.tsx` (`4` tests), double-gated by `import.meta.env.DEV === true && import.meta.env.VITE_DEV_PREVIEW === "true"`, tree-shaken out of production `dist/`.
  - **Current Verified Checks:** `typecheck` PASS, `lint` PASS, Vitest **`37/37` across `5` files**, production `build` PASS (`0` preview strings/chunks).
- **Planned / Not Implemented:**
  - Frontend Milestones 5–9: Learning Workspace (`/learning`), Assessment Workspace (`/assessments`), Skill Intelligence Centre (`/intelligence`), Supporting Pages (`/profile`, `/settings`, `/progress`, `/achievements`, `/roadmap`), and final full-app QA.
  - `backend/` (FastAPI auth/session/OAuth, readiness/diagnostics/submissions/gaps/recommendations/profile APIs), `database/` (PostgreSQL schema & migrations), `ai-ml/` (models, datasets, training, inference, evaluation), and `infrastructure/` (sandbox VM execution).

## Completed Prior Milestones
- **Phase 0–1 (Merged in PR #1, `d34b9cb`):** Initial scaffold, `.agents/` discovery setup, `.gitignore` security hardening, `docs/development/agent-cooperation.md`.
- **Phase 2–3 Blueprint (Merged in PR #2, `6ab7f5c`):** Requirements (`docs/requirements/`), system/AI-ML/security/infra/DB/API architecture (`docs/architecture/`), ADRs (`ADR-0001`, `ADR-0002`), research (`docs/research/`), audits, commit policy, and Phase 3 technical blueprint.

## Technical Constraints & Known Issues
- **Lifecycle Commit Target:** BuildSetu targets **400+ meaningful Conventional Commits** over the product lifecycle (`commit-ledger.md`). Never create artificial commits to inflate the count; uncommitted work counts only once committed.
- **Logo Assets:** Only `frontend/public/assets/brand/ascendary-logo-reference.jpg` exists; transparent SVG exports (`ascendary-mark.svg`, `ascendary-logo.svg`) are pending from owner.
- **QA & Tooling:** Headless Edge (`puppeteer-core`) is used for automated browser QA. Antigravity is the active orchestrator; Roo Code is IDE-only; GSD, Ralph Loop, CodeRabbit CLIs, and Chrome `DevToolsActivePort` MCP are not available locally. Physical iOS/Android touch testing remains pending.
- **Hygiene:** `.gitignore` now excludes `*.tsbuildinfo` so incremental TypeScript build caches stay uncommitted.

## Next Action
Owner review of the approved pre-commit cleanup and updated commit sequence; wait for explicit authorization before staging, committing, pushing, or starting **Milestone 5 — Learning Workspace**.
