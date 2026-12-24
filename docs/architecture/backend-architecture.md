# SkillBridge AI (BuildSetu) — Backend Architecture

> **Status:** Approved FastAPI + PostgreSQL Queue Blueprint (`ADR-0002` — Phase 2.2 Resolution)

---

## 1. Responsibilities (`backend/`)
- **Framework:** **FastAPI + Python** exposing `/api/v1/...` JSON endpoints.
- **Auth & Transactional Registration (`P2.2-LOW-01`):** `POST /api/v1/auth/register` creates both `users` and `student_profiles` rows atomically in a single PostgreSQL transaction, preventing orphaned student accounts.
- **Deterministic Diagnostic & Readiness Scoring:** Executes the Phase A rubric engine (`docs/requirements/functional-requirements.md`) inside `backend/` services and persists `attempt_answers`, `skill_gaps`, `learning_recommendations`, and `readiness_scores`.
- **Sandbox Job Orchestration (`P2.2-MED-01`):** Enqueues `code_submissions` + `jobs` rows inside PostgreSQL. Pull-based Sandbox Workers claim jobs using `SELECT ... FOR UPDATE SKIP LOCKED`, enforcing concurrency limits (`max_concurrent_jobs` per worker) and `idempotency_key` deduplication.
- **Optional AI Hinting:** Calls `ai-ml/inference/` (`/v1/feedback`) asynchronously or with a strict timeout; AI failures never block deterministic grading.

---

## 2. Layered Structure

```text
backend/
├── app/
│   ├── api/            # FastAPI routers, Pydantic schemas, cookie/CSRF + RBAC dependencies
│   ├── core/           # Settings, Argon2id/cookie security, logging, rate limiting, error handlers
│   ├── services/       # Diagnostic rubric, scoring, learning assignment, job orchestration
│   ├── repositories/   # SQLAlchemy / asyncpg PostgreSQL repositories
│   └── main.py         # FastAPI app bootstrap & /api/v1/health
└── tests/              # Unit, API integration, and contract tests
```

---

## 3. PostgreSQL Queue & Worker Concurrency (`P2.2-MED-01`)
1. `POST /api/v1/submissions` checks `(user_id, idempotency_key)`; if present, returns the existing `job_id`. Otherwise inserts `code_submissions` + `jobs (status='queued', expires_at=now()+5m)` in one transaction and returns `202 Accepted`.
2. Sandbox Workers poll via internal authenticated worker endpoint (or scoped queue connection) using `SELECT id FROM jobs WHERE status = 'queued' AND expires_at > now() ORDER BY created_at LIMIT 1 FOR UPDATE SKIP LOCKED`.
3. Workers mark `status='running'`, execute within container/SQL bounds, and atomically update `code_submissions`, `attempt_answers` (if linked), `readiness_scores`, and `jobs (status='completed')`.
4. **No Docker Socket:** `backend/` never mounts `/var/run/docker.sock`.
