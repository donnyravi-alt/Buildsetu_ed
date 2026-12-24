# ADR-0001: Modular Component & AI/ML Separation

- **Status:** Accepted
- **Date:** 2026-12-24

## Context
BuildSetu requires a clean separation between user interface, business logic, data persistence, infrastructure, and AI/ML lifecycles so multiple contributors and AI agents can work safely without coupling or merge conflicts.

## Decision
1. Maintain five top-level engineering domains: `frontend/`, `backend/`, `ai-ml/`, `database/`, and `infrastructure/`.
2. Maintain five internal AI/ML subcomponents: `models/`, `datasets/`, `training/`, `inference/`, and `evaluation/`.
3. Prohibit direct `frontend/` → `database/` or `frontend/` → `ai-ml/` calls; route through `backend/`.
4. Prohibit importing `ai-ml/training/` or raw model weights into `backend/`; integrate via `ai-ml/inference/` (`AI_SERVICE_URL`).

## Consequences
- Enables independent dependency management, scaling, and testing per component.
- Requires explicit versioned API contracts (`docs/architecture/api-contracts.md`).
