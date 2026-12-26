# ASCENDARY — Phase 2 Visual Refinement Audit & Design Plan (Stage 1)

> **Phase:** Phase 2 — Global Visual Refinement (Stage 1: Audit & Design Plan Only)
> **Repository:** BuildSetu (`Buildsetu_ed`)
> **Branch:** `feature/frontend`
> **Verified Checkpoint:** `6158443e8a1c565dbe2651f0d857e5163b581ec0` (`6158443`, working tree clean prior to this document, `ahead 1` of `origin/feature/frontend`)
> **Date:** 2026-12-26
> **Implementation Status:** **NO source code, CSS, components, tests, or theme configuration modified in Stage 1.**

---

## 1. Mandatory Pre-Execution Blocker Check: `unslop AI slop.md`

> [!IMPORTANT]
> **`unslop AI slop.md` was NOT found anywhere in the repository.**
> Stage 2 implementation must remain **paused** until the project owner either supplies this file or confirms we should proceed using the existing repository anti-slop rules below. No contents of `unslop AI slop.md` have been invented, and compliance with it is **not** claimed.

### Exact Search Executed
- Recursive file listing across `C:\Users\donny\Downloads\BuildSetu_GitHub_Scaffold` (including `.agents/`, `.antigravity/`, `.github/`, and hidden folders, excluding `node_modules/`, `.git/`, `dist/`).
- Full Git history scan across all branches (`main`, `chore/project-foundation`, `docs/product-architecture`, `feature/frontend`, and `remotes/origin/*`) via `git log --all --name-only` and `git grep -i "unslop"`.
- Conversation scratch/artifact check inside `C:\Users\donny\.gemini\antigravity\brain\4124f6fc-9ab5-4101-b754-c65c47aa4668`.
- **Result:** `0` files matching `unslop` or `slop`.

### Only Existing AI-Slop Constraints Verified in Repository
1. [MASTER_FRONTEND_CONTROL.md](./MASTER_FRONTEND_CONTROL.md) (§4, Rule 1): *"Avoid purple/neon gradients, stacked heavy drop-shadows, decorative bouncing widgets, decorative section numbering where unnecessary, excess rounded pill badges on every sentence, generic 'brain/sparkle AI' illustrations, and trailing full stops on headings."*
2. [WORKFLOW_EXECUTION_PROTOCOL.md](./WORKFLOW_EXECUTION_PROTOCOL.md) (Stage 4): *"No unused imports, duplicated CSS/card shells, raw hex drift outside `tokens.css` / `tailwind.config.js`, or unguarded AI-slop patterns."*

---

## 2. Design Reference Availability & Extracted Principles

Honest availability report (no unavailable visual shots are claimed as inspected):

| Reference | Availability | Extracted Principles / Notes |
| :--- | :--- | :--- |
| `designmd.co/patterns/dashboard-layout` | **Summary retrieved** (`search_web`) | Persistent collapsible vertical sidebar + structured topbar; scrollable main workspace; page title & primary action first; status/stat summaries directly above tables/charts they explain. |
| `app.uxmagic.ai/blog/web-application-ui-patterns` | **Exact URL not indexed**; related UXMagic SaaS guides retrieved | Distinguish authenticated workspace density from marketing pages; constrain multi-column grids for scanning; establish clear navigation and component hierarchy. |
| Dribbble `27145570` (*Edtech SaaS Dashboard Design*, Artspire) | **Text summary retrieved**; pixels **not** inspected | Hierarchy-driven workspace for skill-building, structured challenges, weekly skill overview, and calm progress cues. |
| Dribbble `26940699` (*Learning Platform Dashboard UI*, VALMAX) | **Text summary retrieved**; pixels **not** inspected | Daily study routine consistency, balanced comparison of theory vs. practice, and calm milestone framing. |
| Dribbble `26733218` (*AI Learning Analytics Platform*) | **Unavailable** via web search | Not inspected; zero assumptions extracted from this reference. |

