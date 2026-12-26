# ASCENDARY — Milestone 8 Supporting Pages Implementation

> **Status:** Implemented locally on `feature/frontend` (uncommitted; awaiting owner review & approval)
> **Last Updated:** 2026-12-26
> **Baseline Commit (Pushed):** `3d89344189e699f39e9e8077094b73f6512a8be6` (`3d89344`)
> **Note:** Milestones 5, 6, and 7 local changes remain uncommitted alongside Milestone 8 and are preserved intact.

---

## 1. Overview & Coverage

Milestone 8 implements the five remaining student-facing supporting modules inside the existing single `AppShell` / `DashboardShell` architecture, giving ASCENDARY full frontend route coverage ahead of **Milestone 9 — Full Frontend Integration and QA**:

1. **Roadmap** (`/roadmap`, `/roadmap/:milestoneId`, `*`)
2. **Progress** (`/progress`)
3. **Achievements** (`/achievements`)
4. **Profile** (`/profile`)
5. **Settings** (`/settings`)

Zero fake backend persistence, zero `localStorage`/`sessionStorage` simulation, zero fabricated scores, zero earned achievements/certificates by default, and zero global visual redesign.

---

## 2. Implemented Routes & Shell Integration

| Route | Component | Access Boundary | Summary |
| :--- | :--- | :--- | :--- |
| `/roadmap`, `/roadmap/:milestoneId`, `/roadmap/*` | `RoadmapRouter` (`RoadmapPage`, `RoadmapMilestonePage`) | `ProtectedRoute` / `DevPreviewShell` | 4-stage journey (`Discover`, `Develop`, `Demonstrate`, `Rise`), stage filters, milestone timeline, inline & dedicated milestone detail view, calm not-found recovery, opt-in demo overlay |
| `/progress` | `ProgressPage` + `ActivityTimelineSection` | `ProtectedRoute` / `DevPreviewShell` | Honest summary strip, domain learning progress, skill development link, assessment history table, filterable activity timeline (`type`, `dateRange`, `category`), 7 states + opt-in demo |
| `/achievements` | `AchievementsPage` + `CertificatePanel` | `ProtectedRoute` / `DevPreviewShell` | 6 configurable categories, category & status filters, earned/in-progress/locked/unavailable cards, honest zero-certificate state (disabled download when `fileUrl === null`), opt-in demo |
| `/profile` | `ProfilePage` + `ProfileForm` | `ProtectedRoute` / `DevPreviewShell` | Authenticated session identity strip, Personal/Academic/Professional fields, strict field validation, edit/save/cancel, dirty-state notice, honest `PUT /api/v1/profile` unavailability |
| `/settings` | `SettingsPage` | `ProtectedRoute` / `DevPreviewShell` | Tabbed Account, Appearance (dark mode deferred post-M9), Notifications, Privacy, and Security (password reset link + real `AuthContext.signOut()`), unsaved-change banner, honest save unavailability |

### Minimal Shared Updates (Milestone 8)
- `frontend/src/app/App.tsx`: mapped `/roadmap` to `/roadmap/*` alongside `/learning/*`, `/assessments/*`, and `/intelligence/*`.
- `frontend/src/features/dashboard/DashboardShell.tsx`: switched cleanly across all 9 protected routes inside the single `AppShell` (`ModuleFoundationPage` retained only as fallback).
- `frontend/tests/DevPreview.test.tsx`: updated `/roadmap` `<Route>` entries to `/roadmap/*` to eliminate React Router warnings.

---

## 3. Types & Service Boundaries

