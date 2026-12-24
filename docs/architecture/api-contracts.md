# SkillBridge AI (BuildSetu) — API Contracts

> **Status:** Updated Domain Contracts (`ADR-0002` — Phase 2.2 Resolution)

---

## 1. Conventions, Auth & Idempotency
- **Protocol:** HTTPS + JSON (`Content-Type: application/json`), `X-Request-ID` correlation.
- **Auth & CSRF:** `HttpOnly`, `Secure`, `SameSite=Lax` session cookies + `X-CSRF-Token` on mutating requests.
- **Idempotency (`P2.2-HIGH-03`):** `POST /api/v1/submissions` and `POST /api/v1/diagnostics/attempts/{id}/submit` accept an `Idempotency-Key` header (UUID). Repeated requests with the same `(user_id, Idempotency-Key)` return the original `submission_id`/`job_id` without creating duplicate jobs.
- **Hidden Test Redaction:** `GET /api/v1/questions`, `GET /api/v1/diagnostics/attempts/{id}`, and `GET /api/v1/submissions/{id}` **never** expose hidden test cases or expected hidden outputs from `test_spec_json`.
- **Standard Error Envelope:** `{ "error": { "code", "message", "request_id" } }` (`400`, `401`, `403`, `404`, `409`, `413`, `422`, `429`, `500`, `503`).

---

## 2. Backend Endpoints (`API_BASE_URL`)

| Method | Path | Role | Sync / Async | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/health` | Public | Sync (`200`) | Liveness/readiness check |
| `POST` | `/api/v1/auth/register` | Public | Sync (`201`) | Atomically create `users` + `student_profiles` |
| `POST` | `/api/v1/auth/login` | Public | Sync (`200`) | Authenticate & set `HttpOnly` cookie + CSRF |
| `POST` | `/api/v1/auth/logout` | Authenticated | Sync (`200`) | Revoke session & clear cookie |
| `GET` | `/api/v1/auth/me` | Authenticated | Sync (`200`) | Current user & `student_profile` |
| `PUT` | `/api/v1/profile` | `student` | Sync (`200`) | Update `student_profiles` |
| `GET` | `/api/v1/questions` | `student` | Sync (`200`) | List active Python/DSA/DBMS/SQL questions (filter by `skill`, `topic`, `question_type`; hidden tests stripped) |
| `POST` | `/api/v1/diagnostics/attempts` | `student` | Sync (`201`) | Start diagnostic; snapshots `assessment_version`, `scoring_version`, `question_snapshot_json` |
| `GET` | `/api/v1/diagnostics/attempts/{id}` | `student` (Owner) | Sync (`200`) | Fetch attempt status, snapshotted questions, saved `attempt_answers`, and score |
| `POST` | `/api/v1/diagnostics/attempts/{id}/submit` | `student` (Owner) | Sync (`200`) / Async (`202`) | Grade MCQ answers + link code submissions; compute `skill_gaps` & `learning_recommendations` |
| `GET` | `/api/v1/gaps` | `student` | Sync (`200`) | List diagnosed `skill_gaps` |
| `GET` | `/api/v1/learning/recommendations` | `student` | Sync (`200`) | List `learning_recommendations` |
| `PATCH` | `/api/v1/learning/recommendations/{id}` | `student` (Owner) | Sync (`200`) | Update module progress (`in_progress` / `completed`) |
| `POST` | `/api/v1/submissions` | `student` | Async (`202`) | Enqueue Python/DSA or SQL `code_submissions` + `jobs` (supports `Idempotency-Key`) |
| `GET` | `/api/v1/submissions/{id}` | `student` (Owner) | Sync (`200`) | Return deterministic pass/fail, `passed_tests`/`total_tests`, truncated output, optional AI hint |
| `GET` | `/api/v1/jobs/{id}` | Authenticated (Owner) | Sync (`200`) | Poll job status (`queued`/`running`/`completed`/`failed`/`expired`); includes `Retry-After: 2` while active |
| `GET` | `/api/v1/readiness` | `student` | Sync (`200`) | Return `latest_score` & `best_score` overall and per-skill (`Python`, `DSA`, `DBMS`, `SQL`) |

### Job Lifecycle, Expiry & Retention
- `queued` → `running` → `completed` | `failed` | `expired` (TTL: `5 min` if unclaimed).
- Completed `jobs` metadata retained for `30 days`; `code_submissions` retained per student history policy.

---

## 3. Internal AI/ML Service Contracts (`AI_SERVICE_URL` — `P2.2-HIGH-05`)

Authenticated via internal Bearer service JWT.

### `POST /v1/diagnose` (Rubric/Diagnostic Assist — Phase A Deterministic Primary)
- **Request JSON:**
```json
{
  "request_id": "req_01J...",
  "attempt_id": "att_01J...",
  "scoring_version": "rubric-v1",
  "topic_scores": [
    { "topic_id": "top_sql_joins", "skill": "sql", "score": 35.0, "max_score": 100.0 }
  ]
}
```
- **Response JSON (`200`):**
```json
{
  "request_id": "req_01J...",
  "model_version": "rubric-v1",
  "gaps": [
    { "topic_id": "top_sql_joins", "severity": "high", "deficit": 35.0, "priority_rank": 1 }
  ]
}
```

### `POST /v1/feedback` (Optional Non-Authoritative Hints)
- **Request JSON:**
```json
{
  "request_id": "req_01J...",
  "language": "python",
  "question_prompt": "Two Sum...",
  "untrusted_student_code": "def solve(nums, target): ...",
  "deterministic_summary": { "passed_tests": 2, "total_tests": 5, "error_type": "IndexError" }
}
```
- **Response JSON (`200`):**
```json
{
  "request_id": "req_01J...",
  "model_version": "feedback-v1",
  "hint": "Check loop bounds when indexing adjacent elements.",
  "override_grade": false
}
```
