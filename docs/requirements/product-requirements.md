# ASCENDARY (BuildSetu) — Product Requirements

> **Status:** Approved Core Scope — Official Brand Updated to **ASCENDARY** *(supersedes SkillBridge AI; brand philosophy: `DISCOVER → DEVELOP → DEMONSTRATE → RISE`)*  
> **Source Basis:** `AGENTS.md`, `MEMORY.md`, `docs/project/PROJECT_CONTEXT.md`, `docs/research/mvp-differentiation.md`

---

## 1. Product Vision & Problem Statement

- **Repository / Project:** BuildSetu
- **Product Name:** **ASCENDARY** *(formerly SkillBridge AI)*
- **Brand Philosophy:** `DISCOVER → DEVELOP → DEMONSTRATE → RISE`
- **Target Audience:** Indian CSE/IT college students (initially 2nd–4th year students preparing for technical internships).
- **Initial Skill Scope:** **Python, DSA, DBMS, and SQL**.
- **Problem Statement:** CSE/IT college students frequently rely on fragmented self-study tools (tutorials, DSA problem banks, and unverified internship portals) without knowing which specific subtopics cause them to fail online assessments (OAs) or how to prove practical coding/SQL readiness to recruiters. *(Note: Market demand remains a hypothesis pending the `docs/research/user-research-plan.md` pilot.)*
- **Approved Product Workflow:** `1. Diagnose → 2. Learn → 3. Verify → 4. Match → 5. Improve`.

---

## 2. Target Users & Stakeholders

| Stakeholder / User Segment | Role in SkillBridge AI | Status |
| :--- | :--- | :--- |
| **CSE/IT Students (Primary)** | Complete diagnostics, follow gap-targeted micro-learning, pass practical code/SQL verification, track readiness | **Approved** |
| **Internship Recruiters (Phase B)** | Review verified student readiness profiles and post/match entry-level internships | **Approved (Deferred to Phase B)** |
| **Platform Administrators** | Manage skill taxonomy, question banks, learning modules, and audit/system health | **Approved** |

---

## 3. Approved MVP Scope vs. Exclusions

### MVP Phase A (Core Proof-of-Value: `Diagnose → Learn → Verify → Improve`)
- **Student Profiles:** Academic year, branch, target roles, and skill baseline.
- **AI Assessment & Gap Analysis (`Diagnose`):** Scoped diagnostic across Python, DSA, DBMS, and SQL producing a topic-level gap report.
- **Personalized Learning (`Learn`):** Gap-targeted micro-remediation recommendations mapped to weak subtopics.
- **Practical Coding Verification (`Verify`):** Isolated Python/DSA unit-test execution and SQL query execution against seeded schemas.
- **Readiness Dashboard (`Improve`):** Transparent topic-level readiness score updated on every verified attempt.

### MVP Phase B (After Verification Credibility Is Proven)
- **Internship Matching (`Match`):** Matching verified readiness profiles to entry-level internships (deferred from Phase A to avoid premature two-sided marketplace cold-start overhead).

### Explicit MVP Exclusions
- Live 1-on-1 video mentoring or human proctoring marketplaces.
- Multi-file full-stack cloud IDEs.
- Mass-recruiter aptitude/verbal prep.
- Languages/tracks beyond Python, DSA, DBMS, and SQL.
- Full B2B Applicant Tracking System (ATS) suite.

---

## 4. Remaining Unresolved Decisions (`TBD`)
1. **Primary Validation Gate:** Pilot outcomes from `docs/research/user-research-plan.md`.
2. **Technology Stack:** Final selection under `ADR-0002`.
3. **Monetization Model:** Free student tier vs. freemium vs. recruiter-side pricing (`TBD`).
4. **Brand Naming:** Whether to qualify "SkillBridge AI" under **BuildSetu** due to existing name collisions (`docs/research/market-validation.md`).
