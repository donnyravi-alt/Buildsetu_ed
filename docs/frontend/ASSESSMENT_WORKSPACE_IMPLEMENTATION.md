# ASCENDARY — Milestone 6 Assessment Workspace Implementation

> **Status:** Implemented locally on `feature/frontend` (uncommitted; awaiting owner review & approval)
> **Last Updated:** 2026-12-25
> **Baseline Commit (Pushed):** `3d89344189e699f39e9e8077094b73f6512a8be6` (`3d89344`)
> **Note:** Milestone 5 (Learning Workspace) local changes remain uncommitted alongside Milestone 6 and are kept clearly separated below.

---

## 1. Objective & Journey Role

The Assessment Workspace delivers the student-facing **Demonstrate** stage of:

**Discover → Develop → Demonstrate → Rise**

It connects discovery (`/assessments`), assessment details and instructions (`/assessments/:assessmentId`), the split-pane coding/SQL workspace (`/assessments/:assessmentId/workspace`), and evaluation results (`/assessments/:assessmentId/results`) inside the existing framed `AppShell`, preserving `ProtectedRoute` in production and the isolated dev-only `DevPreviewShell` for local visual inspection.

No backend code execution, grading engine, or submission persistence exists yet. All default states reflect that honestly.

---

## 2. Implemented Routes

| Route | Component | Access Boundary | Behavior |
| :--- | :--- | :--- | :--- |
| `/assessments` | `AssessmentOverviewPage` | `ProtectedRoute` / `DevPreviewShell` | Catalog overview (`<h1>` `Assessments`), configurable categories, search, difficulty & availability filters, loading/error/empty/no-results/no-available states, illustrative disclosure |
| `/assessments/:assessmentId` | `AssessmentDetailsPage` | `ProtectedRoute` / `DevPreviewShell` | Full description, objectives, evaluated skills, instructions, resources, submission requirements, rules, backend contract disclosure, state-specific launch banner (`available`, `upcoming`, `completed`, `unavailable`) |
| `/assessments/:assessmentId/workspace` | `AssessmentWorkspacePage` | `ProtectedRoute` / `DevPreviewShell` (`containerWidth="wide"`) | Split-pane header, collapsible instructions, problem navigator, problem statement (`renderInlineCode`, `CodeBlock` reuse, SQL tables, examples), native `CodeEditor`, `LanguageSelector`, `SubmissionControls`, `ExecutionFeedback`, `TestCasePanel` |
| `/assessments/:assessmentId/results` | `AssessmentResultsPage` | `ProtectedRoute` / `DevPreviewShell` | Honest default `no_results` / `results_unavailable`, plus full rendering for `available` (demo-bannered when illustrative), `evaluation_pending`, and `evaluation_failed` |
| `/assessments/*` (invalid IDs / deep unknown paths) | `AssessmentNotFound` | `ProtectedRoute` / `DevPreviewShell` | Calm recovery view reusing `EmptyState` |

