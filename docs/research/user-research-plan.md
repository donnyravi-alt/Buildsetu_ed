# SkillBridge AI — User Research Plan (Revised)

> **Status:** Research Plan Ready for Execution (Zero Fabricated Results)  
> **Research Date:** 2026-12-24  
> **Methodological Note:** Exploratory pilot findings (n = 30–50) validate *local product usability and short-term learning lift* only; they **do not** constitute market-wide statistical validation.

---

## 1. Revised Behavioral Hypotheses & Support / Rejection Criteria

| ID | Behavioral Hypothesis | Supporting Evidence (Pass) | Rejecting Evidence (Fail / Pivot) |
| :--- | :--- | :--- | :--- |
| **H1 (Diagnostic Need)** | CSE/IT students who failed recent internship OAs cannot accurately self-identify their weak subtopics across Python, DSA, DBMS, and SQL prior to testing. | >= 60% of students show a >= 25% gap between self-rated confidence and actual diagnostic performance on >= 1 subject. | Students accurately predict their weak areas (>= 75% alignment) OR already use an existing diagnostic tool they are satisfied with. |
| **H2 (Remediation Behavior)** | Students will voluntarily complete targeted 15–30 min micro-remediation mapped to diagnosed gaps without external rewards. | >= 60% of pilot participants complete >= 2 recommended modules within 10 days AND improve re-test scores by >= 20%. | < 30% module completion OR no measurable score improvement on practical re-verification. |
| **H3 (Recruiter Trust)** | Internship recruiters will use a verifiable practical coding/SQL scorecard to shortlist applicants when shown concrete rubric + test-case evidence. | >= 50% of interviewed recruiters (min. 8–10) agree to test-screen >= 5 verified pilot profiles in an active hiring cycle. | Recruiters insist on running their own OA regardless of external scorecards, citing anti-cheat or internal-rubric policies. |

---

## 2. Neutral Student Interview Guide (Non-Leading, Behavioral)

1. Walk me through your last internship application from finding the role to the final outcome.
2. In your most recent online assessment (OA) or technical interview, what specific questions or topics (Python, DSA, DBMS, SQL, or other) did you encounter, and how did you prepare for them?
3. How did you decide what to study yesterday or last week? What tools or websites did you open?
4. When you get stuck on a topic, what do you do next, and how do you know when you have actually mastered it?
5. Tell me about a time you felt ready for an internship test and weren't — or vice versa. What surprised you?
6. What would make you trust (or distrust) a platform that claims to measure your internship readiness?

---

## 3. Neutral Recruiter Interview Guide (Non-Leading)

1. Walk me through how you shortlisted interns in your last hiring cycle. How many applications did you receive, and how many did you interview?
2. Which technical skills (e.g., Python, DSA, DBMS, SQL, debugging) most frequently separate interns you hire from those you reject?
3. What signals on a student's application do you currently trust most, and which ones do you ignore?
4. When you use (or don't use) coding assessment platforms, what works well and what frustrates your team?
5. Under what conditions, if any, would an external practical coding/SQL scorecard save your team screening time? What would make you reject it?

---

## 4. Student Survey & Sampling Strategy

- **Sampling Strategy:** Stratified convenience sample across Tier-1, Tier-2, and Tier-3 CSE/IT colleges (target `n >= 150` across 2nd–4th year students; record college tier, year, and prior OA attempts to control for selection bias).
- **Survey Items (Behavioral & Measurable):**
  1. Year (`1st`/`2nd`/`3rd`/`4th`) & Branch (`CSE`/`IT`/`Other`).
  2. Self-reported college tier (`Tier-1`/`Tier-2`/`Tier-3`/`Prefer not to say`).
  3. Number of internship applications submitted in the last 6 months (`0`, `1–5`, `6–20`, `20+`) and number of OAs/interviews received.
  4. Tools used in the last 30 days (multi-select: `LeetCode`, `GeeksforGeeks`, `HackerRank`, `GUVI`, `NxtWave`, `Coding Ninjas`, `PrepInsta`, `Internshala`, `Unstop`, `Coursera`, `YouTube`, `Other`).
  5. Last OA failure/difficulty breakdown (`Python`, `DSA`, `DBMS`, `SQL`, `Aptitude`, `N/A`).
  6. Pre-test confidence rating (1–5) per subject (Python, DSA, DBMS, SQL) — paired with optional 10-minute baseline mini-check to measure calibration gap.
  7. Hours/week spent preparing and preferred session length (`<20 min`, `20–45 min`, `45+ min`).

---

## 5. Exploratory Pilot Study (2 Weeks, `n = 30–50`)
- **Scope Boundary:** Results from this pilot will inform MVP iteration (`Diagnose → Learn → Verify`) and **will not** be generalized as market-wide demand proof.
- **Metrics Tracked:** Diagnostic completion %, self-confidence vs. score calibration gap, remediation module completion %, Day-14 practical re-verification score delta, and voluntary return rate.
