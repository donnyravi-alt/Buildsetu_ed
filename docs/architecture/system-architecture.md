# SkillBridge AI (BuildSetu) — System Architecture

> **Status:** Proposed Blueprint — Stack Decisions Pending Product Requirements (`TBD`)

---

## 1. Architectural Overview

BuildSetu follows a **modular, service-oriented architecture** with five strictly separated engineering domains:

1. **Frontend (`frontend/`):** Client UI responsible for presentation, client-side state, and API consumption.
2. **Backend (`backend/`):** API gateway/business logic layer handling authentication, authorization, validation, persistence orchestration, and AI service integration.
3. **Database (`database/`):** Relational/operational data store, schema migrations, and audit records.
4. **AI/ML (`ai-ml/`):** Independent ML lifecycle (`datasets/`, `training/`, `evaluation/`, `models/`, `inference/`) exposed to `backend/` solely through versioned inference interfaces.
5. **Infrastructure (`infrastructure/`):** Containerization, CI/CD, secrets management, monitoring, and environment provisioning.

---

## 2. Overall System Architecture Diagram

```mermaid
flowchart TB
    User["End User / Admin"] --> FE["Frontend (frontend/)"]
    FE -->|"HTTPS / JSON (API_BASE_URL)"| BE["Backend API (backend/)"]
    BE -->|"SQL / ORM (DATABASE_URL)"| DB[("Database (database/)")]
    BE -->|"Internal HTTP/gRPC (AI_SERVICE_URL)"| INF["AI/ML Inference Service (ai-ml/inference/)"]
    INF -->|"Loads Versioned Artifact (MODEL_PATH)"| REG[("Model Registry / Artifact Store")]

    subgraph AI_ML_Offline ["AI/ML Offline Lifecycle (ai-ml/)"]
        DS["Datasets (ai-ml/datasets/)"] --> TR["Training Pipeline (ai-ml/training/)"]
        MD["Model Definitions (ai-ml/models/)"] --> TR
        TR --> EV["Evaluation (ai-ml/evaluation/)"]
        EV -->|"Approved Model Only"| REG
    end
```

---

## 3. Component Interaction Principles

- **No Direct Frontend-to-AI or Frontend-to-Database Access:** All client requests pass through `backend/` for authentication, authorization, rate limiting, and audit logging.
- **Backend-to-AI Decoupling:** `backend/` never imports `ai-ml/training/` or raw model weights; it communicates with `ai-ml/inference/` over `AI_SERVICE_URL`.
- **Stateless Compute:** `frontend/` and `backend/` remain stateless so horizontal scaling and zero-downtime deployments are straightforward.

---

## 4. Cross-Reference

- [Frontend Architecture](./frontend-architecture.md)
- [Backend Architecture](./backend-architecture.md)
- [Database Architecture](./database-architecture.md)
- [AI/ML Architecture](./ai-ml-architecture.md)
- [Security Architecture](./security-architecture.md)
- [Infrastructure Architecture](./infrastructure-architecture.md)
- [API Contracts](./api-contracts.md)
- [Architecture Decision Records](./decisions/README.md)
