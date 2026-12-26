# ASCENDARY (BuildSetu) — Frontend Architecture

> **Status:** Complete (Frontend Milestones M1–M9 + Phase 2 Visual Refinement Stages 1–6) — **React + Vite + TypeScript** approved in `ADR-0002`, ready for backend integration *(backend implementation has not started)*.
> **Last Updated:** 2026-12-26 (Phase 2 Stages 1–6 complete; see [FRONTEND_COMPLETION_REPORT.md](../frontend/FRONTEND_COMPLETION_REPORT.md) and [BACKEND_INTEGRATION_HANDOVER.md](../frontend/BACKEND_INTEGRATION_HANDOVER.md))

---

## 1. Responsibilities (`frontend/`)
- Render user interfaces, forms, and student workspace modules using ASCENDARY's design system (`tokens.css` / `tailwind.config.js`).
- Manage client-side UI state and server-cache state (`@tanstack/react-query`).
- Integrate with backend session-cookie authentication (`AuthContext`, `ProtectedRoute`, `authService.ts` targeting `VITE_API_BASE_URL`).
- Enforce responsive layouts (`360px` through `1440px+`), keyboard navigation, focus management, `prefers-reduced-motion`, and WCAG 2.1 AA contrast.

---

## 2. Implemented Application Structure (`frontend/src/`)

```text
frontend/
├── src/
│   ├── vite-env.d.ts                     # Vite client / import.meta.env type declarations
│   ├── app/
│   │   └── App.tsx                       # QueryClientProvider, BrowserRouter, AppRoutes, public/auth/protected routes + dev-preview gate
│   ├── components/
│   │   ├── brand/AscendaryLogo.tsx       # Reusable ASCENDARY wordmark/reference logo
│   │   └── ui/workspace/                 # Shared Milestone 3+ workspace primitives
│   │       ├── PageContainer.tsx         # default (1240px) | wide (1480px) | full width measure
│   │       ├── PageHeader.tsx            # Editorial h1 header with eyebrow, badge, description, actions
│   │       ├── SectionHeader.tsx         # h2 section divider/heading
│   │       ├── EmptyState.tsx            # Calm empty state (panel | embedded)
│   │       ├── LoadingState.tsx          # Accessible role="status" loading skeleton (reduced-motion safe)
│   │       ├── ErrorState.tsx            # Accessible role="alert" error panel with retry action
│   │       └── index.ts                  # Barrel export
│   ├── features/
│   │   ├── landing/                      # Public landing page (/) [FROZEN] & /early-access bridge
│   │   ├── auth/                         # Milestone 2 auth pages, AuthContext, ProtectedRoute, Zod schemas + custom zodResolver
│   │   ├── dev-preview/                  # TEMPORARY dev-only preview (remove before backend auth integration)
│   │   │   ├── devPreviewConfig.ts       # Double gate: import.meta.env.DEV && VITE_DEV_PREVIEW === "true"
│   │   │   ├── DevPreviewBanner.tsx      # "PREVIEW MODE — NOT AUTHENTICATED" + Return to landing page
│   │   │   ├── DevPreviewShell.tsx       # AuthContext.Provider value={null} wrapper around DashboardShell
│   │   │   └── README.md                 # Activation & removal instructions
│   │   └── dashboard/                    # Milestones 3–4 authenticated workspace & Student Dashboard
│   │       ├── navigation.ts             # Single source of truth for 7 primary + 2 account routes & metadata
│   │       ├── workspace.css             # Outer frame tokens + scoped sidebar/drawer/skeleton/skip-link rules
│   │       ├── DashboardShell.tsx        # Route dispatcher wrapping AppShell + StudentDashboardPage / ModuleFoundationPage
│   │       ├── components/
│   │       │   ├── AppShell.tsx          # Framed shell: Skip link, Sidebar, MobileNavigation, Topbar, <main>, PageContainer
│   │       │   ├── Sidebar.tsx           # Contained desktop forest-green rail (248px / 68px collapsible)
│   │       │   ├── Topbar.tsx            # Docked 56px ivory bar: mobile trigger, breadcrumb, profile link, Sign Out
│   │       │   ├── MobileNavigation.tsx  # Focus-trapped < lg slide-over drawer with Escape & route close
│   │       │   └── student/              # Milestone 4 Student Dashboard section components
│   │       │       ├── DashboardHeader.tsx       # Authenticated first-name greeting OR neutral "Student workspace"
│   │       │       ├── NextStepSection.tsx       # Onboarding / future recommended next action panel
│   │       │       ├── AssessmentSnapshot.tsx    # Neutral deterministic summary slot (— / No attempts yet)
│   │       │       ├── JourneyOverview.tsx       # 4-stage strip (01 Discover → 04 Rise, Not started default)
│   │       │       ├── SkillOverviewSection.tsx  # 4-domain ledger (Python, DSA, DBMS, SQL — Not assessed default)
│   │       │       ├── RecentActivitySection.tsx # Future activity feed + honest empty state
│   │       │       ├── ProgressMilestones.tsx    # Future verified milestones + honest empty state
│   │       │       └── QuickNavigation.tsx       # 6 core route shortcuts derived from PRIMARY_NAV_ITEMS
│   │       └── pages/
│   │           ├── StudentDashboardPage.tsx  # /dashboard (supports loading/empty/ready/error; empty default)
│   │           └── ModuleFoundationPage.tsx  # Shared honest foundation view for sibling routes
│   ├── services/
│   │   ├── authService.ts                # Backend HTTP contract adapter (credentials: include, CSRF)
│   │   └── dashboardService.ts           # Honest empty Student Dashboard state boundary (zero network calls)
│   ├── styles/{tokens,global}.css        # Single official design-token source
│   └── types/
│       ├── auth.ts                       # Auth DTOs & AuthService interface
│       └── dashboard.ts                  # Student Dashboard DTOs & StudentDashboardState union
└── tests/
    ├── LandingPage.test.tsx              # Landing + sticky video + DashboardShell smoke (8 tests)
    ├── AuthFlow.test.tsx                 # Auth validation, guards, brand count, OAuth honesty, HTTP contract (12 tests)
    ├── DashboardFoundation.test.tsx      # Nav source of truth, shell, mobile drawer, primitives (7 tests)
    ├── StudentDashboard.test.tsx         # 8 sections, neutral defaults, loading/error/ready fixtures (6 tests)
    └── DevPreview.test.tsx               # Double-gate safety, all 9 preview routes, redirect checks (4 tests)
```

