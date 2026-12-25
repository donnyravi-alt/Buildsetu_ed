# ASCENDARY (BuildSetu) — Non-Functional Requirements

> **Status:** Updated with Sandbox & Pilot Targets (**ASCENDARY**, *formerly SkillBridge AI*)

---

## 1. Performance & Sandbox Execution Limits
- **API Latency (Non-ML CRUD):** Target p95 `< 300 ms`.
- **AI Diagnostic / Gap Analysis:** Synchronous `< 3 s` or async `202 Accepted` job completion `< 15 s`.
- **Code/SQL Sandbox Execution Limits:**
  - Python/DSA wall-clock timeout: `<= 5 s` per run; memory `<= 256 MB`; CPU `<= 1.0 vCPU`; `--pids-limit=32`; max payload `<= 64 KB`; stdout/stderr truncated at `<= 64 KB` inside runner.
  - PostgreSQL SQL query timeout: `<= 3 s` (`statement_timeout = '3000ms'`); isolated ephemeral schema/DB per run inside Dedicated Sandbox VM.
- **Scalability:** Stateless `frontend/` (React + Vite) and `backend/` (FastAPI) services; PostgreSQL `FOR UPDATE SKIP LOCKED` job queue; pull-based Sandbox Worker VM scaled independently.

## 2. Availability & Reliability
- **Target Uptime:** `99.5%` for MVP/pilot (`99.9%` production target `TBD`).
- **Graceful Degradation:** Core `backend/` and `Readiness Dashboard` remain available even if `ai-ml/inference/` or the sandbox runner is temporarily degraded (submissions queue or return `503` cleanly).
- **Backups & Recovery:** Automated daily `database/` snapshots (RPO/RTO `TBD`).

## 3. Security & Privacy
- **Transport & Storage:** TLS 1.2+ in staging/production; encryption at rest for `database/`.
- **Session & CSRF:** `HttpOnly`, `Secure`, `SameSite=Lax` cookies + CSRF token validation on state-changing routes.
- **Sandbox Isolation:** Zero network access (`--network=none`), non-root, read-only root FS, `seccomp`, ephemeral cleanup.
- **Secrets & Data:** Zero secrets or private student data in Git.

## 4. Maintainability, Accessibility & Responsiveness
- **Component Separation:** Strict boundaries per `ADR-0001`.
- **Automated Testing:** Unit, API integration, sandbox-isolation, and contract tests required.
- **Accessibility & UI:** WCAG 2.1 AA baseline; responsive desktop and mobile viewports.
