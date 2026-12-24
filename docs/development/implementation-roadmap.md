# SkillBridge AI (BuildSetu) — Implementation Roadmap

> **Status:** Planning Blueprint — Do Not Start Coding Until Milestones 1 & 2 Are Approved

---

## Milestone Overview

| # | Milestone | Primary Component(s) | Dependencies |
| :--- | :--- | :--- | :--- |
| **M1** | Product Specification | `docs/requirements/` | Stakeholder input |
| **M2** | Architecture & Stack Approval | `docs/architecture/`, `MEMORY.md` | M1 |
| **M3** | Database Foundation | `database/` | M2 |
| **M4** | Backend Foundation | `backend/` | M2, M3 |
| **M5** | Frontend Foundation | `frontend/` | M2, M4 (auth/API contracts) |
| **M6** | AI/ML Foundation | `ai-ml/` | M1, M2 |
| **M7** | End-to-End Integration | `frontend/`, `backend/`, `ai-ml/` | M4, M5, M6 |
| **M8** | Testing & Security Verification | `tests/`, CI | M7 |
| **M9** | Staging & Production Deployment | `infrastructure/`, `.github/workflows/` | M8 |

---

## Detailed Milestone Specifications

### M1: Pre-Build Validation & Open Product Decisions
- **Objective:** Execute `docs/research/user-research-plan.md` (interviews, `n >= 150` survey, 2-week pilot) and resolve remaining open decisions (brand naming, monetization, Phase B matching timing) without altering already-approved SkillBridge AI scope.
- **Deliverables:** Completed pilot report, updated `docs/research/research-quality-audit.md`, and finalized remaining `TBD` items in `docs/requirements/product-requirements.md`.
- **Dependencies:** Stakeholder decisions and student/recruiter pilot participants.
- **Acceptance Criteria:** Pilot Go/No-Go gate passed and zero unresolved MVP Phase A `TBD` items.
- **Testing Requirements:** Pilot data validation and product peer review.

### M2: Architecture & Stack Sign-Off (`ADR-0002` Accepted)
- **Objective:** Align all schema, API, sandbox, and scoring specs on the approved stack (**React + Vite + TS, FastAPI + Python, PostgreSQL + `FOR UPDATE SKIP LOCKED` queue, Dedicated Sandbox VM**).
- **Deliverables:** Accepted `ADR-0002`, aligned `database-architecture.md`, `api-contracts.md`, `security-architecture.md`, and updated `MEMORY.md`.
- **Dependencies:** M1 pilot/open-decision sign-off (or explicit owner waiver to start M3).
- **Acceptance Criteria:** Zero unresolved Phase 2.2 audit blockers; `ADR-0002` marked `Accepted`.
- **Testing Requirements:** Cross-document consistency review.

### M3: Database Foundation
- **Objective:** Initialize schema, migrations, and local dev seed setup.
- **Deliverables:** Migration tooling, baseline `users`, `audit_logs`, `inference_jobs`, and domain tables in `database/`.
- **Dependencies:** M2.
- **Acceptance Criteria:** Clean migration up/down execution in local dev.
- **Testing Requirements:** Schema migration and constraint tests.

### M4: Backend Foundation
- **Objective:** Bootstrap API service, auth/RBAC, validation, logging, and `/health`.
- **Deliverables:** `backend/` skeleton, auth endpoints, repository layer, OpenAPI spec.
- **Dependencies:** M2, M3.
- **Acceptance Criteria:** Auth, RBAC, and health endpoints pass automated tests.
- **Testing Requirements:** Unit tests + API integration tests.

### M5: Frontend Foundation
- **Objective:** Bootstrap UI shell, routing, auth flow, and typed API client.
- **Deliverables:** `frontend/` skeleton, accessible layout, login/workspace views.
- **Dependencies:** M2, M4.
- **Acceptance Criteria:** Auth flow works against `backend/`; WCAG 2.1 AA baseline checks pass.
- **Testing Requirements:** Component unit tests + lint/typecheck.

### M6: AI/ML Foundation
- **Objective:** Establish dataset schema validation, baseline model/evaluation, and `ai-ml/inference/` service.
- **Deliverables:** `ai-ml/pyproject.toml`, dataset validator, baseline evaluation script, `/v1/health` and `/v1/predict` service.
- **Dependencies:** M1, M2.
- **Acceptance Criteria:** Inference service responds to `/v1/health` and `/v1/predict` per `api-contracts.md`; weights excluded from Git.
- **Testing Requirements:** Schema validation, evaluation threshold tests, inference contract tests.

### M7: End-to-End Integration
- **Objective:** Connect `frontend/` → `backend/` → `database/` + `ai-ml/inference/`.
- **Deliverables:** Working core MVP user journey with error handling and `X-Request-ID` tracing.
- **Dependencies:** M4, M5, M6.
- **Acceptance Criteria:** Complete user journey works end-to-end including graceful AI timeout handling.
- **Testing Requirements:** Cross-component integration tests in `tests/`.

### M8: Testing & Security Verification
- **Objective:** Validate security, performance, and reliability before deployment.
- **Deliverables:** E2E test suite in `tests/`, dependency/secret scan CI jobs.
- **Dependencies:** M7.
- **Acceptance Criteria:** All CI checks pass; zero critical/high vulnerabilities or leaked secrets.
- **Testing Requirements:** Automated E2E, RBAC authorization tests, negative/failure-mode tests.

### M9: Staging & Production Deployment
- **Objective:** Containerize services and deploy to staging, then production.
- **Deliverables:** `Dockerfile`s, `infrastructure/` IaC/configs, staging & production CI/CD workflows, monitoring/backups.
- **Dependencies:** M8.
- **Acceptance Criteria:** Staging smoke tests pass; backup/restore and `/health` alerts verified.
- **Testing Requirements:** Post-deploy smoke tests and health checks.