*(Note: `DashboardFoundationPage.tsx` from Milestone 3 was replaced by `StudentDashboardPage.tsx` in Milestone 4 and removed.)*

---

## 3. Application Shell, Student Dashboard & Temporary Preview

### Single Source of Truth (`navigation.ts`)
- `PRIMARY_NAV_ITEMS` (7): `/dashboard`, `/learning`, `/assessments`, `/intelligence`, `/roadmap`, `/progress`, `/achievements`.
- `ACCOUNT_NAV_ITEMS` (2): `/profile`, `/settings`.
- `PROTECTED_APP_PATHS` is derived directly from `ALL_NAV_ITEMS` and consumed by `App.tsx` so routes and navigation links cannot drift.

### Layout Responsibilities
- **`AppShell`:** Framed architectural shell (`asc-ws-frame` outer warm canvas derived from `--asc-sand` + `--asc-ivory` via `color-mix`, `lg:p-3 lg:gap-3`), seating the bounded deep-forest `Sidebar` panel alongside a bounded ivory workspace container (`lg:rounded-lg lg:border lg:border-border bg-ivory`) containing the docked `Topbar`, skip-to-main-content link, `<main id="main-content" tabIndex={-1}>`, and `PageContainer` (`default` | `wide` | `full` so Milestone 6 Assessments can use wider split-pane layouts without changing the shell).
- **`Sidebar`:** Contained Deep Forest (`#102E26`) rail (`hidden lg:flex lg:rounded-lg lg:border lg:border-forest-deep lg:h-[calc(100vh-1.5rem)] lg:top-3`), `56px` (`h-14`) header aligned flush with `Topbar`, Primary group top-weighted, Account group bottom-docked above `Back to website` (`/`), uniform `40px` (`h-10`) rows, brass (`#B88B55`) active border/bar with `aria-current="page"`, and accessible collapse/expand (`248px` ↔ `68px`, `aria-expanded`).
- **`Topbar`:** Docked `56px` (`h-14`) semantic panel header aligned to the exact `Sidebar` header datum, containing mobile trigger (`lg:hidden`), `<nav aria-label="Breadcrumb">`, interactive Light / Dark / System `<ThemeToggle variant="compact" />` (`app/theme/ThemeProvider.tsx`), Profile link backed by real `useOptionalAuth()?.user` identity, and `Sign Out` delegating strictly to `AuthContext.signOut()` → `/login`. Fake search/notification badges are intentionally omitted.
- **Section Containment & Empty States:** Uses unified `#E4E5DD` hairline-divided strips (`gap-px bg-border`) rather than scattered floating cards, and calm left-aligned `EmptyState` (`variant="panel" | "embedded"`) to avoid double borders.
- **Student Dashboard (`StudentDashboardPage`):** Composes 8 modular components answering where the student is, what to work on next, recent activity, skill domains (`Python`, `Data Structures & Algorithms`, `DBMS`, `SQL`), assessment snapshot, progress/milestones, and quick navigation. Defaults strictly to honest neutral empty states (`status: "empty"`, zero fabricated metrics).
- **Authentication Branding Hierarchy:** `AuthLayout` renders `ASCENDARY` once in the top header; page cards start directly with page-specific `<h1>` headings (`Welcome back`, `Create your account`, `Reset your password`, `Set a new password`, `Verify your email`).

