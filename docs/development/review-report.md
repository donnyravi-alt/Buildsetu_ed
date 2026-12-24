# BuildSetu / SkillBridge AI — Multi-Agent Documentation Review & Correction Report

> **Review & Correction Date:** 2026-12-24  
> **Branch:** `docs/product-architecture` (compared against `main` at `d34b9cb`)  
> **Reviewed Scope:** `AGENTS.md`, `MEMORY.md`, `docs/requirements/*`, `docs/architecture/*`, `docs/research/*`, `docs/project/*`, `docs/development/*`

---

## 1. Tool Availability & Genuine Usage Disclosure

| Tool | Verified Status | Genuinely Performed Work? |
| :--- | :--- | :--- |
| **Antigravity** | Active (`google.google-antigravity-1.14.0`) | **Yes** — conducted review, applied approved documentation corrections, and verified consistency/Git status. |
| **Roo Code** | Installed as VS Code extension (`rooveterinaryinc.roo-cline-3.54.0`); no `.roo/` config | **No** — cannot be invoked programmatically from Antigravity. |
| **GSD** | Not installed (`PATH`, VS Code extensions, `~/.claude/plugins/` checked) | **No** — unavailable. |
| **Ralph Loop** | Not installed (`PATH`, VS Code extensions, `~/.claude/plugins/` checked) | **No** — unavailable. |
| **CodeRabbit** | Not installed locally; PR #1 had `0` CodeRabbit reviews/comments | **No** — local CLI unavailable and no PR is open for `docs/product-architecture`. |

---

## 2. Findings & Resolution Status

| ID | Severity | File(s) | Status | Resolution Summary |
| :--- | :--- | :--- | :--- | :--- |
| `CRIT-01` | **Critical** | `security-architecture.md`, `infrastructure-architecture.md` | **Resolved** | Added Code & SQL Sandbox Security boundaries (`--network=none`, cgroups `<=256 MB`/`<=1 vCPU`/`<=5 s`, read-only FS, `seccomp`, ephemeral SQL schemas, cleanup, safe result return, and explicit residual kernel-isolation risk). |
| `HIGH-01` | **High** | `docs/requirements/*.md`, `ADR-0002` | **Resolved** | Reconciled approved SkillBridge AI scope (CSE/IT students; Python, DSA, DBMS, SQL; `Diagnose → Learn → Verify → Match → Improve`; Phase A vs. Phase B); removed obsolete `TBD`s while preserving open decisions (`ADR-0002`, monetization, brand). |
| `HIGH-02` | **High** | `functional-requirements.md`, `non-functional-requirements.md` | **Resolved** | Added `US-001`–`US-006` with measurable acceptance criteria for `Diagnose`, `Learn`, `Verify`, `Readiness Dashboard`, and Phase B `Match`, plus sandbox execution limits in NFRs. |
| `HIGH-03` | **High** | `database-architecture.md` | **Resolved** | Designed domain entities (`student_profiles`, `skills`, `topics`, `questions`, `assessments`, `assessment_attempts`, `code_submissions`, `skill_gaps`, `learning_modules`, `learning_recommendations`, `readiness_scores`, `jobs`, `audit_logs`), relationships, indexes, and updated ER diagram. |
| `HIGH-04` | **High** | `api-contracts.md`, `backend-architecture.md` | **Resolved** | Aligned endpoints with all entities; defined sync (`200`/`201`) vs. async (`202 Accepted` + `GET /api/v1/jobs/{id}`) contracts, RBAC, CSRF/cookie auth, error envelopes, and internal `/v1/diagnose` + `/v1/feedback` AI contracts. |
| `MED-01` | **Medium** | `ai-ml-architecture.md` | **Resolved** | Separated deterministic Python/SQL sandbox grading from AI inference (`/v1/diagnose`, `/v1/feedback`), added calibration/injection evaluation metrics, prompt-injection delimiters, and rule-based fallback handling. |
| `MED-02` | **Medium** | `security-architecture.md`, `infrastructure-architecture.md` | **Resolved** | Selected `HttpOnly`, `Secure`, `SameSite=Lax` cookie auth + CSRF token (with JWT reserved for internal service auth), and marked Kubernetes as post-MVP in favor of pilot-appropriate managed containers. |
| `MED-03` | **Medium** | `problem-validation.md`, `sources.md` | **Partially Resolved** | Secondary/primary methodologies are documented without fabricating missing PDF page numbers; primary user research (`user-research-plan.md`) remains unexecuted until pilot launch. |
| `LOW-01` | **Low** | `implementation-roadmap.md` | **Resolved** | Narrowed M1 to pre-build pilot validation and remaining open decisions without contradicting approved SkillBridge AI scope. |
| `LOW-02` | **Low** | `.gitattributes` | **Resolved** | Added `.gitattributes` (`* text=auto eol=lf`) for consistent cross-platform line endings. |
| `INFO-01` | **Info** | `BuildSetu/` | **Resolved** | `git diff --check` passed cleanly; zero secrets or application code changes. |

---

## 3. Remaining Open Decisions (Awaiting Owner Approval)
1. **Tech Stack Sign-Off (`ADR-0002`):** Approve recommended baseline (React + Vite, FastAPI, PostgreSQL, Managed Containers + Dedicated Sandbox VM) before Milestone M3.
2. **Pre-Build Pilot Execution:** Run `docs/research/user-research-plan.md` (`n = 30–50` pilot + interviews/survey).
3. **Brand Naming & Monetization:** Confirm whether to qualify "SkillBridge AI" under **BuildSetu** and finalize pricing model.