---

## 3. Verified Codebase Baseline (`frontend/src/`)

Automated read-only static audit (`scratch/audit-phase2.mjs`) across `155` total files in `frontend/src/` (`136` non-landing files):

| Metric | Count | Architectural Impact |
| :--- | :--- | :--- |
| `bg-white` / `bg-white/<alpha>` hits (non-landing) | **`162` hits across `56` files** | Blocks dark mode directly; must migrate to semantic surface tokens (`bg-surface-panel`, `bg-surface-elevated`, etc.). Top files: `ReadinessBreakdown.tsx` (`10`), `ProgressPage.tsx` (`10`), `AssessmentResults.tsx` (`9`), `AssessmentDetailsPage.tsx` (`8`), `SkillDetailPage.tsx` (`8`), `AchievementsPage.tsx` (`7`), `SkillGapAnalysis.tsx` (`7`), `IntelligenceOverviewPage.tsx` (`6`), `ProfileForm.tsx` (`6`), `SettingsPage.tsx` (`6`). |
| Raw hex colors outside `tokens.css` (non-landing) | **`9` files** | `CompetencyMap.tsx` (`16` SVG fills/strokes), `SocialAuthProviders.tsx` (`8` official OAuth brand marks — keep untouched), `auth.css` (`6` hex + `39` `rgba()`), `AscendaryLogo.tsx` (`4`), `ReadinessBreakdown.tsx` (`3`), `SkillCategoryBreakdown.tsx` (`2`), `SkillGapAnalysis.tsx` (`2`), `CodeBlock.tsx` (`2`), `SettingsPage.tsx` (`1` literal `#F7F5EF` in copy). |
| Default Tailwind palette leaks (`red`, `blue`, `slate`, `gray`, etc.) | **`0`** | Clean brand discipline — zero foreign Tailwind hues. |
| `rounded-(lg\|md) border border-border` containers | **`171` hits across `59` files** | Over-boxed "card-inside-card" density, especially on Assessments, Profile, Progress, and Intelligence pages. |
| Micro-typography (`text-[9px]`, `text-[10px]`, `text-[11px]`) | **`206` hits across `62` files** | Excess micro-text paired with `314` `text-xs` (`12px`) vs. only `93` `text-sm` (`14px`) and `44` `text-base` (`16px`). |
| `backdrop-blur` uses (non-landing) | **`1` file** (`Topbar.tsx`) | Restrained glassmorphism already respected. |
| Inline `style={{}}` (non-landing) | **`3` files** (`LoadingState.tsx`, `RegisterPage.tsx`, `SkillOverviewSection.tsx`) | All justified dynamic bar widths. |
| `localStorage` / `sessionStorage` runtime calls | **`0`** | All `7` text hits are comments/copy. Clean slate for a single non-sensitive theme key. |
| `<h1>` definitions (non-landing) | **`5` files** (`App.tsx`, `PageHeader.tsx`, `AssessmentWorkspacePage.tsx`, `AuthLayout.tsx`, `LearningLessonPage.tsx`) | Single-`<h1>` invariant holds across all routes. |
| `useEffect` calls (non-landing) | **`7` total across `5` files** | All audited in §7 below. |
| Copy-pasted `"Preview illustrative example"` bars | **`9` files** | Extract into one shared disclosure primitive. |

