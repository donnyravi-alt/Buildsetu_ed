# ASCENDARY — Milestone 7 Skill Intelligence Centre Implementation

> **Status:** Implemented locally on `feature/frontend` (uncommitted; awaiting owner review & approval)
> **Last Updated:** 2026-12-25
> **Baseline Commit (Pushed):** `3d89344189e699f39e9e8077094b73f6512a8be6` (`3d89344`)
> **Note:** Milestones 5 and 6 local changes remain uncommitted alongside Milestone 7 and are preserved intact.

---

## 1. Objective & Journey Role

The Skill Intelligence Centre serves the **Discover** stage of ASCENDARY's journey:

**Discover → Develop → Demonstrate → Rise**

It connects student skill discovery (`/intelligence/skills`), individual competency & prerequisite inspection (`/intelligence/skills/:skillId`), deterministic gap analysis (`/intelligence/gaps`), evidence-oriented readiness (`/intelligence/readiness`), and prioritized development recommendations (`/intelligence/recommendations`) directly to the **Learning Workspace** (`/learning/*`), **Assessment Workspace** (`/assessments/*`), **Student Dashboard** (`/dashboard`), **Roadmap** (`/roadmap`), and **Progress** (`/progress`).

Default states reflect backend unavailability honestly: zero fabricated scores, percentages, rankings, placement probabilities, or fake AI diagnoses appear unless the user or unit test explicitly activates a clearly labelled illustrative demonstration overlay.

---

## 2. Implemented Routes

| Route | Component | Access Boundary | Behavior |
| :--- | :--- | :--- | :--- |
| `/intelligence` | `IntelligenceOverviewPage` | `ProtectedRoute` / `DevPreviewShell` | Overview (`<h1>` `Skill Intelligence`), sub-module navigation cards, `SkillProfile`, `SkillCategoryBreakdown` SVG distribution, `CompetencyMap` SVG + prerequisite matrix, honest gap/readiness/recommendations summaries, connected platform links, loading/error states, opt-in demo overlay |
| `/intelligence/skills` | `SkillsDirectoryPage` | `ProtectedRoute` / `DevPreviewShell` | Browsable directory across 6 configurable categories, live search, clear-filters recovery, empty-catalog state, `SkillCard` grid with related links |
| `/intelligence/skills/:skillId` | `SkillDetailPage` | `ProtectedRoute` / `DevPreviewShell` | Skill category, honest competency status (`Not assessed yet` by default), competencies, learning objectives, clickable prerequisite & related skills, direct Learning Workspace & Assessment Workspace links |
| `/intelligence/gaps` | `SkillGapsPage` | `ProtectedRoute` / `DevPreviewShell` | Renders all 6 states (`no_profile` default, `analysis_pending`, `analysis_available`, `analysis_failed`, `no_gaps`, `insufficient_info`) + SVG current-vs-target comparison bars & direct learning/verification actions |
| `/intelligence/readiness` | `ReadinessPage` | `ProtectedRoute` / `DevPreviewShell` | Renders all 4 states (`unavailable` default, `pending`, `available`, `error`) + SVG competency coverage & per-domain readiness bars strictly without placement or salary fabrication |
| `/intelligence/recommendations` | `RecommendationsPage` | `ProtectedRoute` / `DevPreviewShell` | Renders all 4 states (`unavailable` default, `pending`, `available`, `error`) + prioritized `RecommendationCard` rationale & cross-workspace links |
| `/intelligence/*` (invalid IDs / paths) | `IntelligenceNotFound` | `ProtectedRoute` / `DevPreviewShell` | Calm recovery view reusing shared `EmptyState` |

### Minimal Routing & Shell Modifications (Milestone 7)
- `frontend/src/app/App.tsx`: mapped `/intelligence` route to `/intelligence/*`.
- `frontend/src/features/dashboard/DashboardShell.tsx`: mounted `IntelligenceRouter` when `routeMeta.path === "/intelligence"`.
- `frontend/tests/DevPreview.test.tsx`: updated `/intelligence` `<Route>` entries to `/intelligence/*` so nested route tests emit zero React Router warnings.

---

## 3. Component & Data Architecture

### Types (`frontend/src/types/intelligence.ts`)
- Strict interfaces/unions for configurable `SkillCategoryMeta` (`programming`, `dsa`, `databases`, `cs_fundamentals`, `problem_solving`, `communication_professional`), `SkillNode`, `SkillCompetencySnapshot` (nullable scores), `SkillGapItem`, all 6 `GapAnalysisStatus` variants, all 4 `ReadinessStatus` variants, `DomainReadinessItem`, all 4 `RecommendationsStatus` variants, `DevelopmentRecommendationItem`, and `IntelligenceSnapshot`.

### Service Boundary (`frontend/src/services/intelligenceService.ts`)
- Documents approved contracts from `docs/architecture/api-contracts.md` (`ADR-0002`) without inventing unapproved endpoints:
  - `GET /api/v1/readiness`
  - `GET /api/v1/gaps`
  - `GET /api/v1/learning/recommendations`
  - `PATCH /api/v1/learning/recommendations/{id}`
  - `GET /api/v1/questions`, `POST /api/v1/diagnostics/attempts`
  - Backend deterministic rubric context (`POST /v1/diagnose`, `override_grade: false`)
