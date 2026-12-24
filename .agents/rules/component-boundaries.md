---
description: Enforce strict component separation across frontend, backend, ai-ml, database, and infrastructure.
---

# Component Boundaries

- Keep `frontend/`, `backend/`, `ai-ml/`, `database/`, and `infrastructure/` responsibilities separated.
- Keep `ai-ml/` subcomponents separated: `models/`, `datasets/`, `training/`, `inference/`, and `evaluation/`.
- Do not mix AI/ML training or model code into `backend/` application logic; integrate via explicit inference interfaces once defined.
- Record approved stack decisions in `MEMORY.md` and `docs/architecture/` before implementing cross-component contracts.