### Key Structural Root Causes
1. **Static Tailwind Hex Palette:** `frontend/tailwind.config.js` hard-codes hex values (`#153D32`, `#F7F5EF`, `#E4E5DD`, etc.) instead of CSS custom properties. Until Tailwind maps semantic tokens to CSS variables (`rgb(var(--...) / <alpha-value>)`), dark mode cannot update utility classes (`bg-ivory`, `text-forest`, `border-border`, `bg-sand`, etc.) across the app.
2. **Missing Semantic Tokens in `tokens.css`:** `tokens.css` defines only `10` raw brand palette constants and zero semantic tokens (canvas, surface, elevated, text hierarchy, dividers, interactive states, status colors, chart series, focus ring, editor surfaces).
3. **Topbar vs. Page Title & Breadcrumb Duplication:**
   - On `8` of `9` workspace routes, `Topbar.tsx` renders `Dashboard > <Route Label>` right above `PageHeader`'s `<h1><Route Label></h1>`.
   - On nested routes (`AssessmentWorkspacePage`, `AssessmentDetailsPage`, `LearningLessonPage`, `SkillDetailPage`), the page renders **two** breadcrumb trails (one in `Topbar.tsx`, one inside the page).
   - `Topbar.tsx` still displays the stale uppercase label `Foundation Preview` on desktop (`>= md`).
4. **WCAG AA Contrast Gaps in Current Light Mode:**
   - `text-brass` (`#B88B55`) on `#F7F5EF` ivory yields low text contrast (~`2.77:1`, below WCAG AA `4.5:1`) — currently used on `PageHeader` eyebrows, `NextStepSection`, `JourneyOverview`, and `ProfileForm` validation error messages (`role="alert"`).
   - `text-muted` (`#68746D`) on `bg-sand/30` sits near the `4.5:1` threshold; needs a slightly deeper semantic muted token in light mode and a tested sage-gray tint in dark mode.
5. **Stale Pre-M9 Copy:** `navigation.ts` retains obsolete `"Pending Milestone 4–8"` / `"Theme switching deferred"` descriptions; `SettingsPage.tsx` renders literal backticks (`` `#F7F5EF` ``) and calls dark mode deferred; `SettingsPage.tsx` privacy copy states nothing is stored in `localStorage` without carving out the future UI theme key.

---

## 4. Proposed Design-System Improvements (Stage 2)

> **Palette Lock:** The official ASCENDARY green-and-ivory brand palette (`#153D32`, `#102E26`, `#E9DFC9`, `#F7F5EF`, `#8CA995`, `#252C28`, `#B88B55`, `#68746D`, `#E4E5DD`) remains **unchanged**. No brand recolor is proposed.

### 4.1 Semantic Token Architecture (`tokens.css` + `tailwind.config.js`)
Use `data-theme="light" | "dark"` on `<html>` (`document.documentElement.dataset.theme`) plus RGB-channel variables so Tailwind opacity modifiers (`/85`, `/30`, etc.) continue working seamlessly.

| Semantic Token Group | Light Mode (Preserves Brand Palette) | Dark Mode (Designed Deep Forest — Not Inverted) |
| :--- | :--- | :--- |
| `--surface-frame` | Derived Sand/Ivory outer shell (`color-mix` / `#F2ECE0`) | `#07100D` (deep framing rail) |
| `--surface-canvas` | `#F7F5EF` (Ivory) | `#0B1612` |
| `--surface-sidebar` | `#102E26` (Forest Deep) | `#0E1E19` |
| `--surface-panel` | `#FFFEFB` (soft ivory-white, replaces raw `bg-white/85`) | `#12241E` |
| `--surface-subtle` | `#EFE9DA` (soft sand-tint band) | `#162B24` |
| `--surface-elevated` | `#FFFFFF` (focused modals/popovers only) | `#193229` |
| `--surface-input` | `#FFFEFB` | `#0F1F1A` |
| `--surface-editor` | `#102E26` (deliberate dark coding surface) | `#091310` |
| `--text-primary` | `#153D32` (headings / primary emphasis) | `#F3F1EB` (warm ivory) |
| `--text-body` | `#252C28` (Graphite) | `#D6DDD8` |
| `--text-secondary` | `#4E5A53` | `#B2BFB7` |
| `--text-muted` | `#59655E` (deepened for AA `>= 4.5:1` on ivory & sand) | `#93A39A` (AA `>= 4.5:1` on `#12241E`) |
| `--text-accent` | `#845F2F` (accessible darkened bronze for small text/errors) | `#D3A86E` (warm legible brass on dark) |
| `--border-default` | `#E4E5DD` | `#243B33` |
| `--border-subtle` | `rgba(37, 44, 40, 0.12)` | `rgba(233, 223, 201, 0.11)` |
| `--action-primary-bg` / `-fg` | `#153D32` / `#F7F5EF` | `#E9DFC9` / `#102E26` (matches landing/auth CTA) |
| `--action-hover` | `#102E26` | `#F2E8D4` |
| `--focus-ring` | `#B88B55` (Brass) | `#D3A86E` |
| `--status-success` (`fg` / `bg` / `border`) | Forest-sage ramp (`#153D32` / `#EBF1EC` / `#8CA995`) | `#A9C9B3` / `#173026` / `#3D6452` |
| `--status-warning` (`fg` / `bg` / `border`) | Bronze-sand ramp (`#7A5626` / `#F4EBD8` / `#B88B55`) | `#E6BF86` / `#2A2316` / `#6E5631` |
| `--status-error` (`fg` / `bg` / `border`) | Restrained terracotta (`#8E3228` / `#F9EBE8` / `#CFA19A`) | `#F3B5A8` / `#361C19` / `#7C433B` |
| `--chart-track` / `--chart-base` / `--chart-active` / `--chart-target` | `#E4E5DD` / `#E9DFC9` / `#153D32` / `#8CA995` | `#1D312B` / `#274138` / `#8CA995` / `#D3A86E` |

