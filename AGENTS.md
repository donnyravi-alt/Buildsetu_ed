# Agent Instructions — BuildSetu (ASCENDARY)

## 1. Project Identity & Objectives
- **Repository / Project:** BuildSetu
- **Official Product & Brand:** **ASCENDARY** *(rebranded from SkillBridge AI; historical architecture/research docs retain SkillBridge AI as a superseded brand reference)*
- **Brand Philosophy:** `DISCOVER → DEVELOP → DEMONSTRATE → RISE`
- **Target Audience:** CSE/IT college students (initial focus: Python, DSA, DBMS, SQL).
- **Approved Product Workflow:** `1. Diagnose → 2. Learn → 3. Verify → 4. Match → 5. Improve`.
- **Approved MVP Scope:** Student profiles, AI assessment, gap analysis, personalized learning, practical coding verification, internship matching (deferred to Phase B after verification trust is established), and a readiness dashboard.
- **Explicit Exclusions (MVP):** Live 1-on-1 video mentoring, full multi-file cloud IDEs, mass-recruiter aptitude/verbal prep, additional languages beyond Python/SQL/DSA/DBMS, and full B2B ATS suites.

## 2. Before Making Changes
- Read `README.md`, `MEMORY.md`, `docs/project/PROJECT_CONTEXT.md`, `docs/project/DEVELOPMENT_STATE.md`, and relevant files under `docs/requirements/`, `docs/architecture/`, `docs/research/`, and `docs/development/`.
- Inspect existing code and configuration before proposing replacements.
- Confirm the current Git branch (`git branch --show-current`) and working-tree status (`git status`).
- Summarize the plan before making broad or cross-component changes.

## 3. Architecture & Coding Standards
- Respect the five-domain modular separation: `frontend/`, `backend/`, `ai-ml/`, `database/`, and `infrastructure/`.
- Keep `ai-ml/` subcomponents separated: `models/`, `datasets/`, `training/`, `inference/`, and `evaluation/`.
- Never mix AI/ML training or raw model code into `backend/` application logic; integrate via explicit `AI_SERVICE_URL` contracts (`docs/architecture/api-contracts.md`).
- Prefer small, testable, well-documented changes over large rewrites.
- Do not invent environment variables, API contracts, product requirements, or research statistics; flag missing decisions.

## 4. Security Rules
- Never commit `.env`, credentials, access tokens, private datasets, model weights, or personal account information.
- Validate all inputs at API and inference boundaries; never expose internal stack traces in production responses.
- Keep `ai-ml/inference/` private to internal networks behind backend service auth.

## 5. Testing & Verification Requirements
- Add or update unit, integration, and contract tests for any behavior changes.
- Run `git diff --check` and relevant component tests/linters before recommending a commit.
- Update documentation (`MEMORY.md`, ADRs, `docs/`) when interfaces, setup steps, or architecture decisions change.

## 6. Git Workflow & Engineering Commit Policy
- **Never** develop directly on `main`; use descriptive branches (`feature/<name>`, `fix/<name>`, `chore/<name>`, `docs/<name>`).
- **Never** force-push, reset, or rewrite existing shared Git history, and never push, merge, or create PRs without explicit owner approval.
- **300+ Meaningful Commits Target:** BuildSetu targets at least **300 meaningful Git commits** over its complete development lifecycle. Engineering quality, reproducibility, and working software always take priority over commit count.
  - Every commit must represent a genuine, logically coherent engineering change using **Conventional Commits** (`feat(...)`, `fix(...)`, `test(...)`, `docs(...)`, `chore(...)`, `refactor(...)`, `ci(...)`).
  - Keep commits focused, independently understandable, and reviewable; include relevant tests with implementation changes.
  - Maintain traceability between requirements, ADRs, implementation, and tests.
  - **Prohibited:** Empty commits, duplicate commits, artificial changes, misleading history, or splitting a single trivial change to inflate commit count.
  - **Uncommitted Work Rule:** Existing uncommitted documentation work counts toward the 300-commit target **only when it is actually committed**.
  - **Commit Ledger:** Maintain `docs/development/commit-ledger.md` recording milestones, commit hashes, scope, and validation status, and report actual commit counts at milestone reviews.

## 7. Agent Cooperation & Tool Ownership
- **Antigravity:** Main project orchestrator, architecture consistency, context maintenance.
- **GSD:** Milestone planning and task decomposition (use only when installed/available).
- **Roo Code:** Scoped engineering implementation (installed locally as `rooveterinaryinc.roo-cline-3.54.0`; no repo config yet).
- **Ralph Loop:** Controlled iterative implementation and test verification loops with explicit exit criteria (use only when installed/available).
- **CodeRabbit:** Independent code and pull-request review (GitHub App status unverified locally).
- **Conflict Prevention:** Never allow two agents to edit the same files simultaneously; use isolated Git branches/worktrees for parallel work. See `docs/development/agent-cooperation.md`.

## 8. Definition of Done
- Changes match the approved scope and phase.
- Relevant tests and checks pass, or failures/limitations are explicitly documented.
- No secrets or unintended files are included.
- Documentation and `docs/project/DEVELOPMENT_STATE.md` are updated where necessary.
- A concise summary lists changed files, checks run, and remaining risks.
