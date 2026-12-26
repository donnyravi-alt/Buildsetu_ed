# ASCENDARY — Backend Integration Handover

- **Date:** 2026-12-26
- **Repository:** `Buildsetu_ed`
- **Frontend Baseline:** `feature/frontend` (Phase 2 Stages 1–6 Complete)
- **Authoritative Contracts:** `docs/architecture/api-contracts.md` (`ADR-0002`)

---

## 1. Frontend / Backend Dependency Matrix

| Domain | Frontend Service / Adapter | Expected Frontend Behavior | Documented API Contract (`api-contracts.md`) | Current Status | Remaining Backend Work |
| --- | --- | --- | --- | --- | --- |
| **Authentication & Session** | `src/services/authService.ts`, `AuthContext.tsx`, `ProtectedRoute.tsx` | Cookie-backed session (`HttpOnly`, `Secure`, `SameSite=Lax`), `X-CSRF-Token` on mutations, open-redirect-safe `?next=` handling, OAuth PKCE redirects, email verify & password reset | `POST /api/v1/auth/register`, `POST /api/v1/auth/login`, `POST /api/v1/auth/logout`, `GET /api/v1/auth/me` *(password reset, email verify, and OAuth PKCE endpoints to be finalized in FastAPI)* | Contract adapter built; returns `503 BACKEND_NOT_CONFIGURED` when `VITE_API_BASE_URL` unset; OAuth providers flagged `configured: false` | Implement FastAPI auth endpoints, session/CSRF cookies, email verification, password reset, OAuth PKCE callbacks; remove `features/dev-preview/` |
| **Student Profile** | `src/services/profileService.ts`, `ProfilePage.tsx`, `ProfileForm.tsx` | Load authenticated profile, validate edits via Zod, persist updates, show save errors/confirmations | `GET /api/v1/auth/me`, `PUT /api/v1/profile` | Local form validation + honest unavailable notice on save | Persist `student_profiles` in PostgreSQL via `PUT /api/v1/profile` |
| **Settings & Preferences** | `src/services/settingsService.ts`, `SettingsPage.tsx`, `ThemeProvider.tsx` | Theme preference (`light`/`dark`/`system`) persisted locally (`ascendary-theme`); notification/privacy preferences synced once backend exists | Not yet defined in `api-contracts.md` (optional future user-preferences endpoint) | Theme switching is live locally; notification/privacy persistence is local-only/unconnected | Decide whether notification/privacy preferences persist server-side |
| **Learning Workspace** | `src/services/learningService.ts`, `learningFixtures.ts` | Browse 4 domains (Python, DSA, DBMS, SQL), modules, and lessons; track module completion | `GET /api/v1/learning/recommendations`, `PATCH /api/v1/learning/recommendations/{id}` *(full curriculum catalog/lesson-progress endpoints not yet in `api-contracts.md`)* | Illustrative curriculum fixtures; zero fabricated completion % | Provide curriculum/module/lesson APIs or confirm static/CMS split + progress persistence |
| **Assessments & Diagnostics** | `src/services/assessmentService.ts`, `assessmentFixtures.ts` | Fetch active questions (hidden tests stripped), start snapshotted diagnostic attempt, submit answers with `Idempotency-Key`, view deterministic results | `GET /api/v1/questions`, `POST /api/v1/diagnostics/attempts`, `GET /api/v1/diagnostics/attempts/{id}`, `POST /api/v1/diagnostics/attempts/{id}/submit` | Illustrative assessment fixtures; submission disabled with honest notice (`IS_EXECUTION_BACKEND_CONNECTED = false`) | Implement question bank, attempt snapshotting (`assessment_questions`, `attempt_answers`), deterministic grading |
| **Code Execution Service** | `src/services/assessmentService.ts` (`requestCodeExecution`), `AssessmentWorkspacePage.tsx` | Submit Python/DSA or SQL code with `Idempotency-Key` → `202 Accepted` (`job_id`) → poll `GET /api/v1/jobs/{id}` (`Retry-After: 2`) → fetch `GET /api/v1/submissions/{id}` | `POST /api/v1/submissions`, `GET /api/v1/jobs/{id}`, `GET /api/v1/submissions/{id}` | Returns `execution_unavailable` without running untrusted code in browser | Build FastAPI job enqueueing, PostgreSQL `FOR UPDATE SKIP LOCKED` queue, and isolated pull-based Sandbox VM worker |
| **AI/ML Service Interfaces** | Consumed **only** via backend (`INTELLIGENCE_API_CONTRACTS`) | Display backend-computed gap analysis and optional non-authoritative code hints (`override_grade: false`) | Internal `AI_SERVICE_URL`: `POST /v1/diagnose`, `POST /v1/feedback` (Bearer JWT, internal network only) | Frontend never calls AI service directly and never treats hints as grades | Implement internal `ai-ml/inference/` endpoints behind backend service auth |
| **Skill Intelligence** | `src/services/intelligenceService.ts`, `intelligenceFixtures.ts` | Show skill taxonomy, prerequisite map, deterministic deficits (`gaps`), readiness scores (`latest_score`, `best_score`), and recommendations | `GET /api/v1/gaps`, `GET /api/v1/readiness`, `GET /api/v1/learning/recommendations` | Honest empty/no-profile defaults + opt-in illustrative demo overlay | Connect deterministic rubric engine & PostgreSQL persistence |
| **Progress & Achievements** | `src/services/progressService.ts`, `achievementService.ts` | Longitudinal attempt history, skill progression, and earned verification badges/certificates | Derived from `GET /api/v1/readiness` & `GET /api/v1/diagnostics/attempts/{id}` *(dedicated achievements/timeline endpoints not yet in `api-contracts.md`)* | Honest empty baseline + opt-in illustrative demo overlay | Expose attempt history & verified milestone/badge records from PostgreSQL |
| **Roadmap & Recommendations** | `src/services/roadmapService.ts`, `RoadmapPage.tsx` | 4-stage journey (`Discover → Develop → Demonstrate → Rise`), milestone prerequisites, and dynamic status updates | `GET /api/v1/learning/recommendations`, `PATCH /api/v1/learning/recommendations/{id}` *(dedicated roadmap endpoint not yet in `api-contracts.md`)* | Static baseline milestones + opt-in illustrative demo overlay | Derive personalized milestone statuses from attempt & recommendation records |