| Module | Type Definitions | Service & Fixtures | Backend Contracts (`api-contracts.md`) |
| :--- | :--- | :--- | :--- |
| **Roadmap** | `frontend/src/types/roadmap.ts` | `frontend/src/services/roadmapService.ts` | Relies on `GET /api/v1/gaps`, `GET /api/v1/learning/recommendations`, `GET /api/v1/readiness`; dedicated milestone persistence API not yet specified |
| **Progress** | `frontend/src/types/progress.ts` | `frontend/src/services/progressService.ts` | `GET /api/v1/readiness`, `GET /api/v1/gaps`, `GET /api/v1/learning/recommendations`, `GET /api/v1/diagnostics/attempts/{id}`, `GET /api/v1/submissions/{id}` |
| **Achievements** | `frontend/src/types/achievement.ts` | `frontend/src/services/achievementService.ts` | Dedicated achievement & certificate issuance APIs not yet specified in `api-contracts.md` |
| **Profile** | `frontend/src/types/profile.ts` | `frontend/src/services/profileService.ts` | `GET /api/v1/auth/me`, `PUT /api/v1/profile` |
| **Settings** | `frontend/src/types/settings.ts` | `frontend/src/services/settingsService.ts` | Reuses `/forgot-password` and `authService.signOut()`; dedicated preferences persistence API not yet specified |

### Defect Caught & Resolved During Verification
- In `ProfilePage.tsx`, `getInitialProfileSnapshot(user)` originally produced a new `baseProfile` object on every render while `baseProfile` sat in `useEffect` dependencies, causing an infinite re-render loop inside `tests/SupportingPages.test.tsx`. Memoizing `snapshot` with `useMemo([snapshotOverride, user])` resolved the loop cleanly and stabilized `loading → ready` transitions.

---

## 4. Verification Summary

### Automated Quality Checks (`BuildSetu/frontend/`)
- `npm run typecheck` (`tsc --noEmit`): **PASS (`0` errors)**
- `npm run lint` (`eslint .`): **PASS (`0` errors, `0` warnings)**
- `npm test` (`vitest run`): **PASS (`9/9` files, `82/82` tests — includes `13` new tests in `SupportingPages.test.tsx`)**
- `npm run build` (`tsc -b && vite build`): **PASS (`4.18s`; CSS `61.26 kB` / gzip `12.67 kB`, JS `733.56 kB` / gzip `187.90 kB`)**
- Preview-bundle leak scan (`dist/assets/*.js`): **`PROD_BUNDLE_CLEAN: 0 preview strings or chunks`**

### Browser QA (`verify-m8-qa.mjs` & `verify-m8-prod.mjs`, Headless Edge `headless: "new"`)
- **25/25 route × viewport checks** (`roadmap`, `progress`, `achievements`, `profile`, `settings` at `1440×900`, `1280×800`, `768×1024`, `390×844`, `360×800`): **`overflow: false` on all 25**.
- **Interactive checks:** `Settings` Notifications tab switch (`showsNotifications: true`, `overflow: false`) and `Profile` Edit mode (`showsSaveButton: true`, `overflow: false`).
- **Production nested guard:** `/roadmap/ms-develop-python` → `/login?next=%2Froadmap%2Fms-develop-python` (`bannerPresent: false`).
- **Regressions:** `/` landing page (`hasSticky`, `hasCompare`, `hasForestFooter`, `overflow: false`), `/dashboard`, `/learning`, `/assessments`, and `/intelligence` all `overflow: false`, `consoleErrors: []`.

---

## 5. Known Limitations & Remaining Work

- Dedicated backend endpoints for roadmap milestones, achievement awards, certificate file generation/verification, and settings persistence are not yet defined in `docs/architecture/api-contracts.md`.
- Global dark/light theme application remains intentionally deferred to the post-Milestone 9 visual refinement phase (`Light` `#F7F5EF` workspace stays active).
- Vite main JS chunk is `733.56 kB` (`>500 kB` threshold); route-level lazy code-splitting belongs in Milestone 9 / optimization.
- `<fieldset><legend>` styling in `ProfileForm.tsx` sits across the top border line (standard HTML rendering; scheduled for post-M9 polish).
- First two headless Edge attempts using default `headless: true` hit transient sandbox screenshot/target-close crashes; switching Puppeteer to `headless: "new"` and running dev/prod checks cleanly resolved it.
- Owner visual review and physical iOS/Android mobile touch QA remain pending.
