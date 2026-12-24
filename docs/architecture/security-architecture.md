# SkillBridge AI (BuildSetu) — Security Architecture

> **Status:** Updated Security Baseline (Phase 2.2 Resolution — Not Yet Independently Penetration-Tested)

---

## 1. Authentication & Authorization Strategy

- **Selected Baseline Strategy:** **HTTP-only, Secure, `SameSite=Lax` Session Cookies** for `frontend/` browser sessions, backed by server-side session state in PostgreSQL, with **short-lived Bearer JWTs / mTLS** reserved strictly for internal service-to-service calls (`backend/` ↔ `ai-ml/inference/` and `sandbox-worker/` ↔ `backend/`).
- **CSRF Protection:** State-changing endpoints (`POST`, `PUT`, `PATCH`, `DELETE`) require `SameSite=Lax` cookies plus `X-CSRF-Token` validation and `Origin`/`Referer` checks.
- **Authorization:** Server-side RBAC (`student`, `admin`, and Phase B `recruiter`) enforced on every endpoint; ownership checks verify `student_id` matches the authenticated user.

---

## 2. Code & SQL Execution Sandbox Security (`P2.2-HIGH-01`, `P2.2-HIGH-02`)

### 2.1 VM Boundary vs. Container Controls
- **Dedicated Sandbox VM (Outer Boundary):** Untrusted Python/DSA and SQL execution runs inside a dedicated Sandbox VM isolated from `backend/`, `frontend/`, and the production PostgreSQL instance.
- **No Docker Socket / No DinD:** `backend/` **must never** mount `/var/run/docker.sock` or use Docker-in-Docker (DinD).
- **Pull-Based Worker Model:** The Sandbox Worker inside the Sandbox VM polls/claims queued jobs via authenticated internal API (`mTLS` or short-lived signed worker token) or scoped queue access, executes inside ephemeral containers, and posts sanitized results back.
- **Container-Level Controls (Inner Boundary — Defense-in-Depth Only):**
  - Pinned immutable base image digests (`@sha256:...`), minimal Python stdlib + allowlisted packages, offline only (`--network=none`).
  - Unprivileged non-root UID, `--cap-drop=ALL`, `--read-only` root FS, size-capped `tmpfs` (`<= 16 MB`, `noexec,nosuid`), restrictive `seccomp` profile.
  - Strict cgroups: `<= 256 MB` RAM, `<= 1.0 vCPU`, `--pids-limit=32`, wall-clock timeout (`<= 5 s` Python/DSA; `<= 3 s` SQL).
  - **Bounded Output Capture:** Truncate `stdout`/`stderr` at `<= 64 KB` *inside the runner stream* before buffering or returning to `backend/`.
  - **Job Expiry, Cancellation & Failure Handling:** Jobs expire if unclaimed past TTL (`5 min`); timed-out/orphaned containers are killed (`SIGKILL`) and destroyed by a worker reaper; transient worker crashes retry up to `2` times (`retry_count <= 2`) before marking `failed`.
- **Explicit Limitation:** Standard containers share a kernel; VM isolation provides the primary host boundary. Security has **not** yet been independently penetration-tested.

### 2.2 PostgreSQL SQL Assessment Isolation (`P2.2-HIGH-02`)
- **Isolated Database/Schema per Execution:** Student SQL runs against an **ephemeral PostgreSQL database or isolated schema** inside the Sandbox VM (never the production application database), seeded with synthetic exercise data and dropped/rolled back immediately after execution.
- **Privilege & Function Restrictions:** Execute as a low-privilege `sandbox_student` role with `REVOKE ALL` on system catalogs/other schemas, `statement_timeout = '3000ms'`, `lock_timeout = '1000ms'`, `work_mem = '16MB'`, no `SUPERUSER`, no `COPY ... FROM/TO PROGRAM`, no `pg_read_file`, and no untrusted extensions (`CREATE EXTENSION` revoked).
- **Explicit Caveat:** SQL privilege restrictions alone do **not** guarantee sandbox security; they operate strictly inside the Sandbox VM + network-isolated boundary.

---

## 3. Secrets, API Security & AI/ML Privacy
- **Secrets:** Zero secrets in Git; `.env` locally, cloud secret manager in staging/production.
- **Hidden Test Protection:** `questions.test_spec_json` hidden test cases and expected outputs are stripped at `backend/` serialization and never sent to `frontend/`.
- **Prompt Injection Controls:** Student code/text passed to `/v1/feedback` is wrapped in untrusted-data delimiters and can never alter deterministic pass/fail grades.
- **Audit Logging:** Auth events, role changes, and verification/job transitions logged in `audit_logs` with `request_id`.