*(Exact contrast ratios will be measured programmatically in Stage 2 QA to guarantee `>= 4.5:1` for text and `>= 3:1` for UI/focus borders in both modes.)*

### 4.2 Typography, Spacing & Shared Controls
- **4px / 8px Spacing Scale & Task Density:**
  - Shell frame: `p-3 gap-3` desktop (`>= lg`), edge-to-edge flush mobile.
  - Main container: `default` `max-w-[1240px]` (`px-4 sm:px-6 lg:px-8 py-6 lg:py-8`); `wide` `max-w-[1520px]` for Coding Workspace (`gap-4`, denser `py-5` task padding).
  - Section rhythm: `space-y-8` on overview pages, `space-y-6` on form/settings pages, `space-y-4` inside split coding workspace.
- **Typography Scale Tightening:**
  - Minimum metadata size: `11px` (`text-[11px]`) — eliminate `9px` / `10px` body labels except avatar initials where strictly centered.
  - Body / inputs / buttons: standardize to `13px–14px` (`text-[13.5px]` or `text-sm`), reserving `text-xs` (`12px`) for secondary helper captions and table headers.
  - Headings: one `<h1>` per page (`1.5rem–1.75rem`, tight `-0.024em` tracking, zero trailing periods); `<h2>` `1.125rem`; `<h3>` `0.95rem`.
- **Shared Primitive Additions / Refinements (`src/components/ui/workspace/`):**
  - `Button` (sizes `sm: h-8`, `md: h-9`, `lg: h-11`; variants `primary`, `secondary`, `ghost`, `danger`) to eliminate drifting `h-7`/`h-8`/`h-9` button classes.
  - `StatusNotice` (replaces the `9` copy-pasted `"Honest ... state"` + `"Preview illustrative example"` boxes with one calm, restrained hairline banner).
  - `Badge` (minimalist uppercase status tag with semantic tokens — zero excess pill clutter).
  - `FormField` / `inputClass` shared token classes (consistent `h-10` workspace inputs, `44px` auth inputs, accessible error messaging using `--text-accent`/`--status-error-fg`).
  - `ThemeProvider` + `ThemeToggle` (`Light` / `Dark` / `System`, keyboard accessible, `role="radiogroup"` or compact segmented control in `SettingsPage` and quick toggle in `Topbar`).

