# SkillBridge AI (BuildSetu) — Database Architecture

> **Status:** Approved PostgreSQL Schema Blueprint (`ADR-0002` — Phase 2.2 Resolution)

---

## 1. Engine & Responsibilities (`database/`)
- **Primary Database:** **PostgreSQL** (`database/migrations/` using Alembic forward-only migrations).
- **Pilot Job Queue:** `jobs` table queried via `SELECT ... FOR UPDATE SKIP LOCKED` so `backend/` and the pull-based Sandbox Worker coordinate without Redis.

---

## 2. SkillBridge AI Domain Entities

| Entity | Purpose | Key Fields & Constraints |
| :--- | :--- | :--- |
| `users` | Auth accounts & roles | `id` (UUID PK), `email` (UK), `password_hash`, `role` (`student`/`admin`/`recruiter`), `is_active`, `created_at` |
| `student_profiles` | Student academic context (created atomically with `student` registration) | `id` (UUID PK), `user_id` (FK → `users.id`, UK), `branch`, `graduation_year`, `college_tier`, `target_role`, `updated_at` |
| `skills` | Approved Phase A skills | `id` (UUID PK), `slug` (UK: `python`, `dsa`, `dbms`, `sql`), `name`, `is_active` |
| `topics` | Granular subtopics per skill | `id` (UUID PK), `skill_id` (FK → `skills.id`), `slug`, `name`, `difficulty_level` (`UNIQUE(skill_id, slug)`) |
| `questions` | Diagnostic & verification items | `id` (UUID PK), `topic_id` (FK → `topics.id`), `question_type` (`mcq`/`python_code`/`sql_query`), `version` (int), `prompt`, `options_json` (nullable), `test_spec_json` (hidden tests + SQL order flag), `is_active` |
| `assessments` | Versioned diagnostic templates | `id` (UUID PK), `title`, `version` (int), `scoring_version` (varchar), `is_active`, `created_at` (`UNIQUE(title, version)`) |
| `assessment_questions` | Assessment-to-question mapping (`P2.2-CRIT-01`) | `id` (UUID PK), `assessment_id` (FK → `assessments.id`), `question_id` (FK → `questions.id`), `assessment_version` (int), `display_order` (int), `weight` (numeric), `UNIQUE(assessment_id, question_id)` & `UNIQUE(assessment_id, display_order)` |
| `assessment_attempts` | Student diagnostic sessions + reproducible snapshot | `id` (UUID PK), `student_id` (FK → `student_profiles.id`), `assessment_id` (FK → `assessments.id`), `assessment_version` (int), `scoring_version` (varchar), `question_snapshot_json` (JSONB), `status` (`in_progress`/`submitted`/`scored`), `total_score` (numeric), `started_at`, `submitted_at` |
| `code_submissions` | Practical `Verify` code/SQL runs | `id` (UUID PK), `student_id` (FK → `student_profiles.id`), `question_id` (FK → `questions.id`), `attempt_id` (FK nullable → `assessment_attempts.id`), `idempotency_key` (varchar, nullable), `language` (`python`/`sql`), `source_code`, `status` (`queued`/`running`/`passed`/`failed`/`timeout`/`error`), `passed_tests` (int), `total_tests` (int), `awarded_score` (numeric), `stdout_truncated`, `stderr_truncated`, `runtime_ms` (int), `created_at` |
| `attempt_answers` | Per-question student answers & grading (`P2.2-CRIT-01`) | `id` (UUID PK), `attempt_id` (FK → `assessment_attempts.id`), `question_id` (FK → `questions.id`), `selected_option` (varchar, nullable), `submission_id` (FK nullable → `code_submissions.id`), `is_correct` (boolean), `awarded_score` (numeric), `max_score` (numeric), `answered_at`, `UNIQUE(attempt_id, question_id)` |
| `skill_gaps` | Diagnosed topic-level deficits | `id` (UUID PK), `student_id` (FK → `student_profiles.id`), `topic_id` (FK → `topics.id`), `attempt_id` (FK → `assessment_attempts.id`), `current_score` (`0–100`), `target_score` (`0–100`), `severity` (`high`/`medium`/`low`), `created_at` |
| `learning_modules` | Curated micro-remediation units | `id` (UUID PK), `topic_id` (FK → `topics.id`), `title`, `duration_min`, `content_url`, `is_active` |
| `learning_recommendations` | Personalized `Learn` assignments | `id` (UUID PK), `student_id` (FK → `student_profiles.id`), `gap_id` (FK → `skill_gaps.id`), `module_id` (FK → `learning_modules.id`), `status` (`pending`/`in_progress`/`completed`), `updated_at` |
| `readiness_scores` | Latest & best verified readiness (`P2.2-HIGH-04`) | `id` (UUID PK), `student_id` (FK → `student_profiles.id`), `skill_id` (FK nullable → `skills.id`; null = overall), `latest_score` (`0–100`), `best_score` (`0–100`), `verified_count` (int), `scoring_version` (varchar), `updated_at` (`UNIQUE(student_id, skill_id)`) |
| `jobs` | PostgreSQL `SKIP LOCKED` async job queue | `id` (UUID PK), `user_id` (FK → `users.id`), `job_type` (`code_verify`/`sql_verify`), `submission_id` (FK nullable → `code_submissions.id`), `idempotency_key` (varchar), `status` (`queued`/`running`/`completed`/`failed`/`expired`), `retry_count` (int), `error_code`, `expires_at`, `created_at`, `completed_at` |
| `audit_logs` | Security & operational audit trail | `id` (UUID PK), `user_id` (FK → `users.id`), `action`, `resource`, `request_id`, `created_at` |

