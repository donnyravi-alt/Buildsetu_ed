# ASCENDARY — Milestone 5: Learning Workspace Implementation

> **Status:** Complete — Awaiting Owner Review
> **Routes:** `/learning`, `/learning/:domainId`, `/learning/:domainId/:moduleId`, `/learning/:domainId/:moduleId/:lessonId`
> **Branch:** `feature/frontend` (baseline commit `3d89344`)
> **Last Updated:** 2026-12-25

---

## 1. Overview & Product Purpose

The Learning Workspace serves the **DEVELOP** stage of **Discover → Develop → Demonstrate → Rise**, connecting naturally back to **Discover** (`/intelligence`) and ahead to **Demonstrate** (`/assessments`).

It answers:
1. **What can I learn?** → `LearningOverviewPage` (4 initial domains: Python, DSA, DBMS, SQL + filterable module catalog)
2. **What should I learn next?** → Honest recommended next-step band (`No personalized recommendation active yet` until diagnostics exist)
3. **What will I learn inside a module?** → `LearningModulePage` (`ModuleOverview`: objectives, prerequisites, optional reading estimate, availability, ordered syllabus)
4. **How can I study a topic?** → `LearningLessonPage` (focused `~72ch` editorial reading column, syntax-highlighted code blocks, tables, step diagrams, callouts, key concepts, related topics, collapsible outline on mobile/tablet, sticky desktop outline rail)
5. **Where can I practise what I learned?** → `PracticeEntryPoint` handoff links to `/assessments` (Milestone 6 boundary) and `/intelligence` (Milestone 7 boundary)
6. **How can I return to my learning journey?** → Semantic breadcrumbs, `Return to module`, `Previous / Next lesson`, and `Back to Dashboard`

---

## 2. Routes & Shell Integration

- [App.tsx](../../frontend/src/app/App.tsx) updates only the `/learning` route pattern to `/learning/*` using the exact same `DevPreviewShell` / `<ProtectedRoute><DashboardShell /></ProtectedRoute>` guard.
- [DashboardShell.tsx](../../frontend/src/features/dashboard/DashboardShell.tsx) mounts `LearningRouter` when `routeMeta.path === "/learning"`.
- `Sidebar` and `MobileNavigation` automatically keep `Learning` active (`aria-current="page"`) on every nested route without changing any Milestone 3 shell components.
- [LearningRouter.tsx](../../frontend/src/features/learning/LearningRouter.tsx) handles relative routes (`index`, `:domainId`, `:domainId/:moduleId`, `:domainId/:moduleId/:lessonId`, and `*` not-found recovery).

---

## 3. Component & Data Architecture

```text
frontend/src/
├── types/learning.ts                         # Separated domain, module, lesson, state, completion & practice models
├── services/
│   ├── learningFixtures.ts                   # ISOLATED illustrative curriculum samples (isIllustrative: true)
│   └── learningService.ts                    # Clean lookup boundary & honest empty LearningStateSnapshot
└── features/learning/
    ├── LearningRouter.tsx                    # Nested React Router routes under /learning/*
    ├── pages/
    │   ├── LearningOverviewPage.tsx          # /learning (next-step, journey context, domains, filterable modules)
    │   ├── LearningDomainPage.tsx            # /learning/:domainId (objectives, ordered modules, switcher)
    │   ├── LearningModulePage.tsx            # /learning/:domainId/:moduleId (objectives, prerequisites, syllabus)
    │   └── LearningLessonPage.tsx            # /learning/:domainId/:moduleId/:lessonId (editorial reader + outline)
    └── components/
        ├── LearningBreadcrumb.tsx            # Semantic nested breadcrumb
        ├── LearningHeader.tsx                # Shared PageHeader wrapper
        ├── DomainNavigation.tsx              # Unified hairline 4-domain grid
        ├── ModuleList.tsx                    # Ordered module list with availability status
        ├── ModuleOverview.tsx                # Objectives, prerequisites, reading estimate, availability
        ├── LessonProgress.tsx                # Honest completion indicator (Tracking pending backend)
        ├── CodeBlock.tsx                     # Pure XSS-safe Python/SQL tokenizer + copy button
        ├── LessonContent.tsx                 # Prose, headings, lists, code, callouts, tables, diagrams
        ├── LessonNavigation.tsx              # Previous/Next lesson + return to module
        ├── PracticeEntryPoint.tsx            # Bounded handoff links to M6/M7 routes
        └── LearningNotFound.tsx              # Recovery state for invalid/unpublished paths
```

---

## 4. Data Boundaries & Honesty Guarantees

- **Separated Models:** Domain metadata, module metadata, lesson content, learning state, completion state, and practice references are explicitly separated in `types/learning.ts`.
- **Illustrative Fixtures Isolated:** `services/learningFixtures.ts` contains a small illustrative catalog (Python: 1 sample module with 2 lessons + 1 planned; SQL: 1 sample module with 2 lessons; DSA & DBMS: 1 planned outline each). Every lesson carries `isIllustrative: true` and renders an explicit inline note.
- **No Fabricated State:** `getInitialLearningState()` returns `completionByLessonId: {}` and `recommendedNextRef: null`. Zero completion percentages, zero fake AI tutoring, zero `localStorage`/`sessionStorage` writes, and zero invented API endpoints.
- **Future Backend Contracts (`api-contracts.md`):** Maps to `GET /api/v1/learning/recommendations` and `PATCH /api/v1/learning/recommendations/{id}`.

---

## 5. Known Limitations & Scope Boundaries

- No Assessment Workspace, coding judge, sandboxed execution, Skill Intelligence engine, AI tutoring, or backend persistence is implemented here.
- Zero new npm packages were installed; `CodeBlock.tsx` uses a pure React tokenizer (no `dangerouslySetInnerHTML`).
- Physical iOS/Android mobile touch QA and live Google Fonts network loading were not executed in the sandboxed Edge run.