### 4.3 Theme Persistence & FOUC Prevention
- **Single Source of Truth:** `src/app/theme/ThemeProvider.tsx` (`useTheme()` hook). No page duplicates theme state.
- **Persistence:** Single non-sensitive key `localStorage.getItem("ascendary-theme")` accepting only `"light" | "dark" | "system"` (wrapped safely in `try/catch` for restricted environments/jsdom).
- **Pre-Paint Script:** Tiny inline `<script>` in `frontend/index.html` reading `"ascendary-theme"` + `window.matchMedia("(prefers-color-scheme: dark)")` before first paint to set `document.documentElement.dataset.theme` and `colorScheme` with **zero flash of wrong theme**.
- **System Mode Live Updates:** Subscribes to `matchMedia` `"change"` listener when mode is `"system"` and cleans up listener on unmount.
- **Settings Honesty Update:** Update `SettingsPage.tsx` privacy copy to note that only the non-sensitive UI theme preference is persisted locally in browser storage; credentials, code buffers, and progress are never stored locally.

---

## 5. Page-Specific Refinement Plan (Stages 3–4)

### Stage 3 — Principal Product Pages
1. **Student Dashboard (`/dashboard`):**
   - Shorten `<h1>` from `"ASCENDARY Student Readiness Workspace"` to `"Overview"` or `"Student Dashboard"` (stop repeating `"ASCENDARY"` right next to the sidebar wordmark).
   - Remove duplicate `/assessments` CTA from `DashboardHeader` (keep primary CTA inside `NextStepSection` and single secondary text link in `AssessmentSnapshot`).
   - Establish stronger visual hierarchy: `NextStepSection` receives primary visual weight (`8` cols, calm panel), `AssessmentSnapshot` acts as restrained companion rail (`4` cols, subtle sand/surface tint).
   - Eliminate duplicate navigation fatigue between `JourneyOverview` (`4` links) and `QuickNavigation` (`6` links overlapping `Sidebar`) — tighten `QuickNavigation` into a compact single-row utility strip or integrate subtle stage metadata directly inside `JourneyOverview`.
   - Maintain 100% honest empty defaults (zero fabricated stats, streaks, or charts).
2. **Profile (`/profile`):**
   - Fix `ProfileForm.tsx` `<fieldset><legend>` top-border overlap by replacing native bordered legend with clean semantic `<section aria-labelledby="...">` + `<h2>` header + flat divider rows (`divide-y`) inside a single well-proportioned form panel (reducing box-inside-box borders!).
   - Remove duplicate session-identity `<dl>` strip above the form when `Full name` and `Account email` are already shown as read-only header fields — instead render one compact Identity Summary header row with avatar initials, name, email, and verification badge right above the edit controls.
   - Standardize validation errors with `--status-error-fg` (replacing low-contrast `text-brass`).
   - Preserve read/edit/cancel/dirty-state and `PUT /api/v1/profile` unavailability notice unchanged.
3. **Assessments Overview & Details (`/assessments`, `/assessments/:assessmentId`):**
   - Consolidate redundant `Topbar` vs. page-level breadcrumbs (show topbar parent link or page sub-breadcrumb cleanly, never both repeating `Assessments`).
   - Reduce nested borders between category bar, filter bar, and assessment cards — use flat hairline rows or a crisp hairline grid (`gap-px bg-border`) matching the Dashboard grammar.
   - Separate metadata (`difficulty`, `availability`, `duration`) cleanly from problem summary and launch action.
   - On `AssessmentDetailsPage`, flatten launch banner + objectives + instructions into clear typographic sections with one obvious primary action.