- `IS_INTELLIGENCE_BACKEND_CONNECTED = false` ensures `getInitialIntelligenceSnapshot()`, `getInitialGapsState()`, `getInitialReadinessState()`, and `getInitialRecommendationsState()` return honest unassessed / unavailable defaults with zero storage writes.

### Fixtures (`frontend/src/services/intelligenceFixtures.ts`)
- `SKILL_CATEGORIES`: 6 configurable categories, clearly distinguishing core MVP assessment domains (`Python`, `DSA`, `DBMS`, `SQL`) from broader catalog context areas (`CS Fundamentals`, `Problem Solving`, `Communication and Professional Skills`).
- `SKILL_CATALOG`: 9 interconnected skills (`competency.status: "not_assessed"` by default) linking directly to real Milestone 5 Learning lessons and Milestone 6 Assessments.
- Isolated opt-in / test demo fixtures (`ILLUSTRATIVE_DEMO_GAPS`, `ILLUSTRATIVE_DEMO_READINESS`, `ILLUSTRATIVE_DEMO_RECOMMENDATIONS`, `ILLUSTRATIVE_DEMO_OVERVIEW_SNAPSHOT`), each flagged `isIllustrative: true` and never activated automatically.

### Visualisations & Components (`frontend/src/features/intelligence/`)
- Pure accessible SVG + Tailwind CSS visualisations using official ASCENDARY colors (`#153D32`, `#102E26`, `#E9DFC9`, `#F7F5EF`, `#8CA995`, `#252C28`, `#B88B55`) without introducing extra chart libraries:
  - `SkillCategoryBreakdown.tsx` — SVG catalog-vs-assessed category distribution bars.
  - `CompetencyMap.tsx` — 3-stage SVG skill progression schematic (`01 · Foundations` → `02 · Core Fluency` → `03 · Synthesis`) paired with interactive skill links.
  - `SkillGapAnalysis.tsx` — SVG current-vs-target comparison bars (when gap data exists) + 6-state renderer + opt-in demo toggle.
  - `ReadinessBreakdown.tsx` — SVG competency coverage & per-domain readiness bar chart (when readiness data exists) + 4-state renderer + opt-in demo toggle.
- Additional components: `IntelligenceBreadcrumb.tsx`, `IntelligenceHeader.tsx`, `IntelligenceNotFound.tsx`, `SkillProfile.tsx`, `SkillCard.tsx`, `RecommendationCard.tsx`.

---

## 4. Verification Summary

### Automated Quality Checks (`BuildSetu/frontend/`)
- `npm run typecheck` (`tsc --noEmit`): **PASS (`0` errors)**
- `npm run lint` (`eslint .`): **PASS (`0` errors, `0` warnings)**
- `npm test` (`vitest run`): **PASS (`8/8` test files, `69/69` tests — includes `12` new tests in `SkillIntelligence.test.tsx`)**
- `npm run build` (`tsc -b && vite build`): **PASS (`4.45s`; CSS `60.37 kB` / gzip `12.53 kB`, JS `649.73 kB` / gzip `171.50 kB`)**
- Preview-bundle leak scan (`dist/assets/*.js`): **`PROD_BUNDLE_CLEAN: 0 preview strings or chunks`**

### Browser QA (`scratch/verify-m7-qa.mjs` via Headless Edge)
- 5-viewport overview sweep (`1440×900`, `1280×800`, `768×1024`, `390×844`, `360×800`): `overflow: false` on all 5 viewports, `7` accessible `svg[role="img"]` elements rendered cleanly, `activeSidebarIntelligence: "page"`.
- Verified Skills Directory (`9` cards, `7` category buttons), Skill Detail (`Python Functions & Control Flow` direct Learning + Assessment links), Gap Analysis honest `no_profile` default + opt-in demo (`1440×900` & `390×844`), Readiness honest default + opt-in demo, Recommendations honest default + opt-in demo, invalid skill recovery, and regressions (`/dashboard`, `/learning`, `/assessments`, `/` landing page, and production `/intelligence/gaps` redirect → `/login?next=%2Fintelligence%2Fgaps`). Zero non-font console/page errors (`consoleErrors: []`).

---

## 5. Known Limitations & Remaining Work

- Backend diagnostic/gap/readiness/recommendation endpoints (`GET /api/v1/readiness`, `GET /api/v1/gaps`, `GET /api/v1/learning/recommendations`) are not implemented or connected yet.
- Vite main JS chunk is `649.73 kB` (`>500 kB` threshold); route-level code-splitting is deferred to Milestone 9 / optimization.
- Visualisations use lightweight native SVG/CSS instead of a heavy third-party charting library; sufficient for current tabular/bar/schematic needs.
- Owner visual review and physical mobile touch validation remain pending.
- Milestone 8 (Supporting Pages) and Milestone 9 (Full Integration & Final QA) remain to be implemented.