---

## 3. Entity-Relationship Diagram

```mermaid
erDiagram
    USERS ||--o| STUDENT_PROFILES : owns
    USERS ||--o{ AUDIT_LOGS : generates
    USERS ||--o{ JOBS : triggers
    SKILLS ||--o{ TOPICS : contains
    TOPICS ||--o{ QUESTIONS : tests
    TOPICS ||--o{ LEARNING_MODULES : teaches
    ASSESSMENTS ||--o{ ASSESSMENT_QUESTIONS : defines
    QUESTIONS ||--o{ ASSESSMENT_QUESTIONS : included_in
    STUDENT_PROFILES ||--o{ ASSESSMENT_ATTEMPTS : takes
    ASSESSMENTS ||--o{ ASSESSMENT_ATTEMPTS : instantiates
    ASSESSMENT_ATTEMPTS ||--o{ ATTEMPT_ANSWERS : records
    QUESTIONS ||--o{ ATTEMPT_ANSWERS : answered_by
    CODE_SUBMISSIONS ||--o| ATTEMPT_ANSWERS : grades
    CODE_SUBMISSIONS ||--o{ JOBS : queued_as
    STUDENT_PROFILES ||--o{ CODE_SUBMISSIONS : submits
    ASSESSMENT_ATTEMPTS ||--o{ SKILL_GAPS : produces
    SKILL_GAPS ||--o{ LEARNING_RECOMMENDATIONS : drives
    STUDENT_PROFILES ||--o{ READINESS_SCORES : tracks
```

---

## 4. Essential Indexes & Lifecycle
- **Unique Indexes:** `users(email)`, `student_profiles(user_id)`, `skills(slug)`, `topics(skill_id, slug)`, `assessment_questions(assessment_id, question_id)`, `attempt_answers(attempt_id, question_id)`, `readiness_scores(student_id, skill_id)`, `jobs(user_id, idempotency_key)` (partial where `idempotency_key IS NOT NULL`).
- **Query Indexes:** `assessment_attempts(student_id, created_at)`, `code_submissions(student_id, question_id, created_at)`, `skill_gaps(student_id, severity, created_at)`, `learning_recommendations(student_id, status)`, `jobs(status, expires_at, created_at)` for `FOR UPDATE SKIP LOCKED` worker polling.
- **SQL Sandbox Isolation:** SQL assessments run against ephemeral databases/schemas inside the Sandbox VM PostgreSQL instance (never the production database).