### Minimal Existing Routing Modifications (Milestone 6)
- `frontend/src/app/App.tsx`: mapped `/assessments` route to `/assessments/*` (mirroring Milestone 5's `/learning/*`).
- `frontend/src/features/dashboard/DashboardShell.tsx`: mounted `AssessmentRouter` on `routeMeta.path === "/assessments"` and set `containerWidth="wide"` exclusively on `/assessments/*/workspace`.
- `frontend/tests/DevPreview.test.tsx`: updated `/assessments` test `<Route>` entries to `/assessments/*` to prevent React Router descendant-route warnings.

---

## 3. Architecture & File Separation

### Types (`frontend/src/types/assessment.ts`)
- Strict types for `AssessmentCategoryId`, `AssessmentCategoryMeta`, `AssessmentDifficulty`, `AssessmentAvailability`, `AssessmentStatusKind`, `AssessmentLanguageId` (`"python" | "sql"`), `ProblemContentBlock`, `SampleTestCase`, `AssessmentProblem`, `AssessmentDefinition`, all 8 `ExecutionFeedbackStatus` values, `SubmissionState`, `AssessmentResultsStateKind` (5 states), `AssessmentResultSnapshot`, and `AssessmentOverviewState`.
- **Structural security invariant:** hidden test case inputs and expected outputs are absent from TypeScript types — only `hiddenTestCount: number` metadata is allowed client-side.

### Service Boundary (`frontend/src/services/assessmentService.ts`)
- Documents approved endpoints from `docs/architecture/api-contracts.md` (`ADR-0002`) without inventing new endpoints:
  - `GET /api/v1/questions`
  - `POST /api/v1/diagnostics/attempts`
  - `GET /api/v1/diagnostics/attempts/{id}`
  - `POST /api/v1/diagnostics/attempts/{id}/submit`
  - `POST /api/v1/submissions`
  - `GET /api/v1/submissions/{id}`
  - `GET /api/v1/jobs/{id}`
  - `GET /api/v1/readiness`
  - `GET /api/v1/gaps`
- `IS_EXECUTION_BACKEND_CONNECTED = false` keeps `Run Code` and `Submit Assessment` honestly disabled until the backend and isolated sandbox worker are live.
- `requestCodeExecution(...)` and `submitAssessmentAttempt(...)` return honest unavailable responses; zero `localStorage`/`sessionStorage` persistence and zero in-browser code execution.
- `getInitialAssessmentResults(assessment)` returns `no_results` for available assessments and `results_unavailable` for upcoming/unavailable entries — never inventing scores.

### Isolated Illustrative Fixtures (`frontend/src/services/assessmentFixtures.ts`)
- Configurable `ASSESSMENT_CATEGORIES` (`5` categories: Programming, Data Structures and Algorithms, Database Management, SQL, General Technical Knowledge).
- `5` illustrative assessments (every record flagged `isIllustrative: true`):
  1. `py-functions-check` — *Python Functions & Edge-Case Verification* (`available`, `preview_only`, 2 Python coding problems, sample tests + `hiddenTestCount` only)
  2. `sql-joins-practical` — *SQL Joins & Grouping Practical* (`available`, `preview_only`, 2 SQL query problems with schema tables, sample tests + `hiddenTestCount` only)
  3. `dsa-arrays-diagnostic` — *Arrays, Hashing & Complexity Check* (`upcoming`, 0 interactive problems published yet)
  4. `dbms-normalization-review` — *DBMS Normalization & Keys Review* (`unavailable`, pending `POST /api/v1/diagnostics/attempts`)
  5. `general-technical-baseline` — *Core Technical Readiness Baseline* (`upcoming`, pending diagnostic snapshot & rubric API)
- Unit-test-only demo fixtures (never returned by default): `ILLUSTRATIVE_DEMO_RESULT_FIXTURE` and `ILLUSTRATIVE_EXECUTION_FEEDBACK_SAMPLES` (all 8 feedback statuses).

### Feature Components (`frontend/src/features/assessments/`)
- `AssessmentRouter.tsx`
- `pages/`: `AssessmentOverviewPage.tsx`, `AssessmentDetailsPage.tsx`, `AssessmentWorkspacePage.tsx`, `AssessmentResultsPage.tsx`
- `components/`: `AssessmentBreadcrumb.tsx`, `AssessmentStatus.tsx`, `AssessmentNotFound.tsx`, `AssessmentCategoryNavigation.tsx`, `AssessmentFilters.tsx`, `AssessmentCard.tsx`, `AssessmentInstructions.tsx`, `ProblemNavigation.tsx`, `ProblemStatement.tsx` (reuses `CodeBlock` from Learning Workspace), `LanguageSelector.tsx`, `CodeEditor.tsx` (native accessible `<textarea>`, line gutter, Tab/Shift+Tab indentation, copy, reset, clear, internal horizontal scroll), `TestCasePanel.tsx` (sample tabs, expand/collapse, locked hidden-test separation), `ExecutionFeedback.tsx` (all 8 states), `SubmissionControls.tsx` (inline confirm/cancel, disabled & honest notice when backend unavailable), `AssessmentResults.tsx` (all 5 states)
- `utils/`: `renderInlineCode.tsx` (XSS-safe inline backtick-to-`<code>` renderer; zero `dangerouslySetInnerHTML`)

---

## 4. Separation of Milestone 5 vs. Milestone 6 Uncommitted Changes

- **Milestone 5 (Learning Workspace — preserved intact):** `docs/frontend/LEARNING_WORKSPACE_IMPLEMENTATION.md`, `frontend/src/types/learning.ts`, `frontend/src/services/{learningFixtures,learningService}.ts`, `frontend/src/features/learning/`, `frontend/tests/LearningWorkspace.test.tsx`.
- **Milestone 6 (Assessment Workspace — added in this pass):** `docs/frontend/ASSESSMENT_WORKSPACE_IMPLEMENTATION.md`, `frontend/src/types/assessment.ts`, `frontend/src/services/{assessmentFixtures,assessmentService}.ts`, `frontend/src/features/assessments/`, `frontend/tests/AssessmentWorkspace.test.tsx`.
- **Shared files touched across M5 & M6:** `docs/project/DEVELOPMENT_STATE.md`, `frontend/src/app/App.tsx`, `frontend/src/features/dashboard/DashboardShell.tsx`, `frontend/tests/DevPreview.test.tsx`.

---

## 5. Verification Results

### Automated Checks (`BuildSetu/frontend/`)
- `npm run typecheck` (`tsc --noEmit`): **PASS (`0` errors)**
- `npm run lint` (`eslint .`): **PASS (`0` errors, `0` warnings)**
- `npm test` (`vitest run`): **PASS (`7/7` files, `57/57` tests)**
  - `LandingPage.test.tsx`: `8` passed
  - `StudentDashboard.test.tsx`: `6` passed
  - `DashboardFoundation.test.tsx`: `7` passed
  - `AuthFlow.test.tsx`: `12` passed
  - `LearningWorkspace.test.tsx`: `6` passed
  - `DevPreview.test.tsx`: `4` passed
  - `AssessmentWorkspace.test.tsx`: `14` passed
- `npm run build` (`tsc -b && vite build`): **PASS (`3.81s`, CSS `59.37 kB` / gzip `12.41 kB`, JS `565.48 kB` / gzip `156.85 kB`)**
- Production preview-leak check (`dist/assets/*.js`): **`PROD_BUNDLE_CLEAN: 0 preview strings or chunks`**

### Browser QA (Headless Edge + Puppeteer)
- **Full 5-viewport sweep (`1440×900`, `1280×800`, `768×1024`, `390×844`, `360×800`):**
  - Overview & Workspace (with 160+ char unbroken line injected in `CodeEditor`): **`overflow: false`** on all 5 viewports, **`editorScrollsInternally: true`** on all 5 viewports, `activeSidebarAssessments: "page"`.
  - SQL Workspace schema tables, Details preview launch, Results honest `no_results`, Invalid route `Assessment not found`, `/dashboard`, `/learning`, production nested guard (`/assessments/py-functions-check/workspace` → `/login?next=%2Fassessments%2Fpy-functions-check%2Fworkspace` with `bannerPresent: false`), and `/` landing page regression all passed with `consoleErrors: []`.
- **Visual defect caught & fixed:** Raw Markdown backticks appeared in prose fields (`INPUT FORMAT`, `OUTPUT FORMAT`, `CONSTRAINTS`). Added `utils/renderInlineCode.tsx`, re-ran all automated checks, re-captured `details`, `pythonWorkspace`, and `sqlWorkspace` screenshots in headless Edge (`rawBackticksLeft: false`, `inlineCodeCount: 6` Python / `10` SQL), and visually confirmed crisp inline `<code>` chips.
- **Screenshots directory:** `C:\Users\donny\.gemini\antigravity\brain\4124f6fc-9ab5-4101-b754-c65c47aa4668\scratch\m6-qa\`

---

## 6. Known Limitations & Remaining Work

- **Backend execution & grading not connected:** `POST /api/v1/diagnostics/attempts`, `POST /api/v1/diagnostics/attempts/{id}/submit`, `POST /api/v1/submissions`, `GET /api/v1/jobs/{id}`, `GET /api/v1/submissions/{id}`, and `GET /api/v1/questions` remain pending FastAPI + isolated sandbox worker integration.
- **No syntax highlighting inside editable `<textarea>`:** `CodeEditor` uses a native `<textarea>` with line-number gutter and Tab/Shift+Tab indentation rather than adding a heavy third-party editor package (e.g. CodeMirror/Monaco). Read-only snippets in problem statements reuse Learning Workspace's tokenized `CodeBlock`.
- **Vite bundle size warning:** Main JS chunk is `565.48 kB` (`>500 kB` threshold) before planned route-level code-splitting in Milestone 9 / optimization pass.
- **Owner visual review pending:** Automated headless Edge screenshots were inspected by the agent, not yet reviewed by the project owner. Physical iOS/Android touch testing remains unverified.
- **Headless Edge cold-start flakiness:** Two intermediate full-sweep Edge runs hit navigation timeout / screenshot target close under concurrent Vite dev+preview; focused re-capture passed cleanly in <10s with `--disable-gpu`.
- **Node jsdom warning:** Vitest logs `ExperimentalWarning: localStorage is not available because --localstorage-file was not provided`.
