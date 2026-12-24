# SkillBridge AI (BuildSetu) — Infrastructure Architecture

> **Status:** Approved Stack Blueprint (`ADR-0002` — Pilot-First Sizing)

---

## 1. Environments

| Environment | Purpose | Configuration |
| :--- | :--- | :--- |
| **Development** | Local developer & agent workflows | Docker Compose (React/Vite + FastAPI + PostgreSQL) + `.env` from `.env.example` |
| **Pilot / Staging** | 30–50 student validation pilot & QA | Managed Containers (`frontend/`, `backend/`) + Managed PostgreSQL + Dedicated Sandbox VM |
| **Production** | Live student & Phase B recruiter traffic | Managed Containers + Managed PostgreSQL + Dedicated Sandbox VM(s) (microVM/Firecracker upgrade path) |

---

## 2. Deployment Architecture Diagram

```mermaid
flowchart TB
    Internet["Public Internet (HTTPS)"] --> Proxy["TLS Reverse Proxy / Ingress"]
    Proxy --> FE["Frontend SPA (React + Vite)"]
    Proxy --> BE["Backend API (FastAPI)"]
    subgraph Private_Network ["Private Internal Network"]
        BE <-->|"SQL + FOR UPDATE SKIP LOCKED"| DB[("Managed PostgreSQL")]
        BE -->|"Internal Service JWT"| INF["AI/ML Inference (FastAPI /v1/feedback)"]
    end
    subgraph Sandbox_VM ["Dedicated Sandbox VM (Isolated Host Boundary)"]
        WK["Pull-Based Sandbox Worker"] -->|"Pulls Jobs (mTLS / Signed Token)"| BE
        WK -->|"--network=none, Pinned Digest"| CTR["Ephemeral Python/DSA Container"]
        WK -->|"Ephemeral Schema, statement_timeout=3s"| PG_SBX[("Sandbox PostgreSQL")]
    end
```

---

## 3. Sandbox Worker Lifecycle & Failure Handling
- **Pull-Based Execution:** `backend/` inserts a `jobs` row (`status='queued'`). The Sandbox Worker inside the Dedicated Sandbox VM pulls jobs (`FOR UPDATE SKIP LOCKED` via internal worker endpoint/scoped queue), runs the pinned-digest container or ephemeral PostgreSQL schema, truncates output to `64 KB`, and posts deterministic results back.
- **No Docker Socket / No DinD:** `backend/` never touches Docker.
- **Expiry, Cancellation & Cleanup:** Jobs unclaimed after `5 min` expire (`status='expired'`). A background reaper kills containers exceeding `5 s` and drops leftover SQL schemas. Worker failures retry up to `2` times before `status='failed'`.

---

## 4. CI/CD, Observability & Cost Control
- **CI/CD (`.github/workflows/`):** PR lint, unit/integration tests, secret scan, and container build (`permissions: contents: read`).
- **Observability:** Structured JSON logs with `request_id`, `/health` and `/ready` probes, sandbox queue depth, timeout/OOM counters, and DB connection pool metrics.
- **Kubernetes Deferred:** Managed Containers + Dedicated Sandbox VM avoid Kubernetes operational overhead during pilot and early MVP.
