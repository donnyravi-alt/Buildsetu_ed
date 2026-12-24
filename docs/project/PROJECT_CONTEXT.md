# BuildSetu / SkillBridge AI — Project Context & Onboarding

> **Purpose:** Portable, tool-independent onboarding reference so any developer or AI assistant (across any account) can immediately understand BuildSetu and SkillBridge AI from repository files alone.

---

## 1. What Is BuildSetu & SkillBridge AI?
- **BuildSetu** is the GitHub repository and engineering workspace (`https://github.com/donnyravi-alt/Buildsetu_ed`).
- **SkillBridge AI** is the product being built inside BuildSetu: an AI-assisted career-readiness platform for **Indian CSE/IT college students**, starting with **Python, DSA, DBMS, and SQL**.

## 2. Problem Being Solved
- Macro reports (Mercer | Mettl India's Graduate Skill Index 2025: 42.6% overall graduate readiness; Wheebox India Skills Report: ~66%–68%+ IT/CS domain threshold on WNET/G.E.T.) indicate a persistent gap between degree completion and practical job readiness.
- Existing tools are fragmented across self-study practice (LeetCode, GeeksforGeeks), paid cohorts (GUVI, Scaler, Coding Ninjas, NxtWave), B2B screening (HackerRank, CodeSignal, Mercer Mettl, SHL, HackerEarth, TestGorilla), and unverified internship portals (Internshala).
- **Important Research Caveat:** Primary student interviews, recruiter interviews, and the 2-week pilot (`docs/research/user-research-plan.md`) have **not yet been executed**; market demand remains a hypothesis pending validation.

## 3. Product Workflow & MVP Scope
- **Approved Workflow:** `1. Diagnose → 2. Learn → 3. Verify → 4. Match → 5. Improve`.
- **Approved MVP Components:** Student profiles, AI assessment, gap analysis, personalized learning, practical coding verification, readiness dashboard, and internship matching (prioritized as Phase A: `Diagnose → Learn → Verify`, followed by Phase B: `Match → Improve` once verification trust is established).

## 4. Current Development Stage
- **Stage:** Phase 2 / 2.1 Complete (Architecture Planning, Research, and Account-Migration Portability).
- **Implementation Status:** Zero application code written yet (intentional — awaiting pilot validation and tech-stack approval).

## 5. Repository Structure
- `AGENTS.md` — Master AI assistant rules.
- `MEMORY.md` — Concise persistent project state & decisions.
- `.agents/` — Active Antigravity rules (`component-boundaries.md`) and skills (`repo-hygiene/SKILL.md`).
- `docs/project/` — Onboarding (`PROJECT_CONTEXT.md`), live state (`DEVELOPMENT_STATE.md`), and `ACCOUNT_MIGRATION_GUIDE.md`.
- `docs/requirements/` — Product, roles/journeys, functional, and non-functional requirements.
- `docs/architecture/` — System, frontend, backend, database, AI/ML, security, infrastructure, API contracts, and `decisions/` (ADRs).
- `docs/research/` — Competitor analysis, problem/market validation, MVP differentiation, user research plan, sources, and quality audit.
- `docs/development/` — Agent cooperation guide and 9-milestone implementation roadmap.
- `frontend/`, `backend/`, `ai-ml/`, `database/`, `infrastructure/`, `tests/` — Clean, separated component scaffolds ready for M3–M9.

## 6. How Development Should Proceed
1. Read `AGENTS.md`, `MEMORY.md`, and `docs/project/DEVELOPMENT_STATE.md`.
2. Finalize/PR `docs/product-architecture` to `main`.
3. Run the pre-build validation pilot (`docs/research/user-research-plan.md`).
4. Approve technology stack (`ADR-0002`) and update `MEMORY.md`.
5. Execute Milestones `M3` → `M9` (`docs/development/implementation-roadmap.md`) on dedicated feature branches.
