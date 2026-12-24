# SkillBridge AI — Research Quality Audit (Phase 2.1)

> **Audit Date:** 2026-12-24  
> **Reviewer Role:** Independent Senior Product Researcher & Market Analyst  
> **Scope:** Critical review of `docs/research/*.md` prior to MVP development.

---

## 1. Critical Errors & Unsupported Claims Found in Phase 2

1. **Unverified "3–6 month retraining lag" claim:** Earlier `problem-validation.md` attributed a "3–6 month onboarding/retraining lag" to NASSCOM without a primary report title, publication year, or URL. **Action taken:** Removed from verified evidence and reclassified as unverified anecdote.
2. **Discrepancy in CS/IT employability figure (~80% vs. ~66–68%+):** Secondary news coverage (`indiatoday.in`) cited ~78–80%, whereas primary Wheebox/ISR methodology (`wheebox.com`, WNET/G.E.T. >=60% threshold) records IT/CS domain employability around 66%–68%+ and blends aptitude/communication with domain knowledge. **Action taken:** Documented primary methodology, sample sizes, and conservative primary figures.
3. **Missing direct Indian competitors:** Initial competitor analysis omitted **GUVI (HCL)**, **Scaler**, **Mercer Mettl**, **SHL**, **HackerEarth**, and **TestGorilla**. Notably, GUVI already combines initial skill assessment + `CodeKata`/`SQLKata` + placement (`Zen Class`). **Action taken:** Added all 6 competitors and categorized into Direct, Indirect, and Substitute tiers.
4. **Leading interview questions & vague hypotheses:** Original student/recruiter questions primed respondents toward SkillBridge AI's solution ("Would a 20-minute diagnostic... be useful?"), and hypotheses lacked rejection criteria. **Action taken:** Rewrote into neutral behavioral questions with explicit pass/fail criteria.
5. **Premature two-sided marketplace scope in MVP:** Including full internship matching in MVP creates two-sided cold-start risk before verification credibility is proven. **Action taken:** Prioritized **Diagnose → Learn → Verify** first and deferred full matching to Phase B.

---

## 2. Source Reliability Assessment

| Source Group | Reliability | Limitation |
| :--- | :--- | :--- |
| **Mercer \| Mettl GSI 2025 & Wheebox ISR 2024–2026** | **High** (large `n`: 388K–1M+ students) | Macro indices blend aptitude/soft skills; they do not isolate Python/DSA/DBMS/SQL OA failure rates. |
| **Competitor Pricing & Feature Pages** | **Medium-High** | Public self-serve tiers are clear; enterprise pricing (Mettl, SHL) is quote-based and opaque. |
| **Secondary News Summaries** | **Low-Medium** | Often omit sample methodology or round numbers; used only where cross-checked. |

---

## 3. Research Limitations
- **Zero primary user research conducted yet:** No student interviews, recruiter interviews, or surveys have been executed. Market demand and willingness-to-pay remain **unvalidated hypotheses**.
- **Search-grounding redirect URLs:** Web search returned grounding summaries and domain citations rather than full PDF page numbers for ISR/GSI.

---

## 4. Outstanding Decisions
1. Execute the neutral student/recruiter interviews and `n >= 150` survey (`user-research-plan.md`).
2. Confirm whether **Diagnose → Learn → Verify** alone (without an initial two-sided job board) is approved as MVP Phase A.
3. Decide on brand naming to avoid collision with `skillbridgeai.io` / `skillsbridge.ai` / `skillbridge.net`.

---

## 5. Final Go / No-Go Recommendation for MVP Development

**CONDITIONAL NO-GO on full-scale engineering build; GO on a 2-week Concierge/Pre-Build Validation Pilot.**

- **Why not full build yet:** Macro employability reports do not prove that CSE/IT students will switch from free habits (LeetCode + GFG + Internshala) to SkillBridge AI, nor that recruiters will trust a new readiness score.
- **Recommended next step:** Execute `user-research-plan.md` (10–15 student interviews, 8–10 recruiter interviews, `n >= 150` survey, and a 2-week `n = 30–50` pilot on Python/DSA/DBMS/SQL) before committing engineering sprints to production infrastructure.
