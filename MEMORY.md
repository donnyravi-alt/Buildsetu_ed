# BuildSetu Project Memory

Concise persistent project context for AI coding agents and human contributors.

## Project Identity & Stage
- **Repository / Project:** BuildSetu (`https://github.com/donnyravi-alt/Buildsetu_ed`)
- **Official Product & Brand:** **ASCENDARY** *(rebranded from SkillBridge AI on 2026-12-24; philosophy: `DISCOVER → DEVELOP → DEMONSTRATE → RISE`)*
- **Current Phase:** `FRONTEND COMPLETE (PHASE 2 VISUAL REFINEMENT & QA COMPLETE — READY FOR BACKEND INTEGRATION)`
- **Current Milestone:** `MILESTONES M1–M9 + PHASE 2 STAGES 1–6 COMPLETE — BACKEND IMPLEMENTATION NOT STARTED`
- **Current Branch:** `feature/frontend` (baseline checkpoint `6158443e8a1c565dbe2651f0d857e5163b581ec0`, branched from `main` at `6ab7f5c`)

## Approved Decisions
- **Target Audience & Initial Skills:** CSE/IT college students; Python, DSA, DBMS, SQL.
- **Product Workflow:** `1. Diagnose → 2. Learn → 3. Verify → 4. Match → 5. Improve` (public-facing brand philosophy: `DISCOVER → DEVELOP → DEMONSTRATE → RISE`).
- **MVP Scope:** Student profiles, AI assessment, gap analysis, personalized learning, practical coding verification, internship matching (Phase B after verification trust), and readiness dashboard.
- **Tech Stack (`ADR-0002` — Accepted 2026-12-24):** React + Vite + TypeScript (`frontend/`), Tailwind CSS, React Router, TanStack Query, React Hook Form, Zod, Lucide React; FastAPI + Python (`backend/`); PostgreSQL (`database/` + `FOR UPDATE SKIP LOCKED` pilot job queue); Managed Containers + Dedicated pull-based Sandbox VM (`infrastructure/`).
- **Architecture:** Strict 5-domain separation (`frontend/`, `backend/`, `ai-ml/`, `database/`, `infrastructure/`) and 5-subcomponent `ai-ml/` separation (`models/`, `datasets/`, `training/`, `inference/`, `evaluation/`) per `ADR-0001`.
- **Phase A AI/ML Simplification:** Deterministic rubric engine for `Diagnose` gap calculation; optional AI `/v1/feedback` hints only (never overrides deterministic grades).
- **Theme Policy:** Light-first workspace (`#F7F5EF`) with forest-green shell (`#102E26` / `#153D32`) plus app-wide Light / Dark / System theme support via RGB CSS custom properties (`tokens.css`) and root `ThemeProvider` (`ascendary-theme` preference key). Auth pages preserve ASCENDARY’s deep-forest visual atmosphere across themes.

## Implemented vs. Planned Status
- **Implemented (Frontend on `feature/frontend`):**
  - **Committed (`4f6b189`):** Frozen ASCENDARY landing page (`/`), scroll-driven sticky cinematic intro video & web assets, design tokens, `AscendaryLogo`, and rebranding.
  - **Milestones M1–M9 (Committed in `6158443`):** Complete Student Dashboard (`M4`), Learning Workspace (`M5`), Assessment Workspace & Coding Editor (`M6`), Skill Intelligence Centre (`M7`), Supporting Pages (`/roadmap`, `/progress`, `/achievements`, `/profile`, `/settings`) (`M8`), route-level lazy code splitting & `RouteNotFound` (`M9`), plus temporary double-gated `features/dev-preview/`.
  - **Phase 2 Visual Refinement & Release Readiness (Stages 1–6):** Semantic Light/Dark/System RGB design tokens (`tokens.css`, `tailwind.config.js`), root `ThemeProvider` + anti-FOUC `index.html` script + `ThemeToggle`, `40/40` WCAG 2.1 AA contrast verification, refined Principal (`Stage 3`) and Supporting (`Stage 4`) pages with temporary CSS compatibility bridge removed, `h-8` (`32px`) / `11px` floor consistency (`Stage 5`), semantic `<h1>` on all nested fallback/not-found routes (`Stage 6`), and Stage 1–6 docs (`VISUAL_REFINEMENT_AUDIT.md`, `VISUAL_REFINEMENT_STAGE_2..5_REPORT.md`, `FRONTEND_COMPLETION_REPORT.md`, `BACKEND_INTEGRATION_HANDOVER.md`, `FINAL_GIT_REVIEW.md`).
  - **Current Verified Checks:** `typecheck` PASS (`0` errors), `lint` PASS (`0` errors/warnings), Vitest **`90/90` across `11` files**, production `build` PASS (`1,789` modules, `0` preview strings/chunks), and `33/33` routes verified in headless Edge QA (`0` overflows, `0` console errors).
- **Planned / Not Started:**
  - `backend/` (FastAPI auth/session/CSRF/OAuth, profile, readiness, diagnostics/submissions, gaps/recommendations APIs), `database/` (PostgreSQL schema & migrations), `ai-ml/` (models, datasets, training, inference, evaluation), and `infrastructure/` (pull-based sandbox VM execution). Implementation has not started.

## Completed Prior Milestones
- **Phase 0–1 (Merged in PR #1, `d34b9cb`):** Initial scaffold, `.agents/` discovery setup, `.gitignore` security hardening, `docs/development/agent-cooperation.md`.
- **Phase 2–3 Blueprint (Merged in PR #2, `6ab7f5c`):** Requirements (`docs/requirements/`), system/AI-ML/security/infra/DB/API architecture (`docs/architecture/`), ADRs (`ADR-0001`, `ADR-0002`), research (`docs/research/`), audits, commit policy, and Phase 3 technical blueprint.

## Technical Constraints & Known Issues
- **Lifecycle Commit Target:** BuildSetu targets **400+ meaningful Conventional Commits** over the product lifecycle (`commit-ledger.md`). Never create artificial commits to inflate the count; uncommitted work counts only once committed.
- **Logo Assets:** Only `frontend/public/assets/brand/ascendary-logo-reference.jpg` exists; transparent SVG exports (`ascendary-mark.svg`, `ascendary-logo.svg`) are pending from owner.
- **QA & Tooling:** Headless Edge (`puppeteer-core`) is used for automated browser QA. Antigravity is the active orchestrator; Roo Code is IDE-only; GSD, Ralph Loop, CodeRabbit CLIs, and Chrome `DevToolsActivePort` MCP are not available locally. Physical iOS/Android touch testing remains pending.
- **Hygiene:** `.gitignore` now excludes `*.tsbuildinfo` so incremental TypeScript build caches stay uncommitted.

## Next Action
Phase 2 Stages 1–6 consolidated commit on `feature/frontend` per owner authorization; await explicit push approval before pushing to GitHub or starting backend implementation.