---

## 2. Core Data & Security Requirements

- **Auth & Cookies:** `HttpOnly`, `Secure`, `SameSite=Lax` cookies + `X-CSRF-Token` header on state-changing requests (`frontend` must never store auth tokens in `localStorage`).
- **Idempotency:** `POST /api/v1/submissions` and `POST /api/v1/diagnostics/attempts/{id}/submit` require `Idempotency-Key` UUID headers to prevent duplicate sandbox jobs.
- **Hidden Test Redaction:** Backend must strip hidden test cases and expected outputs from `GET /api/v1/questions`, `GET /api/v1/diagnostics/attempts/{id}`, and `GET /api/v1/submissions/{id}`.
- **Error Envelope:** Standardize responses as `{ "error": { "code", "message", "request_id" } }` (`authService.ts` already parses this shape).
- **Deterministic Integrity:** Coding, SQL, MCQ, and Phase A gap scoring remain strictly deterministic; AI `/v1/feedback` hints are optional and must keep `override_grade: false`.

---

## 3. Recommended Backend Integration Sequence

1. **Environment & Auth Foundation:** Configure `VITE_API_BASE_URL` + CORS + `HttpOnly`/CSRF cookies; verify `/api/v1/health`, `/register`, `/login`, `/logout`, `/me`; then delete `frontend/src/features/dev-preview/`, `frontend/tests/DevPreview.test.tsx`, and the `DevPreviewShell` branch in `App.tsx`.
2. **Profile & Account Flows:** Wire `PUT /api/v1/profile`, password-reset/email-verify endpoints, and optional OAuth PKCE callbacks (`configured: true` in `authService.ts`).
3. **Assessments & Sandbox Execution:** Connect `GET /api/v1/questions`, `POST /api/v1/diagnostics/attempts`, `POST /api/v1/submissions` (`202` + `GET /api/v1/jobs/{id}` polling), and `GET /api/v1/submissions/{id}`.
4. **Skill Intelligence & Learning:** Connect `GET /api/v1/gaps`, `GET /api/v1/readiness`, `GET/PATCH /api/v1/learning/recommendations`, and curriculum/lesson progress endpoints.
5. **Progress, Achievements & Roadmap:** Connect longitudinal attempt history, verified badges, and personalized roadmap state.

---

## 4. Unimplemented Functionality & Known Limitations

- **Zero live backend or database exists yet:** `backend/`, `database/`, `ai-ml/`, and `infrastructure/` currently contain scaffolds only.
- **Phase B Deferred:** Internship matching (`Match → Improve`) remains intentionally deferred until Phase A verification trust is established.
- **Contract Gaps to Finalize Before Backend Sprint:** `docs/architecture/api-contracts.md` does not yet specify formal schemas for `/forgot-password`, `/reset-password`, `/verify-email`, OAuth callbacks, full Learning lesson catalog/progress, Settings sync, or Achievements/Roadmap persistence endpoints.
