# BuildSetu Project Memory

Concise persistent project context for AI coding agents and human contributors.

## Project Identity & Stage
- **Repository / Project:** BuildSetu (`https://github.com/donnyravi-alt/Buildsetu_ed`)
- **Official Product & Brand:** **ASCENDARY** *(rebranded from SkillBridge AI on 2026-12-24; philosophy: `DISCOVER → DEVELOP → DEMONSTRATE → RISE`)*
- **Current Phase:** `FRONTEND DEVELOPMENT`
- **Current Milestone:** `ASCENDARY LANDING PAGE — SCROLL-DRIVEN VIDEO INTEGRATED (STAGE 2)`
- **Current Task:** `BROWSER VERIFICATION & FINAL SIGN-OFF`
- **Current Branch:** `feature/frontend` (branched from `main` at `6ab7f5c`, `12` commits on `main`)

## Approved Decisions
- **Target Audience & Initial Skills:** CSE/IT college students; Python, DSA, DBMS, SQL.
- **Product Workflow:** `1. Diagnose → 2. Learn → 3. Verify → 4. Match → 5. Improve` (public-facing brand philosophy: `DISCOVER → DEVELOP → DEMONSTRATE → RISE`).
- **MVP Scope:** Student profiles, AI assessment, gap analysis, personalized learning, practical coding verification, internship matching (Phase B after verification trust), and readiness dashboard.
- **Tech Stack (`ADR-0002` — Accepted 2026-12-24):** React + Vite + TypeScript (`frontend/`), Tailwind CSS, React Router, TanStack Query, React Hook Form, Zod, Lucide React; FastAPI + Python (`backend/`); PostgreSQL (`database/` + `FOR UPDATE SKIP LOCKED` pilot job queue); Managed Containers + Dedicated pull-based Sandbox VM (`infrastructure/`).
- **Architecture:** Strict 5-domain separation (`frontend/`, `backend/`, `ai-ml/`, `database/`, `infrastructure/`) and 5-subcomponent `ai-ml/` separation (`models/`, `datasets/`, `training/`, `inference/`, `evaluation/`) per `ADR-0001`.
- **Phase A AI/ML Simplification:** Deterministic rubric engine for `Diagnose` gap calculation; optional AI `/v1/feedback` hints only (never overrides deterministic grades).
- **Two-Stage Video Approval Workflow:**
  - **Stage 1:** Produce standalone 55s 16:9 abstract cinematic intro video (`ascendary-intro.mp4`, `ascendary-intro-poster.webp`, production source files) for human review.
  - **Stage 2:** Integrate into `LandingPage.tsx` / `HeroSection.tsx` **only after explicit user approval** of the standalone video.

## Completed Milestones
- **Phase 0–1 (Merged in PR #1, `d34b9cb`):** Initial scaffold, `.agents/` discovery setup, `.gitignore` security hardening, `docs/development/agent-cooperation.md`.
- **Phase 2–3 Blueprint (Merged in PR #2, `6ab7f5c`):** Requirements (`docs/requirements/`), system/AI-ML/security/infra/DB/API architecture (`docs/architecture/`), ADRs (`ADR-0001`, `ADR-0002`), research (`docs/research/`), audits, commit policy, and Phase 3 technical blueprint.
- **Frontend Foundation (`feature/frontend`, uncommitted):** React + Vite + TypeScript + Tailwind setup, ASCENDARY design tokens (`#153D32`, `#102E26`, `#E9DFC9`, `#F7F5EF`, `#8CA995`, `#252C28`, `#B88B55`, `#68746D`, `#E4E5DD`), `AscendaryLogo`, landing page (Hero + Canvas 2D `IntelligenceNetwork`, Challenge, Method, Domains, CTA, Footer, mobile nav), `DashboardShell` placeholder, and Vitest suite (`4/4` passing). Desktop visual direction approved by user via manual screenshots.

## Pending Tasks & Scope Restrictions
- **Pending:** Stage 1 standalone video production → human review → Stage 2 video integration (only after approval) → mobile viewport verification → transparent SVG logo assets (`ascendary-mark.svg`, `ascendary-logo.svg`) → M3 `database/` & M4 `backend/`.
- **Active Scope Restrictions (Until Video Is Approved):** Do not integrate video prematurely, do not modify `LandingPage.tsx`/`HeroSection.tsx` for video, do not start dashboard development, do not modify backend/database/AI-ML, and do not commit, push, or change branches.
- **Go / No-Go Gate:** Phase 2.1 audit (`docs/research/research-quality-audit.md`) recommends a 2-week validation pilot (`n = 30–50`) + neutral interviews/survey before full MVP engineering build.

## Technical Constraints & Known Issues
- **Lifecycle Commit Target:** BuildSetu targets **300+ meaningful Conventional Commits** (`commit-ledger.md`). Uncommitted work counts only once committed.
- **Logo Assets:** Only `frontend/public/assets/brand/ascendary-logo-reference.jpg` exists; transparent SVG exports (`ascendary-mark.svg`, `ascendary-logo.svg`) are not yet added.
- **Browser Testing:** Automated Chrome DevTools MCP previously failed (`DevToolsActivePort` missing); mobile viewports (`390px`, `360px`, `768px`, `1024px`) are not yet verified in automated browser testing.
- **Local Tools:** Antigravity + Roo Code (`rooveterinaryinc.roo-cline-3.54.0`) installed; GSD, Ralph Loop, and CodeRabbit CLI not installed locally.

## Next Action
Wait for user instruction to begin **Stage 1: Standalone Cinematic Introduction Video Production** (without modifying landing page components).