4. **Coding Workspace (`/assessments/:assessmentId/workspace`):**
   - Re-balance desktop split pane from `6/6` (`lg:grid-cols-12`) to **`5/7` (`lg:col-span-5` statement / `lg:col-span-7` editor + controls + test cases)** so the editor is unmistakably the primary working surface.
   - Expand editor surface height from `min-h-[260px]` to `min-h-[380px] lg:min-h-[460px]` with tighter workspace header/toolbar chrome (`p-3`) so statement, editor, and Run/Submit bar fit comfortably above the fold on `1440×900` and `1280×800`.
   - Reduce stacked border-box soup (`7` bordered rectangles → clean hairline split panes with flush toolbar, gutter, and status bar).
   - Add responsive mobile tabbed toggle (`Problem` | `Editor` | `Tests`) or clean stacked order on `< lg` so mobile users don't scroll endlessly past long prose to reach the editor (preserving all existing DOM assertions/tests!).
   - Preserve native `<textarea>`, Tab/Shift+Tab indentation, copy/reset/clear, horizontal scroll, memory-only buffer, and honest disabled execution state.
5. **Progress (`/progress`):**
   - Consolidate the `4`-item summary strip into a clean single hairline grid (`gap-px bg-border`).
   - Refine table row heights, numeric `tabular-nums` alignment, filter control heights, and empty states so unavailable history looks calm and intentional.
   - Use shared `StatusNotice` for the honest/demo toggle bar.
6. **Skill Intelligence Centre (`/intelligence/*`):**
   - Replace `Sparkles` icon in `IntelligenceOverviewPage.tsx` (`SECTION_LINKS`) with a neutral editorial icon (e.g., `ListChecks` or `ArrowUpRight`) per `MASTER_FRONTEND_CONTROL.md` §4 anti-AI-slop rule.
   - Replace all `16 + 3 + 2 + 2 = 23` hard-coded SVG hex fills/strokes in `CompetencyMap.tsx`, `ReadinessBreakdown.tsx`, `SkillCategoryBreakdown.tsx`, and `SkillGapAnalysis.tsx` with semantic `var(--chart-*)` / `var(--text-*)` / `var(--border-*)` CSS custom properties so every chart adapts cleanly to light and dark mode!
   - Flatten stacked bordered sub-cards inside `IntelligenceOverviewPage` and tighten chart label sizing (`>= 11px`).
   - Preserve all honest `no_profile` / `unavailable` defaults and opt-in demo toggles.

### Stage 4 — Remaining Application Pages
1. **Learning Workspace (`/learning/*`):** Align `LearningOverviewPage`, `LearningDomainPage`, `LearningModulePage`, and `LearningLessonPage` to shared surface/text tokens, remove duplicate breadcrumb chrome, refine `CodeBlock.tsx` syntax token colors via CSS variables (`--code-keyword`, `--code-string`, `--code-comment`, etc.) for strong contrast in both themes, keep `~72ch` reading measure comfortable.
2. **Roadmap (`/roadmap`, `/roadmap/:milestoneId`):** Use shared `StatusNotice`, flatten timeline vs. detail border nesting, ensure crisp selected-state contrast in both light and dark modes.
3. **Achievements (`/achievements`):** Use shared `StatusNotice` and `Badge`, replace `bg-white/85` cards with hairline surface grid, refine certificate panel disabled state contrast.
4. **Settings (`/settings`):** Wire real `ThemeProvider` (`Light` / `Dark` / `System`) in `Appearance`, remove `"Deferred"` / literal `#F7F5EF` backtick copy, unify tab & button heights (`h-9` / `h-8`), update privacy storage copy honestly.
5. **Authentication (`/login`, `/register`, `/forgot-password`, `/reset-password`, `/verify-email`):**
   - Keep ASCENDARY's signature deep-forest atmosphere on Auth by default, **or** optionally adapt auth surfaces via theme variables (`auth.css` currently has `6` hard-coded hex values and `39` raw `rgba()` calls). Proposed safe default: migrate `auth.css` to theme tokens so dark mode blends cleanly and light mode preserves the crisp forest-green onboarding bridge (keep official Google/Microsoft SVG brand colors in `SocialAuthProviders.tsx` unchanged).
