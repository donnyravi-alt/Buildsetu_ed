# SkillBridge AI (BuildSetu) — Phase 2.2 Technical Consistency Audit

> **Audit Date:** 2026-12-24  
> **Branch:** `docs/product-architecture`  
> **Auditor:** Antigravity (Principal Software Architect & Security Reviewer mode)  
> **Tools Actually Used:** Antigravity file inspection and cross-document trace analysis (`GSD`, `Ralph Loop`, `Roo Code`, and `CodeRabbit` were not invoked/unavailable).  
> **Scope:** Read-only technical audit of `AGENTS.md`, `MEMORY.md`, `docs/requirements/*`, `docs/architecture/*`, `docs/development/*`, and `docs/research/*` prior to Phase 3 blueprint approval.

---

## 1. Executive Decision

**DECISION: PASS (Phase 2.2 Findings Resolved — Ready for Phase 3 Blueprint Sign-Off)**

All Critical, High, Medium, and Low technical findings from the Phase 2.2 audit have been resolved across the architecture, database, API, security, AI/ML, and requirements documentation in alignment with the owner-approved `ADR-0002` stack (**React + Vite + TypeScript, FastAPI + Python, PostgreSQL + `FOR UPDATE SKIP LOCKED` queue, Dedicated pull-based Sandbox VM**).

> **Note:** Security controls are documented as an architectural baseline and have **not** been independently penetration-tested.

---

## 2. Resolution Tracking Table

| ID | Severity | Status | Verified Resolution |
| :--- | :--- | :--- | :--- |
| `P2.2-CRIT-01` | **Critical** | **Resolved** | Added `assessment_questions` and `attempt_answers` with FKs, unique constraints, indexes, and `question_snapshot_json` in `database-architecture.md`. |
| `P2.2-HIGH-01` | **High** | **Resolved** | Specified pull-based Sandbox VM worker, mTLS/signed token auth, no Docker socket on `backend/`, no DinD, pinned image digests, `64 KB` stream truncation, cgroups, expiry/reaper/retry, and VM vs. container boundaries in `security-architecture.md` & `infrastructure-architecture.md`. |
| `P2.2-HIGH-02` | **High** | **Resolved** | Locked SQL assessment to PostgreSQL ephemeral DB/schema inside Sandbox VM with restricted privileges, `3000ms` timeout, ordered vs. order-independent comparison rules, and explicit caveat in `security-architecture.md` & `functional-requirements.md`. |
| `P2.2-HIGH-03` | **High** | **Resolved** | Added `GET /api/v1/questions`, `GET /api/v1/diagnostics/attempts/{id}`, `Idempotency-Key`, job lifecycle/expiry/retention, and hidden-test redaction in `api-contracts.md`. |
| `P2.2-HIGH-04` | **High** | **Resolved** | Documented deterministic weighted scoring formula, partial credit, `latest_score` vs. `best_score`, `assessment_version`/`scoring_version` snapshots, and two worked examples in `functional-requirements.md` & `database-architecture.md`. |
| `P2.2-HIGH-05` | **High** | **Resolved** | Simplified Phase A to deterministic `rubric-v1` diagnosis + optional `/v1/feedback` hints (never overriding grades) with concrete JSON schemas in `ai-ml-architecture.md` & `api-contracts.md`. |
| `P2.2-MED-01` | **Medium** | **Resolved** | Documented PostgreSQL `FOR UPDATE SKIP LOCKED` job queue and worker concurrency in `backend-architecture.md` & `database-architecture.md`. |
| `P2.2-LOW-01` | **Low** | **Resolved** | Specified transactional `users` + `student_profiles` creation on `POST /api/v1/auth/register` in `backend-architecture.md` & `api-contracts.md`. |

---

## 2. Detailed Technical Findings

### Critical Findings

#### [P2.2-CRIT-01] Missing `assessment_questions` & `attempt_answers` Tables Break the End-to-End Assessment Flow
- **References:** `docs/architecture/database-architecture.md` (§2–3), `docs/requirements/functional-requirements.md` (`US-002`).
- **Technical Explanation (Verified Fact):** `questions` supports `question_type` (`mcq`, `python_code`, `sql_query`), and `assessments` defines diagnostic templates, yet:
  1. There is **no `assessment_questions` join table** linking which `questions` belong to an `assessment` (and in what order/weight).
  2. There is **no `attempt_answers` table** to persist student answers to `mcq`/DBMS conceptual questions (`code_submissions` only stores `python`/`sql` source code).
