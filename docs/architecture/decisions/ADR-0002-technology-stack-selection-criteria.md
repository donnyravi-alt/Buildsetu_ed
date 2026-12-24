# ADR-0002: Approved Technology Stack & Execution Boundary

- **Status:** **Accepted**
- **Date:** 2026-12-24

## Context
SkillBridge AI requires a lean, maintainable, and secure stack for the Phase A MVP (`Diagnose → Learn → Verify → Improve` across Python, DSA, DBMS, and SQL) and the 30–50 student validation pilot.

## Approved Stack Decision
- **Frontend:** **React + Vite + TypeScript** (authenticated SPA for Student Workspace & Readiness Dashboard).
- **Backend:** **FastAPI + Python** (Pydantic validation, async job orchestration, shared Python ecosystem).
- **Primary Database:** **PostgreSQL** (ACID transactions, JSONB for test specs/snapshots, relational integrity).
- **Pilot Job Queue:** **PostgreSQL-backed queue using `SELECT ... FOR UPDATE SKIP LOCKED`** on `jobs` (eliminates Redis/Celery operational overhead during pilot).
- **Code & SQL Execution Infrastructure:** **Dedicated Sandbox VM using a pull-based worker model** (PostgreSQL for isolated ephemeral SQL schemas/databases; ephemeral pinned-digest containers inside the Sandbox VM for Python/DSA execution).

## Security Boundary Constraints
- **No Docker socket on `backend/`:** `backend/` must never mount `/var/run/docker.sock` or spawn containers directly.
- **No Docker-in-Docker (DinD):** DinD must not be used as the sandbox security boundary.
- **Pull-Based Isolation:** The Sandbox VM polls/claims queued jobs and executes them inside its own isolated VM boundary.

## Consequences
- Enables Milestone M3 (`database/`) and M4 (`backend/`) planning without premature Kubernetes or Redis complexity.
- Requires dedicated Sandbox VM provisioning in `infrastructure/` before public execution.
