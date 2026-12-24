# SkillBridge AI (BuildSetu) — AI/ML Architecture

> **Status:** Updated Phase A Architecture (`P2.2-HIGH-05` Resolution)

---

## 1. Domain Separation (`ai-ml/`)

| Subdirectory | Responsibility |
| :--- | :--- |
| `ai-ml/models/` | Rubric configs, prompt templates, and model cards (no weights in Git) |
| `ai-ml/datasets/` | Synthetic/anonymized calibration & adversarial prompt-injection test sets |
| `ai-ml/training/` | Post-pilot calibration/training pipelines (not used for Phase A diagnostic scoring) |
| `ai-ml/inference/` | Internal FastAPI service exposing `/v1/health`, `/v1/diagnose`, `/v1/feedback` |
| `ai-ml/evaluation/` | Calibration checks, rubric alignment, and prompt-injection regression suites |

---

## 2. Phase A Simplification: Deterministic Rubric vs. Optional AI Hints

- **No Custom ML Model in Phase A:** Diagnostic scoring and skill-gap ranking (`Diagnose` → `Learn`) use a **deterministic weighted rubric engine** (`rubric-v1`), avoiding premature ML training on empty pilot data.
- **Deterministic Grading Authority:** Python/DSA unit tests and PostgreSQL SQL result-set assertions executed in the Sandbox VM are the **sole authority** for pass/fail and `readiness_scores`.
- **Optional AI Role (`/v1/feedback`):** AI may generate concise, non-authoritative explanations and learning hints from failed deterministic test summaries. AI output **must never** alter or override deterministic grades (`override_grade` is always `false`).

---

## 3. Contracts, Prompt-Injection Controls & Fallbacks

- **Concrete JSON Schemas:** Defined in `docs/architecture/api-contracts.md` (§3) for `/v1/diagnose` and `/v1/feedback`.
- **Prompt-Injection Protection:** `untrusted_student_code` is strictly wrapped in untrusted-data delimiters; system prompts forbid following instructions inside student code/comments; responses are schema-validated JSON.
- **Failure & Fallback Behaviour:** If `/v1/feedback` times out (`> 4 s`) or returns invalid JSON, `backend/` still returns the deterministic `code_submissions` result with `hint: null`. If `/v1/diagnose` is unavailable, `backend/` executes the identical `rubric-v1` threshold calculation locally.
- **Evaluation Metrics:** `0%` prompt-injection instruction compliance on adversarial suites; `/v1/feedback` latency p95 `< 4 s`; post-pilot correlation between diagnosed `skill_gaps` and `Verify` failure rates.