- **Impact:** The `Diagnose` flow (`Student → Assessment → Questions → Attempt → Skill Gap Report`) cannot persist or replay MCQ/DBMS responses in the current schema.
- **Recommended Correction:** Add `assessment_questions (assessment_id, question_id, weight, display_order)` and `attempt_answers (id, attempt_id, question_id, selected_option, is_correct, answered_at)` to `database-architecture.md`.

---

### High Findings

#### [P2.2-HIGH-01] Sandbox Runner Deployment & Docker-Socket Boundary Risk
- **References:** `docs/architecture/security-architecture.md` (§3), `docs/architecture/infrastructure-architecture.md` (§2–4).
- **Technical Explanation:**
  1. `infrastructure-architecture.md` recommends Managed Containers (Cloud Run / ECS / Fly.io) + a Dedicated Sandbox VM, but does not specify **how `backend/` triggers sandbox runs**. Mounting `/var/run/docker.sock` into `backend/` would give a compromised backend root-equivalent host access, and serverless platforms (like Cloud Run) do not support Docker-in-Docker.
  2. `backend/` stdout/stderr handling is not bounded *at the stream reader*—a submission printing infinite output could exhaust `backend/` memory if not truncated inside the sandbox runner before transport.
  3. Container base image integrity (pinned immutable `sha256` digest, minimal offline Python stdlib/allowed-packages list) is unspecified.
- **Recommended Correction:** Require `backend/` to enqueue jobs into PostgreSQL (or a queue) polled by an isolated **Sandbox Worker VM** over a private pull-only boundary (zero Docker socket exposure to `backend/`), truncate stdout/stderr at `64 KB` inside the runner, and pin sandbox image digests.

#### [P2.2-HIGH-02] SQL Sandbox Dialect Parity & Dangerous Function Restrictions Unspecified
- **References:** `docs/architecture/security-architecture.md` (§3.4), `docs/architecture/database-architecture.md` (§5).
- **Technical Explanation:** `database-architecture.md` notes SQLite for ephemeral SQL verification while `postgresql` is the primary DB. SQLite and PostgreSQL differ in SQL syntax (e.g., `ILIKE`, date functions, `STRING_AGG`), and SQLite allows `ATTACH DATABASE` or `load_extension()` unless explicitly disabled (`authorizer` / compile flags).
- **Recommended Correction:** Lock the SQL sandbox engine (preferring ephemeral PostgreSQL schemas for dialect parity, or explicitly disabling `ATTACH`/extensions in SQLite) and define deterministic SQL result-set validation rules (row-order sensitivity for `ORDER BY` vs. unordered set comparison, column alias matching, and float precision).

#### [P2.2-HIGH-03] Missing Diagnostic-Fetch, Question-List & Idempotency Contracts in `api-contracts.md`
- **References:** `docs/architecture/api-contracts.md` (§2–3).
- **Technical Explanation:**
  1. A student can start an attempt (`POST /api/v1/diagnostics/attempts`), but there is **no `GET /api/v1/diagnostics/attempts/{id}`** to fetch the attempt's questions or resume an `in_progress` session, and **no `GET /api/v1/questions`** endpoint for standalone `Verify` practice.
  2. `POST /api/v1/submissions` and `POST /api/v1/diagnostics/attempts/{id}/submit` lack `Idempotency-Key` support, risking duplicate sandbox jobs on client retries.
  3. `jobs.resource_id` in `database-architecture.md` is polymorphic without a foreign key, and `GET /api/v1/jobs/{id}` lacks polling interval/TTL guidance.
- **Recommended Correction:** Add `GET /api/v1/diagnostics/attempts/{id}` and `GET /api/v1/questions` (stripping `test_spec_json` hidden tests), require `Idempotency-Key` on async `POST` endpoints, and create `student_profiles` atomically during `POST /api/v1/auth/register`.