### Temporary Development-Only Preview (`features/dev-preview/`)
- Allows local visual inspection of all 9 protected routes **without** creating a fake session or modifying `ProtectedRoute`.
- Inline static gate in `App.tsx` (`import.meta.env.DEV && import.meta.env.VITE_DEV_PREVIEW === "true"`) ensures Vite/Rollup completely removes `DevPreviewShell` from production builds (`dist/assets/*.js` verified clean).
- Kept intentionally isolated so it can be deleted cleanly before backend authentication integration.

### Implemented Frontend vs. Planned Backend / Database / AI-ML
- **Implemented (`frontend/`, Milestones M1–M9 + Phase 2 Stages 1–6 Complete):** Public landing page (`/`), `/early-access` bridge, auth UI & client contract adapter, framed workspace shell, Light / Dark / System semantic token theming (`ThemeProvider`, anti-FOUC `index.html`, `40/40` WCAG AA contrast), Student Dashboard (`/dashboard`), Learning Workspace (`/learning`), Assessment Workspace & Coding Editor (`/assessments`), Skill Intelligence Centre (`/intelligence`), Supporting Pages (`/roadmap`, `/progress`, `/achievements`, `/profile`, `/settings`), semantic `<h1>` nested fallbacks + global `RouteNotFound`, temporary dev-only preview, `11/11` (`90/90`) Vitest tests, `FRONTEND_COMPLETION_REPORT.md`, and `BACKEND_INTEGRATION_HANDOVER.md`.
- **Planned / Not Started:** FastAPI backend endpoints (`/api/v1/auth/*`, `/api/v1/readiness`, `/api/v1/learning/recommendations`, `/api/v1/diagnostics/*`, `/api/v1/submissions/*`, `/api/v1/gaps`, `/api/v1/profile`), PostgreSQL schemas/migrations (`database/`), AI/ML models/inference services (`ai-ml/`), and sandboxed code execution VM (`infrastructure/`).

### Dependencies & Theme Scope
- Zero new runtime npm dependencies were added across Milestones 2–9 and Phase 2 (reuses existing `react-router-dom`, `lucide-react`, `react-hook-form`, `zod`, Tailwind CSS, TypeScript, and Vitest).
- Workspace supports Light (default), Dark, and live OS System modes via RGB semantic CSS custom properties (`tokens.css`) and `<ThemeProvider>`, while Auth routes retain ASCENDARY’s deep-forest surface across modes.

---

## 4. State Management & API Integration
- **Server State:** `@tanstack/react-query` (`QueryClientProvider` in `App.tsx`) ready for Milestones 4–8 backend API integrations listed in [api-contracts.md](./api-contracts.md).
- **Client UI State:** Local React state for sidebar collapse and mobile drawer visibility; memory-only session user in `AuthContext`.
- **API Integration:** Centralized HTTP client pattern targeting `VITE_API_BASE_URL` with `credentials: "include"`, `X-CSRF-Token`, and normalized structured error envelopes.

---

## 5. Frontend/Backend Communication Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant FE as Frontend (API Client)
    participant BE as Backend API
    U->>FE: Trigger action / form submit
    FE->>FE: Client-side schema validation
    FE->>BE: HTTPS Request + Session Cookie + X-CSRF-Token
    alt Valid & Authorized
        BE-->>FE: 200/201/202 JSON Response
        FE-->>U: Render updated UI state
    else Validation / Auth / Server Error
        BE-->>FE: 4xx/5xx Structured Error JSON
        FE-->>U: Display accessible error feedback
    end
```

---

## 6. Responsive Design & Accessibility
- Breakpoints verified via automated headless Edge QA across `1440×900`, `1280×800`, `768×1024`, `390×844`, and `360×800` with zero horizontal overflow.
- Semantic HTML5 landmarks (`<header>`, `<nav>`, `<aside>`, `<main>`), single `<h1>` per route, visible brass `:focus-visible` outlines, keyboard-accessible mobile drawer, and `@media (prefers-reduced-motion: reduce)` handling in `workspace.css`.
- Known limitation: physical iOS/Android device touch testing and live backend integration remain pending.

---

## 7. Historical Technology Evaluation (`ADR-0002` Selected React + Vite)

| Option | Maintainability | Performance | Complexity | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Next.js (React + TypeScript)** | High (large ecosystem) | High (SSR/SSG) | Medium | Not selected |
| **React + Vite (TypeScript)** | High | High (SPA) | Low-Medium | **Selected (`ADR-0002`)** |