6. **Topbar, Sidebar, MobileNavigation, 404 & Shared States:**
   - Remove stale `"Foundation Preview"` label from `Topbar.tsx` (or replace with subtle live theme toggle button `Light/Dark/System`).
   - De-duplicate `Topbar` route label when the page already shows `<h1>` of the same title (show parent context `Dashboard` or subtle module breadcrumb only on nested sub-routes, keep single clean title datum).
   - Update stale `"Pending Milestone X"` copy in `navigation.ts`.
   - Polish `EmptyState`, `ErrorState`, `LoadingState`, and global `RouteNotFound` with semantic tokens.
7. **Landing Page (`/` — FROZEN):**
   - **Zero edits planned** under `src/features/landing/`. Because `--asc-forest`, `--asc-ivory`, `--asc-sand`, etc. retain their exact light hex values unchanged, landing page visuals stay frozen and verified. If any CSS interaction occurs via global `tokens.css`, document it explicitly and re-run `LandingPage.test.tsx` + production Edge landing QA.

---

## 6. React Render-Loop & Recursion Audit

All `7` `useEffect` occurrences across `136` non-landing source files were inspected directly:

| File | Hooks | Verdict | Notes / Recommendation |
| :--- | :--- | :--- | :--- |
| `features/auth/context/AuthContext.tsx` | `1` `useEffect` | **SAFE** | Guarded by `hasSignedInRef` + monotonic `mutationSeqRef`. |
| `features/auth/pages/LoginPage.tsx` | `1` `useEffect` | **SAFE** | OAuth callback guarded by `handledCallbackRef.current` (prevents replay). |
| `features/auth/pages/VerifyEmailPage.tsx` | `2` `useEffect` | **SAFE** | Email verification guarded by `verifiedOnceRef`; cooldown timer clears cleanly on unmount. |
| `features/dashboard/components/MobileNavigation.tsx` | `2` `useEffect` | **SAFE** | Route close checks `prevPathnameRef.current !== pathname`; keydown listener & scroll lock cleaned up cleanly. |
| `features/profile/pages/ProfilePage.tsx` | `1` `useEffect` | **SAFE (add regression test)** | Previously looped in M8 before `useMemo([snapshotOverride, user])` fix. Add explicit StrictMode regression test in Stage 2/3, or replace effect sync with a keyed child form reset. |
| `features/settings/pages/SettingsPage.tsx` | `0` `useEffect` | **Minor state note** | `useState(initialData)` runs once on mount; fine for current static defaults, document if live backend query arrives later. |
| Recursive / circular components | `0` found | **SAFE** | All 4 nested routers (`Learning`, `Assessment`, `Intelligence`, `Roadmap`) are flat `<Routes>` switches. |

---

## 7. Risks, Mitigations & Functionality That Must Stay Untouched

### Must Remain Untouched
- All routes and lazy-loading boundaries (`App.tsx`, `DashboardShell.tsx`, `vite.config.ts`).
- `AuthContext`, `ProtectedRoute`, OAuth provider flows, Zod validation, `authService.ts`, and `SocialAuthProviders.tsx` official brand marks.
- `src/features/dev-preview/` double gate (`DEV && VITE_DEV_PREVIEW === "true"`) and zero production bundle leakage.
- All service contracts (`api-contracts.md`), memory-only editor buffer, honest unavailable/empty states, zero fabricated scores/streaks/certificates.
- Frozen landing page (`src/features/landing/`, `public/assets/video/`, `video-production/`).
- `backend/`, `database/`, `ai-ml/`, and `infrastructure/`.