#### [P2.2-HIGH-04] Undefined Scoring Formula, Partial Credit, Hidden-Test Protection & Duplicate-Attempt Policy
- **References:** `docs/architecture/database-architecture.md` (§2), `docs/requirements/functional-requirements.md` (`US-002`, `US-004`, `US-005`).
- **Technical Explanation:** The assessment engine lacks explicit rules for:
  1. How `passed_tests / total_tests` maps to `readiness_scores` (binary pass vs. partial credit).
  2. How duplicate submissions or repeated diagnostic attempts update `readiness_scores` (latest vs. best vs. weighted).
  3. Guaranteeing hidden test cases in `questions.test_spec_json` are **never** serialized to `frontend/` API responses.
  4. Snapshotting `assessment_version` on `assessment_attempts` for reproducibility if questions change.
- **Recommended Correction:** Document the exact scoring formula, hidden-test redaction rule, duplicate-attempt policy, and `assessment_version` snapshot in `functional-requirements.md` and `database-architecture.md`.

#### [P2.2-HIGH-05] AI/ML Necessity & Concrete `/v1/diagnose` / `/v1/feedback` Schemas
- **References:** `docs/architecture/ai-ml-architecture.md` (§2–4), `docs/architecture/api-contracts.md` (§4).
- **Technical Explanation:** For a 4-skill diagnostic with a `30–50` student pilot, training a custom ML model for `/v1/diagnose` is unnecessary complexity—a deterministic weighted rubric can compute `skill_gaps` immediately, while an LLM (if used) adds value primarily for `/v1/feedback` explanations. Furthermore, `/v1/diagnose` and `/v1/feedback` lack explicit JSON request/response schemas.
- **Recommended Correction:** Adopt a **deterministic rubric engine** for MVP Phase A `/v1/diagnose` gap calculation (reserving ML/IRT for post-pilot when attempt data exists) and define concrete JSON schemas for `/v1/feedback` with strict character/token bounds.

---

### Medium & Low Findings

#### [P2.2-MED-01] Worker Queue Broker Choice Not Specified for Pilot
- **References:** `docs/architecture/backend-architecture.md` (§3), `docs/architecture/infrastructure-architecture.md` (§4).
- **Issue:** `backend-architecture.md` leaves the queue broker `TBD` (Celery/ARQ/BullMQ). Adding Redis + Celery for a 30–50 student pilot introduces extra managed infrastructure.
- **Recommended Correction:** Recommend **PostgreSQL-backed job polling (`SELECT ... FOR UPDATE SKIP LOCKED` on `jobs`)** for the pilot/MVP to eliminate Redis operational overhead until concurrency demands it.

#### [P2.2-LOW-01] `auth/register` vs. `student_profiles` Lifecycle Coupling
- **References:** `docs/architecture/api-contracts.md` (§3), `docs/architecture/database-architecture.md` (§2).
- **Issue:** `POST /api/v1/auth/register` creates a `users` row while `code_submissions` / `assessment_attempts` reference `student_profiles.id`. If a student skips `PUT /api/v1/profile`, subsequent FK inserts fail.
- **Recommended Correction:** Create an empty/default `student_profiles` row atomically inside the `POST /api/v1/auth/register` transaction.

---

## 3. Security Risks Requiring Resolution Before Public Deployment

1. **Sandbox Escape / Host Access:** Must use a dedicated **Sandbox Worker VM** (pull-based job execution, zero Docker socket on `backend/`), and upgrade from standard Docker containers to **gVisor or Firecracker microVMs** before opening to untrusted public traffic.
2. **SQL Sandbox Isolation:** Must never share the production PostgreSQL instance/credentials with student SQL execution; disable file/network/extension functions.
3. **Hidden Test & Prompt-Injection Leakage:** Strip hidden test specs at the API serialization layer and enforce untrusted-data delimiters on any LLM feedback call.

---

## 4. Architecture Decisions Requiring Owner Approval

1. **ADR-0002 Stack Sign-Off:** React + Vite (TS) + FastAPI (Python) + PostgreSQL + PostgreSQL `SKIP LOCKED` job queue + Managed Containers + Dedicated Sandbox VM.
2. **Assessment Scoring & SQL Dialect Policy:** Confirm partial-credit vs. binary grading, latest-vs-best score policy, and PostgreSQL-vs-SQLite for the SQL sandbox.
3. **MVP AI Simplification:** Confirm deterministic rubric scoring for Phase A `Diagnose` (with AI reserved for optional `/v1/feedback` hints) until pilot data justifies ML training.

---

## 5. Readiness Decision for Phase 3

**READY for Phase 3 Technical Blueprint & Owner Approval** (pending pre-build pilot execution or explicit owner waiver to start Milestone M3 `database/`).
