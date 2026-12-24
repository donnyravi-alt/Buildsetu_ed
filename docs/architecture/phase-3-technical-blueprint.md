# SkillBridge AI (BuildSetu) — Phase 3 Technical Blueprint

> **Status:** Phase 3 Implementation Blueprint (Ready for Owner Review — Zero Application Code Written)  
> **Approved Stack (`ADR-0002`):** React + Vite + TypeScript (`frontend/`), FastAPI + Python (`backend/`), PostgreSQL + `FOR UPDATE SKIP LOCKED` (`database/`), Pull-Based Dedicated Sandbox VM (`infrastructure/`), Independent `ai-ml/` Service.

---

## 1. End-to-End Execution & Data Flow

```mermaid
flowchart LR
    FE["React + Vite + TS (frontend/)"] -->|"HTTPS Cookie + X-CSRF-Token"| BE["FastAPI Backend (backend/)"]
    BE <-->|"SQLAlchemy / Alembic + SKIP LOCKED"| DB[("PostgreSQL (database/)")]
    BE -->|"Internal Bearer JWT (/v1/feedback)"| AI["AI Inference Service (ai-ml/inference/)"]
    SBX["Dedicated Sandbox VM Worker"] -->|"Pulls Jobs (mTLS / Signed Token)"| BE
    SBX -->|"--network=none, Pinned Digest"| PY["Python/DSA Ephemeral Container"]
    SBX -->|"Ephemeral Schema, statement_timeout=3s"| PG_SBX[("Sandbox PostgreSQL")]
```

---

## 2. Component-by-Component Implementation Blueprint

### A. Database Blueprint (`database/` — Milestone M3)
- **Tooling:** SQLAlchemy 2.x + Alembic forward-only migrations (`database/migrations/`).
- **Schema Groups:**
  1. **Identity:** `users`, `student_profiles` (atomic creation on `/api/v1/auth/register`).
  2. **Taxonomy & Content:** `skills` (`python`, `dsa`, `dbms`, `sql`), `topics`, `questions` (`mcq`, `python_code`, `sql_query`), `assessments`, `assessment_questions`.
  3. **Execution & Grading:** `assessment_attempts` (with `assessment_version`, `scoring_version`, `question_snapshot_json`), `attempt_answers`, `code_submissions`, `jobs` (`FOR UPDATE SKIP LOCKED`, `expires_at`, `idempotency_key`).
  4. **Learning & Readiness:** `skill_gaps`, `learning_modules`, `learning_recommendations`, `readiness_scores` (`latest_score`, `best_score`), `audit_logs`.
- **Seed Data:** Initial 4 skills, core topics, and pilot-ready diagnostic questions + synthetic SQL schemas.

### B. Backend Blueprint (`backend/` — Milestone M4)
- **Structure:** `backend/app/{api,core,services,repositories,schemas,main.py}` + `backend/tests/`.
- **Key Services:**
  - `auth_service.py`: Argon2id hashing, `HttpOnly` + `Secure` + `SameSite=Lax` cookies, CSRF double-submit token, transactional `users` + `student_profiles`.
  - `diagnostic_service.py`: Snapshot creation, `attempt_answers` persistence, deterministic weighted `rubric-v1` scoring (`docs/requirements/functional-requirements.md`), `skill_gaps` & `learning_recommendations` generation.
  - `submission_service.py`: `Idempotency-Key` check, `202 Accepted` job enqueueing, `readiness_scores` (`latest_score` & `best_score`) updates, hidden-test redaction.
  - `worker_api.py`: Authenticated internal endpoints for the pull-based Sandbox Worker (`claim`, `heartbeat`, `complete`).

### C. Dedicated Sandbox Worker Blueprint (`infrastructure/sandbox/` — Milestone M6)
- **Isolation:** Runs on a separate Sandbox VM; `backend/` has **zero** Docker socket access and **no DinD**.
- **Python/DSA Runner:** Pulls `code_verify` job → spawns pinned-digest `@sha256` container (`--network=none`, `--cap-drop=ALL`, `--read-only`, `16 MB tmpfs`, `256 MB` RAM, `1.0 vCPU`, `--pids-limit=32`, `5 s` timeout) → truncates stdout/stderr at `64 KB` in stream → posts deterministic `passed_tests`/`total_tests` back.
- **PostgreSQL SQL Runner:** Pulls `sql_verify` job → creates ephemeral schema/DB on Sandbox PostgreSQL as restricted `sandbox_student` role (`statement_timeout=3000ms`) → runs ordered or order-independent result-set comparison → drops ephemeral schema in `finally`.

### D. Frontend Blueprint (`frontend/` — Milestone M5)
- **Structure:** `frontend/src/{app,features/{auth,profile,diagnostic,learning,verify,readiness},components,services,hooks,types}` + `frontend/tests/`.
- **Key Flows:** Cookie + CSRF-aware `fetch`/TanStack Query client, Diagnostic Runner (resume via `GET /api/v1/diagnostics/attempts/{id}`), Code/SQL Submission + `GET /api/v1/jobs/{id}` polling (`2 s` backoff), and Readiness Dashboard (`latest_score` & `best_score` per skill).

### E. AI/ML Blueprint (`ai-ml/` — Milestone M6)
- **Phase A Scope:** Deterministic `rubric-v1` for `Diagnose`; optional `/v1/feedback` FastAPI service for non-authoritative hints with untrusted-data delimiters and `4 s` fallback.
- **Evaluation (`ai-ml/evaluation/`):** Adversarial prompt-injection suite (`0%` instruction compliance target) and JSON schema validation tests.

### F. Cross-Component Testing & CI (`tests/`, `.github/workflows/` — Milestones M7–M8)
- **Test Pyramid:** Unit tests (`backend/tests/`, `frontend/tests/`), API contract tests, sandbox-isolation negative tests (timeout/OOM/network-block/SQL-privilege denial), and Playwright E2E tests in `tests/`.
- **CI:** Ruff/mypy/pytest (backend), ESLint/TypeScript/Vitest (frontend), secret scan, and `pip-audit`/`npm audit`.

---

## 3. Readiness for Milestone Execution
- Every commit during M3–M9 must follow the **Conventional Commits** policy in `AGENTS.md` and be logged in `docs/development/commit-ledger.md`.
- **Next Gate:** Owner approval to commit/PR `docs/product-architecture` to `main` and begin Milestone M3 (`database/`).
