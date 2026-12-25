# ASCENDARY (BuildSetu) — Functional Requirements & Scoring Policy

> **Status:** Updated (**ASCENDARY**, *formerly SkillBridge AI* — Phase 2.2 Deterministic Scoring & SQL Semantics Defined)

---

## 1. Functional Requirements Matrix

| ID | Stage | Requirement | Phase |
| :--- | :--- | :--- | :--- |
| `FR-001` | Auth & Profile | `POST /api/v1/auth/register` creates `users` + `student_profiles` atomically; cookie + CSRF auth enforced. | MVP Phase A |
| `FR-002` | RBAC | Server-side RBAC (`student`, `admin`, Phase B `recruiter`) enforced on all endpoints. | MVP Phase A |
| `FR-003` | `Diagnose` | Administer versioned diagnostics across Python, DSA, DBMS, and SQL; persist `attempt_answers` and deterministic `skill_gaps`. | MVP Phase A |
| `FR-004` | `Learn` | Map `skill_gaps` to `learning_recommendations` and track student completion. | MVP Phase A |
| `FR-005` | `Verify` | Execute Python/DSA code and PostgreSQL SQL queries in the Dedicated Sandbox VM; return deterministic pass/fail. | MVP Phase A |
| `FR-006` | `Improve` | Track `latest_score` and `best_score` per skill and overall on the Readiness Dashboard. | MVP Phase A |
| `FR-007` | `Match` | Match verified student profiles to curated internships. | MVP Phase B |
| `FR-008` | Async & Idempotency | Support `Idempotency-Key` on async `POST`s, `202 Accepted`, and `GET /api/v1/jobs/{id}`. | MVP Phase A |

---

## 2. User Stories & Acceptance Criteria

- **US-001 (Auth & Profile):** Unauthenticated → `401`; valid registration creates `users` + `student_profiles` atomically; login sets `HttpOnly`, `Secure`, `SameSite=Lax` cookie + CSRF token.
- **US-002 (`Diagnose`):** `POST /api/v1/diagnostics/attempts` snapshots `assessment_version`, `scoring_version`, and `question_snapshot_json`. `GET /api/v1/diagnostics/attempts/{id}` resumes without exposing hidden tests. Submitting computes `skill_gaps` via `rubric-v1`.
- **US-003 (`Learn`):** Each `high`/`medium` gap maps to `>= 1` `learning_recommendation`; `PATCH` updates `in_progress`/`completed`.
- **US-004 (`Verify`):** `POST /api/v1/submissions` returns `202 Accepted` + `job_id`; deterministic tests/SQL assertions determine `awarded_score`; timeouts (`> 5 s` Python, `> 3 s` SQL) record `status='timeout'`, `awarded_score=0`.
- **US-005 (`Improve`):** `GET /api/v1/readiness` returns `latest_score` and `best_score` (`0–100`) per skill and overall. Every attempt is preserved; `best_score = max(best_score, latest_score)`.
- **US-006 (`Match` — Phase B):** Only opted-in verified students appear in recruiter match views.

---

## 3. Assessment Scoring Policy (`P2.2-HIGH-04`)

### Core Rules
1. **Deterministic Weighted Scoring:** No LLM/AI output may alter scores.
2. **Objective Partial Credit:**
   - **MCQ (`mcq`):** Binary (`weight` if `selected_option == correct_option`, else `0`).
   - **Code / SQL (`python_code`, `sql_query`):** Objective test-case ratio when `total_tests > 0` (`weight * (passed_tests / total_tests)`), or `0` on `timeout`, `error` (syntax/runtime), or invalid submission.
3. **Hidden Test Protection:** `questions.test_spec_json` hidden cases are never returned to `frontend/` (only `passed_tests`, `total_tests`, and public sample failure messages).
4. **Attempt Preservation & Versioning:** Every attempt and submission is preserved immutably with `assessment_version`, `scoring_version`, and `question_snapshot_json`. `readiness_scores` tracks both `latest_score` and `best_score` separately.

### Scoring Formula
For an assessment or skill with questions $q_1, \dots, q_n$ having positive weights $w_i$:

$$\text{Score} = 100 \times \frac{\sum_{i=1}^{n} w_i \cdot r_i}{\sum_{i=1}^{n} w_i}, \quad r_i \in [0, 1]$$

- **Gap Severity (`rubric-v1`, target = `70.0`):**
  - `score < 50.0` → `high`
  - `50.0 <= score < 70.0` → `medium`
  - `score >= 70.0` → `low` (no remediation required)

### Worked Examples
- **Example 1 (Mixed MCQ + Coding Partial Credit):**
  - Q1 (DBMS MCQ, weight `1.0`): Correct → $r_1 = 1.0$, awarded `1.0`.
  - Q2 (Python Code, weight `2.0`, 5 test cases): 3 passed, 2 failed → $r_2 = 3/5 = 0.6$, awarded `1.2`.
  - Q3 (SQL Query, weight `2.0`): Timeout (`> 3 s`) → $r_3 = 0.0$, awarded `0.0`.
  - **Total Score:** $100 \times (1.0 + 1.2 + 0.0) / (1.0 + 2.0 + 2.0) = 100 \times 2.2 / 5.0 = \mathbf{44.0}$ (`high` gap).
- **Example 2 (Re-Attempt Updating `latest_score` vs. `best_score`):**
  - Prior SQL `readiness_scores`: `latest_score = 44.0`, `best_score = 44.0`.
  - Student completes remediation and passes all 5 SQL test cases on Attempt 2 (`85.0`).
  - Updated: `latest_score = 85.0`, `best_score = 85.0`. If Attempt 3 scores `72.0`, `latest_score = 72.0` while `best_score` remains `85.0`.

---

## 4. PostgreSQL SQL Result-Set Comparison Rules (`P2.2-HIGH-02`)
- **Ordered Comparison:** When `test_spec_json.require_order = true` (e.g., question specifies `ORDER BY`), compare result rows as an **ordered list** of tuples.
- **Order-Independent Comparison:** When `require_order = false`, sort both expected and actual result sets canonically before comparing (multiset equality, preserving duplicate counts unless `DISTINCT` is tested).
- **Column & Type Rules:** Column count and names/aliases must match `test_spec_json`; numeric values compare within defined tolerance (`1e-6` for floats); `NULL` matches `NULL`.
- **Errors & Cleanup:** SQL syntax/runtime/timeout errors return sanitized PostgreSQL error messages (`awarded_score = 0`); the ephemeral schema/DB is dropped immediately in `finally`.