### Key Risks & Mitigations
| Risk | Mitigation |
| :--- | :--- |
| Converting `bg-white` (`162` hits) breaks existing light-mode visual polish or tests | Migrate systematically via Tailwind semantic token aliases; verify light + dark screenshots side-by-side at every stage. |
| `ThemeProvider` / `localStorage` throws in restricted browsers or Node 26 jsdom tests | Wrap storage reads/writes in `try/catch`; fall back cleanly to `"system"` / `"light"` in memory; add `ThemeProvider.test.tsx`. |
| Changing `DashboardHeader` `<h1>` text or `SettingsPage` labels breaks existing Vitest assertions | Inspect & update matching test assertions transparently alongside component changes (never weaken behavior assertions). |
| Mobile coding workspace tab UI hides elements from tests expecting prose + editor together | Check `AssessmentWorkspace.test.tsx` and keep desktop side-by-side while making mobile switcher preserve semantic DOM / accessibility (`aria-controls`). |
| Missing `unslop AI slop.md` rules cause subjective rework after Stage 2 | **Stop now and request the file or explicit confirmation before starting Stage 2.** |

---

## 8. Expected Files to Change (Stages 2–6)

- **Stage 2 (Design System & Theme Core):** `frontend/index.html`, `frontend/tailwind.config.js`, `frontend/src/styles/tokens.css`, `frontend/src/styles/global.css`, `frontend/src/app/theme/{ThemeProvider.tsx,useTheme.ts}`, `frontend/src/app/App.tsx` (wrap `ThemeProvider` only), `frontend/src/components/ui/workspace/{Button,Badge,StatusNotice,PageHeader,PageContainer,SectionHeader,EmptyState,ErrorState,LoadingState,index}.ts(x)`, `frontend/src/features/dashboard/{workspace.css,navigation.ts,components/{AppShell,Sidebar,Topbar,MobileNavigation}.tsx}`, plus new `frontend/tests/ThemeProvider.test.tsx`.
- **Stage 3 (Principal Pages):** `frontend/src/features/dashboard/components/student/*.tsx`, `frontend/src/features/dashboard/pages/StudentDashboardPage.tsx`, `frontend/src/features/profile/{pages/ProfilePage,components/ProfileForm}.tsx`, `frontend/src/features/assessments/{pages/*,components/*}.tsx`, `frontend/src/features/progress/{pages/ProgressPage,components/ActivityTimelineSection}.tsx`, `frontend/src/features/intelligence/{pages/*,components/*}.tsx`.
- **Stage 4 (Remaining Pages):** `frontend/src/features/learning/{pages/*,components/*}.tsx`, `frontend/src/features/roadmap/{pages/*,components/*}.tsx`, `frontend/src/features/achievements/{pages/AchievementsPage,components/CertificatePanel}.tsx`, `frontend/src/features/settings/pages/SettingsPage.tsx`, `frontend/src/features/auth/components/{auth.css,AuthLayout.tsx}`, `frontend/src/features/auth/pages/*.tsx` (token polish only).
- **Stage 5–6 (Theme Sweep & Full QA):** Light/dark/system audit across every route, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, preview leak scan, 5-viewport × 2-theme headless Edge screenshots (`1440×900`, `1280×800`, `768×1024`, `390×844`, `360×800`), contrast & heading/duplicate DOM verification, and final completion report.

---

## 9. Stage 1 Stop Gate & Owner Decisions Required

Before proceeding to **Stage 2 — Shared Design System**, please confirm:

1. **`unslop AI slop.md`:** Please share/attach the file (or place it inside the repository) — or confirm proceeding solely with the existing rules in `MASTER_FRONTEND_CONTROL.md` §4 and `WORKFLOW_EXECUTION_PROTOCOL.md`.
2. **Auth Pages Theme Behaviour:** Keep `/login`, `/register`, etc. in ASCENDARY's signature deep-forest atmosphere in both modes (recommended to preserve landing-to-auth continuity), **or** give Auth a matching ivory light surface when Light mode is active?
3. **Dashboard `<h1>` Title & Quick Navigation:** Approve shortening `"ASCENDARY Student Readiness Workspace"` to `"Student Dashboard"` (avoiding repeated brand name next to the sidebar) and trimming duplicated `QuickNavigation` / header CTA links.
4. **Topbar `"Foundation Preview"` Label:** Approve removing this stale label (replacing that slot with the compact theme switcher trigger).
