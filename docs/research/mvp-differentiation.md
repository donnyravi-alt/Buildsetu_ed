# SkillBridge AI — MVP Differentiation (Revised)

> **Research Date:** 2026-12-24  
> **Strategic Priority:** Prove **Diagnose → Learn → Verify** first; treat **Internship Matching** as a later stage once verification trust is established.

---

## 1. Phased MVP Prioritization

### Phase A (Core Proof-of-Value): Diagnose → Learn → Verify
1. **Diagnose:** Scoped AI assessment across **Python, DSA, DBMS, and SQL** producing a granular topic-level gap map.
2. **Learn:** Targeted 15–30 minute micro-remediation modules mapped directly to diagnosed weak subtopics.
3. **Verify:** Practical coding & SQL execution checks in an isolated sandbox, updating a transparent **Readiness Dashboard**.

### Phase B (Later Stage — After Verification Credibility): Match → Improve
- **Internship Matching:** Deferred as a full two-sided marketplace until the verification score is trusted by pilot recruiters and student cohorts reach critical mass. Initial MVP can display curated/tagged internship readiness benchmarks without building a full ATS.

---

## 2. Competency Measurement & Verification Requirements
- **Python & DSA:** Automated unit-test execution (correctness + edge cases + basic complexity checks), not MCQs alone.
- **SQL & DBMS:** Real query execution against seeded relational schemas + conceptual normalization/indexing/transaction checks.
- **Integrity Baseline:** Randomized problem variants, execution-time/paste telemetry, and transparent rubric scoring so recruiters can inspect *what* was verified.

---

## 3. Smallest Experiment Capable of Proving Value (Pre-Build / Concierge MVP)
Before building full production infrastructure:
- Run a **2-week cohort of 30–50 CSE/IT students** using a lightweight diagnostic (Python, DSA, DBMS, SQL), curated micro-remediation links, and a practical re-test at Day 14.
- **Success Signal:** Measurable score improvement (>=20% delta on weak topics) AND >=60% voluntary completion without monetary incentives.

---

## 4. Build vs. Integrate Strategy

| Capability | Recommendation | Rationale |
| :--- | :--- | :--- |
| **Diagnostic & Gap Engine** | **Build Internally** | Core IP connecting Python/DSA/DBMS/SQL taxonomy to remediation |
| **Readiness Dashboard** | **Build Internally** | Primary student-facing value artifact |
| **Code & SQL Execution Sandbox** | **Integrate** | Commodity infra; high security risk if built from scratch |
| **Learning Content** | **Curate + Targeted Micro-Modules** | Avoid building a full MOOC library before validating demand |
| **Internship Marketplace** | **Defer / Integrate Curated Feeds** | Avoid premature two-sided marketplace cold-start overhead |
