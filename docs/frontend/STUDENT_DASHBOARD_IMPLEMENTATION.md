# ASCENDARY — Milestone 4: Student Dashboard Implementation

> **Status:** Complete — Awaiting Owner Review
> **Route:** `/dashboard` (inside shared `AppShell`)
> **Branch:** `feature/frontend`
> **Last Updated:** 2026-12-25

---

## 1. Overview & Product Purpose

The Student Dashboard serves as the central authenticated workspace after login, structured around ASCENDARY's four-stage journey (**Discover → Develop → Demonstrate → Rise**). It answers five learner questions directly without fabricating data:

1. **Where am I in my learning journey?** → `JourneyOverview` (all four stages shown as `Not started` until backend evidence exists)
2. **What should I work on next?** → `NextStepSection` (honest onboarding panel with links to `/assessments` and `/learning` until recommendations exist)
3. **What have I been working on?** → `RecentActivitySection` (honest empty state explaining future module, practice, completion, and assessment entries)
4. **Which skills am I developing?** → `SkillOverviewSection` (`Python`, `Data Structures & Algorithms`, `DBMS`, `SQL` marked `Not assessed` / `No data`)
5. **Where can I continue my journey?** → `QuickNavigation` (six core links derived directly from `PRIMARY_NAV_ITEMS`)

---

## 2. Component Architecture

```text
frontend/src/
├── types/dashboard.ts                                    # Explicit DTOs & UI state union (loading/empty/ready/error)
├── services/dashboardService.ts                          # Clean data boundary (returns honest empty state; zero network calls)
└── features/dashboard/
    ├── DashboardShell.tsx                                # Mounts StudentDashboardPage on /dashboard
    ├── pages/StudentDashboardPage.tsx                    # Composes all sections + loading/error/empty/ready states
    └── components/student/
        ├── DashboardHeader.tsx                           # Context-aware greeting (user first name OR neutral "Student workspace") + local date
        ├── NextStepSection.tsx                           # Prominent recommended next action / onboarding panel
        ├── AssessmentSnapshot.tsx                        # Neutral deterministic assessment summary slot (— / No attempts yet)
        ├── JourneyOverview.tsx                           # 4-stage hairline strip (01 Discover → 04 Rise)
        ├── SkillOverviewSection.tsx                      # 4-domain ledger (Python, DSA, DBMS, SQL)
        ├── RecentActivitySection.tsx                     # Recent modules, practice, completions & attempts
        ├── ProgressMilestones.tsx                        # Verified milestones slot (no fake streaks/badges)
        └── QuickNavigation.tsx                           # 6-item index derived from navigation.ts
```

Removed unused `frontend/src/features/dashboard/pages/DashboardFoundationPage.tsx` after migrating `/dashboard` to `StudentDashboardPage.tsx`.

---

## 3. Data & Backend Integration Boundaries

All future fields align strictly with approved endpoints in [api-contracts.md](../architecture/api-contracts.md):

| Dashboard Slot | Approved Backend Contract | Current State |
| :--- | :--- | :--- |
| `assessmentSummary`, `skillDomains[*].latestScore` / `bestScore` | `GET /api/v1/readiness` | `null` (honest `—` / `No data`) |
| `nextStep` | `GET /api/v1/learning/recommendations` | `null` (onboarding state) |
| Skill Intelligence entry | `GET /api/v1/gaps` | Route link only (`/intelligence`) |
| `recentActivity` | `GET /api/v1/diagnostics/attempts/{id}` & `GET /api/v1/submissions/{id}` | `[]` (empty state) |
| `milestones` | Future deterministic verification persistence | `[]` (empty state) |

- No speculative endpoints, mock HTTP calls, browser storage persistence, fake percentages, fake streaks, or fake user names exist in production defaults.
- `StudentDashboardPage` accepts an optional `state?: StudentDashboardState` prop used solely in unit tests to verify `loading`, `error` (with `onRetry`), and populated contract shapes.

---

## 4. Visual System & Layout Containment

- Uses the existing Milestone 3 framed shell (`AppShell`, `Sidebar`, `Topbar`, `MobileNavigation`), official palette (`#153D32`, `#102E26`, `#E9DFC9`, `#F7F5EF`, `#8CA995`, `#252C28`, `#B88B55`, `#68746D`, `#E4E5DD`), and `Manrope` / `DM Sans` / `DM Mono`.
- Groups related panels inside unified `#E4E5DD` hairline-divided strips (`gap-px bg-border`) rather than floating card clutter.
- Reuses `PageHeader`, `SectionHeader`, `EmptyState` (`variant="embedded"`), `LoadingState`, and `ErrorState` from `src/components/ui/workspace/`.

---

## 5. Development Preview & Auth Safety

- Preserves `frontend/src/features/dev-preview/` untouched (`import.meta.env.DEV === true && import.meta.env.VITE_DEV_PREVIEW === "true"`).
- Preview mode continues displaying `PREVIEW MODE — NOT AUTHENTICATED`, neutral `Student workspace` greeting (never pretending a user is logged in), hidden `Sign Out`, and zero storage writes.
- Production builds exclude preview code completely (`0` matches in `dist/assets/*.js`) and continue redirecting unauthenticated `/dashboard` visits to `/login?next=%2Fdashboard`.

---

## 6. Known Limitations & Owner Decisions

- Backend APIs, database persistence, AI/ML services, Learning Workspace (M5), Assessment Workspace (M6), Skill Intelligence Centre (M7), and Milestone 8 pages remain unimplemented.
- Physical iOS/Android mobile touch testing and live Google Fonts loading were not executed in the sandboxed Edge run.
- Transparent SVG logo exports (`ascendary-mark.svg`, `ascendary-logo.svg`) remain pending from the owner.
- Light/dark theme toggling remains deferred until after Milestone 9.
