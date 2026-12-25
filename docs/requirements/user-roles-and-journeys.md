# ASCENDARY (BuildSetu) — User Roles and Journeys

> **Status:** Updated to Reflect Official **ASCENDARY** Brand *(formerly SkillBridge AI)* & Approved Scope

---

## 1. User Roles & Permissions Matrix

| Role | Description | Key Permissions | Phase |
| :--- | :--- | :--- | :--- |
| `student` | CSE/IT college student | Manage own profile, take AI diagnostics, view gap analysis & learning recommendations, submit Python/SQL verification code, view readiness dashboard | **MVP Phase A** |
| `admin` | Platform operator / content steward | Manage skills/topics, questions, learning modules, view audit logs & job health | **MVP Phase A** |
| `recruiter` | Internship hiring manager | View opted-in verified student readiness scorecards, manage internship listings & matches | **MVP Phase B** |

---

## 2. Main User Journeys (`Diagnose → Learn → Verify → Match → Improve`)

### Journey 1: Student Onboarding & Authentication
1. Student registers or signs in via `frontend/` → `backend/` (`/api/v1/auth/login`).
2. `backend/` verifies credentials and sets an `HttpOnly`, `Secure`, `SameSite=Lax` session cookie + CSRF token.
3. Student completes their `student_profile` (college tier, year, branch, target internship track).

### Journey 2: `Diagnose` → `Learn` → `Verify` → `Improve` (MVP Phase A)
1. **Diagnose:** Student starts a diagnostic assessment covering Python, DSA, DBMS, and SQL. `backend/` persists the attempt and invokes `ai-ml/inference/` to generate topic-level `skill_gaps`.
2. **Learn:** `frontend/` displays the gap report and `learning_recommendations` (15–30 min targeted micro-modules). Student marks modules complete.
3. **Verify:** Student submits Python/DSA code or SQL queries for practical verification. `backend/` enqueues an async verification job (`202 Accepted`), runs deterministic tests inside the isolated sandbox runner, records `code_submissions`, and updates `readiness_scores`.
4. **Improve:** Student views updated topic-by-topic scores on the **Readiness Dashboard** and re-verifies weak areas.

### Journey 3: `Match` (MVP Phase B)
1. Once verification thresholds are met, `student` opts in to share their verified readiness scorecard with matched `recruiter` internship listings.

---

## 3. Mermaid Diagram — Main SkillBridge AI User Journey

```mermaid
flowchart LR
    U[CSE/IT Student] --> FE[Frontend UI]
    FE -->|1. Auth & Profile| BE[Backend API]
    BE <-->|2. Persist| DB[(PostgreSQL)]
    FE -->|3. Start Diagnostic| BE
    BE -->|4. Gap Analysis| AI[AI/ML Inference]
    AI -->|5. Topic Gaps & Plan| BE
    BE -->|6. Micro-Learning| FE
    FE -->|7. Submit Python/SQL| BE
    BE -->|8. 202 Accepted + Run Tests| SBX[Isolated Sandbox]
    SBX -->|9. Deterministic Pass/Fail| BE
    BE -->|10. Update Readiness Score| DB
    BE -->|11. Readiness Dashboard| FE
```
