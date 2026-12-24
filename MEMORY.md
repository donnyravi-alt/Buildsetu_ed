# BuildSetu Project Memory

Concise persistent project context for AI coding agents and human contributors.

## Project Identity & Stage
- **Repository / Project:** BuildSetu (`https://github.com/donnyravi-alt/Buildsetu_ed`)
- **Confirmed Product:** SkillBridge AI
- **Current Stage:** Phase 2 / 2.1 Complete (Architecture Planning & Research Quality Audit) — **Pre-Implementation / Pilot Validation**
- **Current Branch:** `docs/product-architecture` (uncommitted planning & research docs; `main` is at `d34b9cb`)

## Approved Decisions
- **Target Audience & Initial Skills:** CSE/IT college students; Python, DSA, DBMS, SQL.
- **Product Workflow:** `1. Diagnose → 2. Learn → 3. Verify → 4. Match → 5. Improve`.
- **MVP Scope:** Student profiles, AI assessment, gap analysis, personalized learning, practical coding verification, internship matching (Phase B after verification trust), and readiness dashboard.
- **Tech Stack (`ADR-0002` — Accepted 2026-12-24):** React + Vite + TypeScript (`frontend/`), FastAPI + Python (`backend/`), PostgreSQL (`database/` + `FOR UPDATE SKIP LOCKED` pilot job queue), Managed Containers + Dedicated pull-based Sandbox VM (`infrastructure/`).
- **Architecture:** Strict 5-domain separation (`frontend/`, `backend/`, `ai-ml/`, `database/`, `infrastructure/`) and 5-subcomponent `ai-ml/` separation (`models/`, `datasets/`, `training/`, `inference/`, `evaluation/`) per `ADR-0001`.
- **Phase A AI/ML Simplification:** Deterministic rubric engine for `Diagnose` gap calculation; optional AI `/v1/feedback` hints only (never overrides deterministic grades).
- **Antigravity Discovery:** Active rules/skills live in `.agents/rules/` and `.agents/skills/` alongside root `AGENTS.md` (`.antigravity/` is placeholder-only).

## Completed Phases
- **Phase 0–1 (Merged in PR #1, `d34b9cb`):** Initial scaffold, `.agents/` discovery setup, `.gitignore` security hardening, `docs/development/agent-cooperation.md`.
- **Phase 2 & 2.1 (Current `docs/product-architecture`):** Requirements (`docs/requirements/`), system/AI-ML/security/infra/DB/API architecture (`docs/architecture/`), ADRs (`docs/architecture/decisions/`), roadmap (`docs/development/implementation-roadmap.md`), and audited market/competitor/user research (`docs/research/`).

## Pending Decisions (Do Not Implement Until Approved)
- **Go / No-Go Gate:** Phase 2.1 audit (`docs/research/research-quality-audit.md`) recommends a **2-week validation pilot (`n = 30–50`) + neutral interviews/survey** before full MVP engineering build.
- **Brand Validation:** "SkillBridge" has existing collisions (`skillbridgeai.io`, `skillsbridge.ai`, `skillbridge.net`, US DoD SkillBridge); naming decision pending.

## Technical Constraints & Known Issues
- **Lifecycle Commit Target:** BuildSetu targets **300+ meaningful Conventional Commits** over its complete development lifecycle (quality and working software take priority over count; no artificial/inflated commits; no history rewrites; existing uncommitted docs count only once actually committed; tracked in `docs/development/commit-ledger.md`).
- No application code or dependency manifests exist yet (`frontend/`, `backend/`, `ai-ml/`, `database/`, `infrastructure/`, `tests/` contain only `README.md` and `.gitkeep`).
- Do not commit secrets, `.env`, raw datasets, or model weights (`.gitignore` enforced).
- Local tool availability: Antigravity + Roo Code (`rooveterinaryinc.roo-cline-3.54.0`) installed; GSD, Ralph Loop, and CodeRabbit CLI not installed locally.

## Next Actions
1. Review and commit/PR `docs/product-architecture` into `main` (when approved by user).
2. Execute `docs/research/user-research-plan.md` (interviews, `n >= 150` survey, 2-week pilot).
3. Approve tech stack (`ADR-0002`) and update this file before starting Milestone M3 (`database/`).
