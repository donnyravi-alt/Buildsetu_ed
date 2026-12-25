# BuildSetu / ASCENDARY — Project Context & Onboarding

> **Purpose:** Portable, tool-independent onboarding reference so any developer or AI assistant (across any account) can immediately understand BuildSetu and **ASCENDARY** *(formerly SkillBridge AI)* from repository files alone.

---

## 1. What Is BuildSetu & ASCENDARY?
- **BuildSetu** is the GitHub repository and engineering workspace (`https://github.com/donnyravi-alt/Buildsetu_ed`).
- **ASCENDARY** *(rebranded from SkillBridge AI; philosophy: `DISCOVER → DEVELOP → DEMONSTRATE → RISE`)* is the official product being built inside BuildSetu: an intelligent technical skill-development platform for **Indian CSE/IT college students**, starting with **Python, DSA, DBMS, and SQL**.

## 2. Problem Being Solved
- Macro reports (Mercer | Mettl India's Graduate Skill Index 2025: 42.6% overall graduate readiness; Wheebox India Skills Report: ~66%–68%+ IT/CS domain threshold on WNET/G.E.T.) indicate a persistent gap between degree completion and practical job readiness.
- Existing tools are fragmented across self-study practice (LeetCode, GeeksforGeeks), paid cohorts (GUVI, Scaler, Coding Ninjas, NxtWave), B2B screening (HackerRank, CodeSignal, Mercer Mettl, SHL, HackerEarth, TestGorilla), and unverified internship portals (Internshala).
- **Important Research Caveat:** Primary student interviews, recruiter interviews, and the 2-week pilot (`docs/research/user-research-plan.md`) have **not yet been executed**; market demand remains a hypothesis pending validation.

## 3. Product Workflow & MVP Scope
- **Public Brand Philosophy:** `DISCOVER → DEVELOP → DEMONSTRATE → RISE`.
- **Internal Product Workflow:** `1. Diagnose → 2. Learn → 3. Verify → 4. Match → 5. Improve`.
- **Approved MVP Components:** Student profiles, AI assessment, gap analysis, personalized learning, practical coding verification, readiness dashboard, and internship matching (prioritized as Phase A: `Diagnose → Learn → Verify`, followed by Phase B: `Match → Improve` once verification trust is established).

## 4. Current Development Stage
- **Phase:** `FRONTEND DEVELOPMENT` (`feature/frontend`, branched from `main` at `6ab7f5c`).
- **Completed:** Documentation & Phase 3 Blueprint merged into `main` (PR #2); `frontend/` React + Vite + TS + Tailwind landing page, `AscendaryLogo`, and `DashboardShell` placeholder implemented and passing `typecheck`, `lint`, `test` (`4/4`), and `build`.
- **Current Task:** **Stage 1 — Standalone Cinematic Introduction Video Production** (two-stage approval workflow: produce standalone MP4 + WebP poster for human review before any landing-page integration).
- **Backend / Database / AI-ML:** Scaffolds preserved; implementation pending Milestones M3–M6.

## 5. Repository Structure
- `AGENTS.md` — Master AI assistant rules & 300+ commit policy.
- `MEMORY.md` — Concise persistent project state, phase & decisions.
- `.agents/` — Active Antigravity rules (`component-boundaries.md`) and skills (`repo-hygiene/SKILL.md`).
- `docs/project/` — Onboarding (`PROJECT_CONTEXT.md`), live state (`DEVELOPMENT_STATE.md`), and `ACCOUNT_MIGRATION_GUIDE.md`.
- `docs/requirements/` — Product, roles/journeys, functional, and non-functional requirements.
- `docs/architecture/` — System, frontend, backend, database, AI/ML, security, infrastructure, API contracts, Phase 3 blueprint, and `decisions/` (ADRs).
- `docs/research/` — Competitor analysis, problem/market validation, MVP differentiation, user research plan, sources, and quality audit.
- `docs/development/` — Agent cooperation guide, 9-milestone roadmap, commit ledger, and review reports.
- `frontend/` — Active React + Vite + TypeScript implementation.
- `backend/`, `ai-ml/`, `database/`, `infrastructure/`, `tests/` — Separated scaffolds ready for M3–M9.

## 6. How Development Should Proceed
1. Read `AGENTS.md`, `MEMORY.md`, and `docs/project/DEVELOPMENT_STATE.md`.
2. Complete Stage 1 standalone intro video and obtain explicit user approval before Stage 2 integration.
3. Complete mobile viewport QA and transparent SVG logo integration on `feature/frontend`.
4. Proceed to Milestones `M3` (`database/`) → `M9` (`docs/development/implementation-roadmap.md`) on dedicated feature branches.
