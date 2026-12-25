# ASCENDARY — Master Frontend Control Document

> **Document Class:** Permanent Repository Governance & Frontend Engineering Source of Truth
> **Repository:** BuildSetu (`https://github.com/donnyravi-alt/Buildsetu_ed.git`)
> **Product:** **ASCENDARY** *(rebranded from SkillBridge AI; internal workspace/repository identifier remains `BuildSetu`)*
> **Branch Baseline:** `feature/frontend` at commit `4f6b189ae7d263bbe7f3f77f4ffaa99a7075df08` (`4f6b189`)
> **Last Updated:** 2026-12-25

---

## Status Classification Legend

Every architectural, visual, API, and workflow statement in this document is explicitly classified so future agents never mistake a planned capability for implemented code:

| Tag | Meaning |
|---|---|
| **`VERIFIED EXISTING IMPLEMENTATION`** | Directly observed in committed/checked repository source, config, assets, or tool output at commit `4f6b189`. |
| **`APPROVED FUTURE REQUIREMENT`** | Product scope, workflow, or technical architecture approved in `AGENTS.md`, `MEMORY.md`, `ADR-0001`/`ADR-0002`, or owner instructions, not yet implemented in `frontend/`. |
| **`RECOMMENDATION`** | Proposed engineering structure or UX pattern not yet locked by code or ADR. |
| **`NOT IMPLEMENTED`** | Does not exist in the codebase (`frontend/src/`, `backend/`, `database/`, `ai-ml/`). |
| **`NOT VERIFIED`** | Not yet tested or observed in this repository environment (e.g., physical mobile touch devices, CodeRabbit GitHub App). |
| **`REQUIRES OWNER DECISION`** | Unresolved scope, visual asset, or policy question requiring explicit project-owner confirmation. |

---

## 1. Project Identity & Product Vision

- **Brand Identity (`VERIFIED EXISTING IMPLEMENTATION`):** **ASCENDARY** — an intelligent technical skill-development, diagnostic assessment, and career-readiness platform built inside the **BuildSetu** repository.
- **Public Brand Philosophy (`VERIFIED EXISTING IMPLEMENTATION`):** **`DISCOVER → DEVELOP → DEMONSTRATE → RISE`**.
- **Target Audience & Initial Domains (`VERIFIED EXISTING IMPLEMENTATION`):** Indian CSE/IT college students; initial scope strictly focused on **Python**, **Data Structures & Algorithms (DSA)**, **DBMS**, and **SQL**.
- **Internal Product Workflow (`APPROVED FUTURE REQUIREMENT`):** `1. Diagnose → 2. Learn → 3. Verify → 4. Match → 5. Improve`.
  - **Phase A (Core MVP):** `Diagnose → Learn → Verify` + Readiness Dashboard.
  - **Phase B (Deferred until verification trust is established):** `Match → Improve` (internship matching).
- **MVP Exclusions (`AGENTS.md`, `APPROVED FUTURE REQUIREMENT`):** Live 1-on-1 video mentoring, full multi-file cloud IDEs, mass-recruiter aptitude/verbal prep, additional languages beyond Python/DSA/DBMS/SQL, and B2B ATS suites.
- **Credibility Rule (`VERIFIED EXISTING IMPLEMENTATION`):** Never fabricate user metrics, diagnostic scores, percentages, placement outcomes, salary claims, testimonials, ratings, AI capabilities, or live backend calls in mock data or copy. Mock data must be explicitly labeled as development/preview fixtures.

---

## 2. Verified Frontend Architecture (`VERIFIED EXISTING IMPLEMENTATION`)

### 2.1 Technology Stack & Dependencies (`frontend/package.json`)

- **Package Name:** `ascendary-frontend` (`0.1.0`, ESM `"type": "module"`).
- **Runtime Dependencies:**
  - `react` (`^18.3.1`), `react-dom` (`^18.3.1`)
  - `react-router-dom` (`^7.1.1`)
  - `@tanstack/react-query` (`^5.62.0`)
  - `react-hook-form` (`^7.54.2`), `zod` (`^3.24.1`)
  - `lucide-react` (`^0.468.0`)
- **Tooling & DevDependencies:**
  - Vite (`@vitejs/plugin-react` `^4.3.4`), TypeScript (`~5.6.2`, `strict: true`, `noUnusedLocals`, `noUnusedParameters`, `jsx: react-jsx`), Tailwind CSS (`^3.4.17`), PostCSS (`^8.4.49`), Autoprefixer (`^10.4.20`).
  - ESLint (`^9.17.0`) flat config (`frontend/eslint.config.js`) with `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals` (`^15.14.0`).
  - Testing: Vitest (`^2.1.8`), `jsdom` (`^25.0.1`), `@testing-library/react` (`^16.1.0`), `@testing-library/jest-dom` (`^6.6.3`).
- **Missing Form Adapter (`NOT IMPLEMENTED` / `RECOMMENDATION`):** `@hookform/resolvers` is not currently installed in `frontend/package.json`. Before implementing complex multi-field Zod-validated React Hook Form screens (Prompt 2+), verify whether to install `@hookform/resolvers` with explicit dependency approval or validate directly with Zod inside `onSubmit`.

### 2.2 NPM Scripts (`frontend/package.json`)

| Script | Command | Status |
|---|---|---|
| `npm run dev` | `vite` | `VERIFIED EXISTING IMPLEMENTATION` |
| `npm run build` | `tsc -b && vite build` | `VERIFIED EXISTING IMPLEMENTATION` |
| `npm run preview` | `vite preview` | `VERIFIED EXISTING IMPLEMENTATION` |
| `npm run lint` | `eslint .` | `VERIFIED EXISTING IMPLEMENTATION` |
| `npm run typecheck` | `tsc --noEmit` | `VERIFIED EXISTING IMPLEMENTATION` |
| `npm test` | `vitest run` | `VERIFIED EXISTING IMPLEMENTATION` |

### 2.3 Application Entry, Routing & Directory Structure (`VERIFIED EXISTING IMPLEMENTATION`)

- **Entry Point (`frontend/src/main.tsx`):** Mounts `<StrictMode><App /></StrictMode>` and loads `frontend/src/styles/global.css`.
- **HTML Shell (`frontend/index.html`):** Loads Manrope, DM Sans, and DM Mono from Google Fonts, sets `<title>ASCENDARY — Discover · Develop · Demonstrate · Rise</title>`, and uses `/assets/brand/ascendary-logo-reference.jpg` as favicon.
- **Router (`frontend/src/app/App.tsx`):** Wraps `<BrowserRouter>` inside `<QueryClientProvider client={new QueryClient()}>` with 3 active routes:
  - `/` → `<LandingPage />` (`VERIFIED EXISTING IMPLEMENTATION` — **FROZEN**)
  - `/early-access` → `<EarlyAccessPlaceholder />` (`VERIFIED EXISTING IMPLEMENTATION` — forest-green glass placeholder linking back to `/` and `/dashboard`)
  - `/dashboard` → `<DashboardShell />` (`VERIFIED EXISTING IMPLEMENTATION` — light-first `#F7F5EF` placeholder shell with 4 preview links, no live API calls)
- **Current Source Tree:**

```text
frontend/
├── index.html
├── package.json / package-lock.json
├── eslint.config.js / postcss.config.js / tailwind.config.js
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json / vite.config.ts
├── public/assets/
│   ├── brand/ascendary-logo-reference.jpg
│   └── video/
│       ├── ascendary-intro-desktop.mp4   (16.42 MB, H.264 High, -g 8, -an, +faststart)
│       ├── ascendary-intro-mobile.mp4    (8.70 MB, H.264 Main, 1280x720, -g 8, -an)
│       ├── ascendary-intro-opening.webp  (0.07 MB, Frame 0 opening poster)
│       └── ascendary-intro-poster.webp   (0.07 MB, Frame 885 logo poster — reduced-motion fallback)
├── src/
│   ├── main.tsx
│   ├── app/App.tsx
│   ├── components/brand/AscendaryLogo.tsx
│   ├── styles/
│   │   ├── tokens.css
│   │   └── global.css
│   └── features/
│       ├── dashboard/DashboardShell.tsx
│       └── landing/
│           ├── LandingPage.tsx / landing-page.css
│           ├── EarlyAccessPlaceholder.tsx
│           └── components/
│               ├── AmbientNetworkCanvas.tsx
│               ├── CursorRippleLayer.tsx
│               ├── HeroSection.tsx
│               ├── IntelligenceNetwork.tsx
│               ├── CinematicIntroSection.tsx / cinematic-intro.css
│               ├── ChallengeSection.tsx
│               ├── LearningComparisonSection.tsx / learning-comparison.css
│               ├── MethodSection.tsx
│               ├── SkillDomainsSection.tsx
│               ├── GlowSurface.tsx / glow-surface.css
│               ├── FinalCtaSection.tsx
│               └── LandingFooter.tsx / forest-footer.css
├── tests/
│   ├── setup.ts            (jsdom canvas getContext & HTMLMediaElement.pause mocks)
│   └── LandingPage.test.tsx (8 unit tests — PASS)
└── video-production/       (Standalone 30s WebGL2 source; dist/ ignored by .gitignore)
```

### 2.4 State, API, Services & Integration Status (`NOT IMPLEMENTED` Beyond TanStack Query Root)

- `QueryClientProvider` is wired in `App.tsx`, but `src/services/`, `src/hooks/`, `src/types/`, authentication guards, HTTP clients (`API_BASE_URL`), and mock data fixtures are **`NOT IMPLEMENTED`**.
- `backend/`, `database/`, and `ai-ml/` contain `.gitkeep` and `README.md` scaffolds only (**`NOT IMPLEMENTED`**).

---

## 3. Approved Design System (`VERIFIED EXISTING IMPLEMENTATION`)

### 3.1 Official Colour Tokens (`frontend/src/styles/tokens.css` & `tailwind.config.js`)

| Token Name | CSS Variable | Tailwind Class Hint | Hex | Surface Usage |
|---|---|---|---|---|
| **Forest** | `--asc-forest` | `forest` | `#153D32` | Primary brand colour, active workspace nav, primary dark headers |
| **Forest Deep** | `--asc-forest-deep` | `forest-deep` | `#102E26` | Landing canvas base, button text on sand CTA, dark overlays |
| **Sand** | `--asc-sand` | `sand` | `#E9DFC9` | Primary sand CTA fill, soft warm workspace panel tint |
| **Ivory** | `--asc-ivory` | `ivory` | `#F7F5EF` | Light-first workspace background (`DashboardShell`), light headline ink |
| **Sage** | `--asc-sage` | `sage` | `#8CA995` | Secondary editorial emphasis, subtle progress/skill accents |
| **Graphite** | `--asc-graphite` | `graphite` | `#252C28` | Body text on light ivory workspace surfaces |
| **Brass** | `--asc-brass` | `brass` | `#B88B55` | Focus rings, restrained glow accents, milestone markers |
| **Muted** | `--asc-muted` | `muted` | `#68746D` | Secondary labels and helper copy on light surfaces |
| **Border** | `--asc-border` | `border` | `#E4E5DD` | 1px hairlines on ivory workspace cards/tables |

### 3.2 Typography (`VERIFIED EXISTING IMPLEMENTATION`)

| Role | Variable | Font Stack | Rules |
|---|---|---|---|
| **Display / Headings** | `--asc-font-display` | `Manrope` | Editorial hierarchy, restrained tracking (`-0.02em` to `-0.028em`), no random italics |
| **Body / UI** | `--asc-font-sans` | `DM Sans` | Clear contrast (`>= 4.5:1`), 14px–16px readable body copy |
| **Technical Labels** | `--asc-font-mono` | `DM Mono` | Strictly limited to technical identifiers, code, scores, tabular numerals (`tabular-nums`) |

### 3.3 Brand Mark & Logo Rules (`VERIFIED EXISTING IMPLEMENTATION` + `REQUIRES OWNER DECISION`)

- Use `AscendaryLogo` (`src/components/brand/AscendaryLogo.tsx`), which supports `variant="wordmark"` (currently used in light/dark compact headers) and `variant="reference"` (displays `ascendary-logo-reference.jpg`).
- **Strictly Prohibited:** Reusing SkillBridge AI branding, substituting generic AI icons or Lucide icons for the brand symbol, or fabricating vector approximations of the geometric `A` emblem.
- **Asset Limitation (`REQUIRES OWNER DECISION`):** Transparent SVG exports (`ASCENDARY_BRAND_ASSETS.markSvg = "/assets/brand/ascendary-mark.svg"` and `fullSvg = "/assets/brand/ascendary-logo.svg"`) are reserved in `AscendaryLogo.tsx` but **`NOT IMPLEMENTED`** / pending from the project owner.

### 3.4 Light Mode vs. Dark Mode Policy (`REQUIRES OWNER DECISION` / Deferred Milestone)

- **Workspace Theme (`VERIFIED EXISTING IMPLEMENTATION`):** Landing & early-access onboarding surfaces use the deep forest-green brand world (`#0b201a` → `#102e26` → `#153d32`), while authenticated workspace screens (`DashboardShell`) use the light-first ivory canvas (`#F7F5EF`) with `#153D32` Forest primary actions and `#E4E5DD` borders.
- **Dark Mode Toggle (`APPROVED FUTURE REQUIREMENT` — Deferred):** Do **NOT** add a dark/light mode toggle during Milestones 1–9. Dark-mode support is deferred to a dedicated post-Milestone-9 theme pass using shared CSS custom properties once all application screens are stable.

---

## 4. UI/UX Engineering Standards (`APPROVED FUTURE REQUIREMENT`)

Every post-landing page must maintain the ASCENDARY editorial quality established on the landing page:

1. **No AI-Slop Patterns:** Avoid purple/neon gradients, stacked heavy drop-shadows, decorative bouncing widgets, decorative section numbering where unnecessary, excess rounded pill badges on every sentence, generic "brain/sparkle AI" illustrations, and trailing full stops on headings.
2. **Restrained Glassmorphism:** Reserve subtle backdrop blur (`blur(10px–14px)`) and translucent forest/ivory borders strictly for floating navigation, contextual overlays, or deliberate modal/auth cards—never wrap every table cell or inner metric card in stacked glass.
3. **Interactive States Required Everywhere:** Every data-driven or action screen (Auth, Dashboard, Learning, Assessment, Skill Intelligence, Supporting Pages) must handle:
   - Loading state (calm skeleton or inline indicator, no erratic layout jump)
   - Empty state (honest guidance + clear next CTA)
   - Validation / Error state (accessible inline messages + retry path, never stack traces)
   - Success feedback (clear confirmation)
4. **Accessibility & Motion (`VERIFIED EXISTING IMPLEMENTATION` standard to preserve):**
   - Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`, `<h1>`–`<h3>` hierarchy without skipped levels).
   - Visible brass keyboard focus rings (`:focus-visible`), keyboard operable controls (e.g., `role="slider"` + arrow/Home/End keys on custom interactive widgets), accessible names on icon buttons.
   - Strict `prefers-reduced-motion: reduce` support disabling parallax, canvas animations, and smooth transitions gracefully.

---

## 5. Frozen Landing Page — Protected Assets & Implementation (`VERIFIED EXISTING IMPLEMENTATION`)

The entire landing page (`/`) is **APPROVED AND FROZEN**. **Do NOT modify, redesign, refactor, or regress any file under `src/features/landing/` (except future routing links/shared token imports if non-breaking), `public/assets/video/`, or `video-production/` during Milestones 1–9.**

### Documented Frozen Components (`feature/frontend` @ `4f6b189`)

1. **Global Coordinated Background & Pointer Layers (`LandingPage.tsx`):**
   - `AmbientNetworkCanvas` (`position: fixed; z-index: 0`): Deterministic 38–68 node neural constellation rendered across the full landing page with gentle scroll parallax and `(pointer: fine)` repulsion; stops `rAF` in `prefers-reduced-motion`.
   - `CursorRippleLayer` (`position: fixed; z-index: 3; pointer-events: none`): Desktop fine-pointer brass/sage ambient glow and throttled subtle rings; automatically dims/fades over `#story` so the cinematic video remains unobstructed.
2. **Hero & Navigation (`HeroSection.tsx`, `IntelligenceNetwork.tsx`):**
   - Floating blurred-glass header (`max-width: 1296px`) with desktop nav (`How it works`, `Skill domains`, `Our approach`, `Dashboard preview`), `Get started ↗` button, and responsive hamburger drawer (`<= 620px`) with `Escape` close support.
   - Headline (`Know what you know / Discover what’s next`), `Explore your skills` / `Watch the story` CTAs, and orbital `IntelligenceNetwork` focal canvas (`aria-hidden="true"`).
3. **Locally Sticky Cinematic Video (`CinematicIntroSection.tsx`, `cinematic-intro.css`):**
   - Uses approved scrub-optimized web assets (`ascendary-intro-desktop.mp4` `>= 769px`, `ascendary-intro-mobile.mp4` `<= 768px`, `ascendary-intro-opening.webp` opening poster, `ascendary-intro-poster.webp` reduced-motion fallback). Master `frontend/video-production/dist/ascendary-intro.mp4` (`66.95 MB`, `30.00s`, `1920x1080`) is preserved untouched locally (gitignored via `dist/`).
   - Strict activation boundary (`currentTime === 0.00s` while Hero is leaving), `420svh` runway with `100svh` sticky viewport keeping full `16:9` uncropped (`object-fit: cover` inside `aspect-ratio: 16/9`), damped `rAF` playhead interpolation, final logo hold (`94% → 100%`), **zero progress bar**, 4-edge forest feathering, and static 4-chapter reduced-motion fallback (`height: auto`).
4. **Challenge (`ChallengeSection.tsx`):** 3 asymmetric forest pillars (`Baseline` `quiet`, `Focus` `brass`, `Evidence` `sage`) wrapped in `GlowSurface`.
5. **Interactive Learning Comparison (`LearningComparisonSection.tsx`, `learning-comparison.css`):** Starts at `0%` (`Without ASCENDARY`), draggable left → right via `clip-path: inset(0 X% 0 0)` with opaque grid-matched layers (`grid-area: 1 / 1`), supporting mouse, touch (`touch-action: pan-y`), and keyboard slider (`ArrowLeft`/`ArrowRight`/`Shift`/`Home`/`End`).
6. **Method / Progress with Purpose (`MethodSection.tsx`):** 2-column layout (`0.82fr / 1.18fr`) with 2×2 differentiated stage cards (`Discover` `editorial`, `Develop` `technical`, `Demonstrate` `evidence`, `Rise` `finishing`) wrapped in `GlowSurface`.
7. **Skill Domains (`SkillDomainsSection.tsx`):** 4 aligned initial domain cards (`Python`, `Data Structures & Algorithms`, `DBMS`, `SQL`) wrapped in `GlowSurface` (`variant="domain"`).
8. **Final CTA (`FinalCtaSection.tsx`) & Forest Rise Footer (`LandingFooter.tsx`, `forest-footer.css`):** Clean CTA linking to `/early-access`, followed by the 3-column footer sitting above 4 overlapping monotone SVG forest-ridge and spruce/pine silhouette layers (`#0e2a22 → #0a2019 → #071812 → #040d0a`) with restrained `prefers-reduced-motion`-safe GPU scroll parallax.

---

## 6. Component Architecture & Governance

### 6.1 Domain & Reuse Rules

- **Strict Five-Domain Separation (`ADR-0001` & `.agents/rules/component-boundaries.md`, `VERIFIED EXISTING IMPLEMENTATION`):**
  - Never mix FastAPI, PostgreSQL/SQL, sandbox execution, or AI/ML training/inference logic into `frontend/`.
  - `frontend/` communicates exclusively with `backend/` via typed `services/` targeting `API_BASE_URL` (using mock adapters cleanly separated behind interfaces until Milestone M4/M5 backend APIs are ready).
- **Recommended Scalable Directory Layout (`RECOMMENDATION` extending verified `frontend/src/`):**
  - `src/app/` — Route definitions, auth/route guards, `QueryClientProvider`, error boundary.
  - `src/components/ui/` — Shared accessible workspace primitives (buttons, form inputs, status badges, drawers, empty/error states, loading skeletons) reused across Prompts 2–8.
  - `src/components/brand/` — `AscendaryLogo` (existing).
  - `src/features/landing/` — **FROZEN**.
  - `src/features/auth/` — Prompt 2 screens + Zod schemas.
  - `src/features/dashboard/` — Prompt 3 layout shell (`DashboardLayout`, responsive sidebar/topbar) + Prompt 4 Student Dashboard.
  - `src/features/learning/` — Prompt 5 Learning Workspace.
  - `src/features/assessments/` — Prompt 6 Assessment Workspace (MCQ + Python/SQL coding runner UI + async job polling).
  - `src/features/intelligence/` — Prompt 7 Skill Intelligence Centre.
  - `src/features/profile/` — Prompt 8 Profile, Settings, History, Achievements, Notifications.
  - `src/services/` & `src/types/` — Typed API contracts & mock fixtures matching `docs/architecture/api-contracts.md`.

### 6.2 Shared Visual Primitive Rules

- Reuse `GlowSurface` (`src/features/landing/components/GlowSurface.tsx`) rather than copying glow CSS into new components if subtle brass/sage pointer-tracked framing is needed on dark forest surfaces (e.g., Auth).
- Do not duplicate navigation headers, card shells, or modal containers across features—extract one shared primitive under `src/components/ui/` or `src/features/dashboard/`.

---

## 7. Backend & AI/ML Integration Boundaries (`APPROVED FUTURE REQUIREMENT` / `NOT IMPLEMENTED`)

Frontend milestones (Prompts 2–8) **must design mock services and DTOs to mirror the approved contracts** in `docs/architecture/api-contracts.md` (`ADR-0002`), while clearly labeling all current UI responses as mock/preview state:

- **Backend Foundation (`NOT IMPLEMENTED`):** Python + FastAPI + PostgreSQL (`API_BASE_URL`).
- **Authentication & CSRF (`APPROVED FUTURE REQUIREMENT`):** `HttpOnly`, `Secure`, `SameSite=Lax` session cookies + `X-CSRF-Token` on mutations (`POST /api/v1/auth/register`, `/login`, `/logout`, `GET /api/v1/auth/me`, `PUT /api/v1/profile`). Frontend must **not** store long-lived auth tokens in `localStorage`.
- **Diagnostic & Practice Flow (`APPROVED FUTURE REQUIREMENT`):**
  - `GET /api/v1/questions` (filtered by `skill`/`topic`/`question_type`; hidden test cases stripped by backend).
  - `POST /api/v1/diagnostics/attempts` → `GET /api/v1/diagnostics/attempts/{id}` → `POST /api/v1/diagnostics/attempts/{id}/submit` (supports `Idempotency-Key` UUID).
  - `POST /api/v1/submissions` (returns `202 Accepted` + `job_id`, supports `Idempotency-Key`) → poll `GET /api/v1/jobs/{id}` (`queued` → `running` → `completed` | `failed` | `expired`, honoring `Retry-After: 2`) → read `GET /api/v1/submissions/{id}`.
  - `GET /api/v1/gaps`, `GET /api/v1/learning/recommendations`, `PATCH /api/v1/learning/recommendations/{id}`, `GET /api/v1/readiness`.
- **AI/ML Integrity Rule (`APPROVED FUTURE REQUIREMENT`):**
  - Coding, SQL, MCQ, and Phase A gap scoring are **deterministic** (`Backend` + `Dedicated Sandbox VM` + deterministic rubric engine).
  - Optional AI outputs (`/v1/feedback` hints) **never override deterministic scores** (`override_grade: false`) and the frontend must never display unverified AI feedback as an official grade.

---

## 8. Code Quality, Repository & Antigravity Governance

### 8.1 Coding Standards (`AGENTS.md`, `VERIFIED EXISTING IMPLEMENTATION`)

- TypeScript strict mode (`noUnusedLocals`, `noUnusedParameters`, `noImplicitAny` via `strict: true`). Zero `eslint` warnings/errors on new files.
- Keep pointer/scroll animations in `requestAnimationFrame` + DOM refs (`AmbientNetworkCanvas`, `CursorRippleLayer`, `GlowSurface`)—never trigger React state updates on high-frequency mouse/scroll events.
- Add concise JSDoc/TSDoc docstrings on shared primitives, hooks, and service interfaces.
- Preserve existing comments and documentation unless directly superseded.

### 8.2 Git & Branch Rules (`AGENTS.md`, `VERIFIED EXISTING IMPLEMENTATION`)

- **Never** develop directly on `main`. Work only on approved feature branches (currently `feature/frontend`; verify before creating any new feature branch).
- **Never** force-push, `git reset --hard`, `git clean -fd`, rewrite history, or commit/push/merge without explicit owner approval.
- Follow **Conventional Commits** (`feat(frontend): ...`, `fix(frontend): ...`, `test(frontend): ...`, `docs(frontend): ...`) supporting BuildSetu's 400+ meaningful commit lifecycle target (`docs/development/commit-ledger.md`). Never create artificial commits to inflate the count; uncommitted work counts toward the target only once committed.
- **Asset & Cache Hygiene (`.gitignore`):** Never commit `.env`, secrets, `node_modules/`, `dist/`, `frontend/tsconfig.*.tsbuildinfo`, temporary screenshots, or scratch logs. Note `frontend/video-production/dist/` is intentionally gitignored so `ascendary-intro.mp4` (`66.95 MB`) remains preserved locally without bloating GitHub.

### 8.3 Tool & Subagent Rules (`VERIFIED EXISTING IMPLEMENTATION`)

- Verify active tools before citing them: Antigravity is the active orchestrator. Roo Code (`rooveterinaryinc.roo-cline-3.54.0`) is installed in VS Code (not programmatically invocable here). GSD CLI, Ralph Loop CLI, CodeRabbit CLI, and Chrome `DevToolsActivePort` automation were not installed locally in the last audit.
- Browser verification in this workspace runs reliably via local `vite preview` + `puppeteer-core` headless Microsoft Edge (`--no-first-run --disable-extensions --disable-background-networking`), aborting external Google Fonts requests inside sandboxed runs. Never claim physical iOS/Android device verification unless actually run on a real device.

---

## 9. Nine Frontend Implementation Milestones (`APPROVED FUTURE REQUIREMENT`)

Execution proceeds **strictly one milestone at a time**, pausing after each milestone for owner inspection and approval:

| # | Milestone | Primary Route(s) & Focus | Reusable Dependencies / Constraints |
|---|---|---|---|
| **01** | **Frontend Audit & Architecture** *(Prompt 1 — Audit Only)* | Inspect routes, shared types, service interfaces, mock boundaries, and component structure before writing application code. | Zero feature implementation in Prompt 1; produces verified plan & file map. |
| **02** | **Authentication Experience** *(Prompt 2)* | `/login`, `/register`, `/forgot-password`, `/reset-password`, `/verify-email` (or unified auth routes under `/auth/*` linked cleanly from `/early-access` & Hero `Get started`). | Forest-green glass card styling aligned with `EarlyAccessPlaceholder`, subtle `AmbientNetworkCanvas`/`GlowSurface` reuse, Zod validation, `react-hook-form`, clear mock notice (`HttpOnly` cookie session placeholder). |
| **03** | **Dashboard Foundation** *(Prompt 3)* | Shared authenticated application shell (`DashboardLayout`, collapsible responsive sidebar, top workspace bar, breadcrumbs, active nav indicators, mobile bottom/drawer nav). | Upgrade `DashboardShell.tsx` cleanly into light-first `#F7F5EF` Ivory workspace shell (`Manrope` + `DM Sans` + `DM Mono`), preserving zero fabricated scores. |
| **04** | **Student Dashboard** *(Prompt 4)* | `/dashboard` — Readiness overview (`latest_score` vs `best_score` fixture slots), per-domain progress bars (`Python`, `DSA`, `DBMS`, `SQL`), study goals, recent activity, empty/first-visit diagnostic CTA. | Uses shared card/badge primitives; clearly badges fixture/mock state until `GET /api/v1/readiness` connects. |
| **05** | **Learning Workspace** *(Prompt 5)* | `/learning` — Domain learning paths, structured topic roadmap, curated study resources, module status toggles (`in_progress` / `completed` mirror of `PATCH /api/v1/learning/recommendations/{id}`). | Tabular numerals for completion counters; clean empty/loading/error handling. |
| **06** | **Assessment Workspace** *(Prompt 6 — Major Milestone)* | `/assessments` & `/assessments/:id` — Diagnostic & practice runner supporting MCQs, Python coding editor pane, SQL query workspace, async submission state machine (`queued → running → completed / failed / expired`), deterministic test-case output (public tests only), optional non-authoritative hint block. | Mirrors `POST /api/v1/diagnostics/attempts`, `/submit`, `POST /api/v1/submissions` + `GET /api/v1/jobs/{id}`; hidden tests never mocked as exposed. |
| **07** | **Skill Intelligence Centre** *(Prompt 7)* | `/intelligence` — Domain competency radar/matrix, prioritized `skill_gaps` (`high`/`medium`/`low` severity matching `/v1/diagnose`), progression history, and explainable next-step recommendations. | Grounded in deterministic gap/rubric outputs; clear distinction between deterministic deficits and advisory guidance. |
| **08** | **Supporting Pages** *(Prompt 8)* | `/profile`, `/settings`, `/history`, `/achievements`, `/notifications` — Student CSE/IT profile fields, attempt/submission history, earned verification milestones (no fake leaderboards), notification feed, account/session preferences. | Note: light/dark theme toggle remains deferred to post-Milestone-9 unless owner overrides; show honest placeholder controls or disabled preview state if backend-dependent. |
| **09** | **Full Integration & Final QA** *(Prompt 9)* | Cross-route navigation check, mock user-journey walkthrough (`Register/Login → Dashboard → Assessment → Skill Intelligence → Learning`), responsive checks across desktop/tablet/mobile (`1440px`, `1280px`, `1024px`, `768px`, `390px`, `360px`), accessibility audit, full Vitest suite, `typecheck`, `lint`, `build`, and screenshot inspection. | **Mandatory check:** Verify frozen landing page (`/`) has zero visual or functional regressions. |

---

## 10. Definition of Done & Quality Gates

A frontend milestone is **NOT complete** until ALL of the following pass cleanly on the final code:

1. Scope matches the single approved prompt; **frozen landing page (`/`) is untouched** (unless explicitly authorized) and backend/database/AI-ML remain untouched.
2. No mocked endpoints or static JSON fixtures are misrepresented as live API responses.
3. Shared primitives are reused cleanly without duplicating layout/card CSS.
4. `npm run typecheck` passes with 0 errors.
5. `npm run lint` passes with 0 errors/warnings.
6. `npm test` passes (with new/updated unit & interaction tests covering new components).
7. `npm run build` succeeds cleanly.
8. Browser QA inspects actual rendered desktop + mobile screenshots (`0` horizontal overflow, zero console/runtime errors, keyboard focus & reduced-motion verified).
9. `docs/project/DEVELOPMENT_STATE.md` is updated with actual changed files, test counts, and remaining limitations.

---

## 11. Known Technical Debt, Risks & Open Decisions

| Item | Classification | Detail |
|---|---|---|
| Transparent SVG logo files (`ascendary-mark.svg`, `ascendary-logo.svg`) missing | `REQUIRES OWNER DECISION` | Only raster `ascendary-logo-reference.jpg` exists in `public/assets/brand/`; `AscendaryLogo.tsx` uses text wordmark on dark surfaces until SVGs are provided. |
| `@hookform/resolvers` package missing | `NOT IMPLEMENTED` / `REQUIRES OWNER DECISION` | Required if using `zodResolver` cleanly with `react-hook-form` in Prompt 2; confirm before running `npm install`. |
| Light / Dark mode theme toggle | `APPROVED FUTURE REQUIREMENT` | Explicitly deferred past Milestone 9 so all dashboard/app screens share clean token architecture first. |
| Auth routing connection (`/early-access` vs `/login` / `/register`) | `REQUIRES OWNER DECISION` | Determine in Prompt 1/2 whether `/early-access` converts into a waitlist/onboarding bridge alongside `/login` and `/register` or stays reachable. |
| Physical iOS/Android mobile touch QA | `NOT VERIFIED` | Previous video/slider mobile checks used headless Edge viewport/touch emulation; physical device validation remains pending. |
| Untracked incremental cache files (`tsconfig.*.tsbuildinfo`) | `VERIFIED EXISTING IMPLEMENTATION` | Intentionally excluded from commits; consider adding `*.tsbuildinfo` to `.gitignore` in a dedicated chore commit. |
| Pre-existing `vite preview` + Playwright/Puppeteer Edge sandbox startup | `VERIFIED EXISTING IMPLEMENTATION` | Always launch Edge QA scripts with `--no-first-run --disable-extensions --disable-background-networking` and abort external Google Fonts requests inside the sandbox. |

---

## 12. Current Implementation Status (Post-`4f6b189` — Updated 2026-12-25)

*Sections 1–11 preserve the original Milestone 1 baseline documented at commit `4f6b189`. This section records the verified current state without rewriting historical baseline decisions.*

| Area | Status | Summary |
|---|---|---|
| **Milestone 1 — Frontend Audit & Governance** | **Implemented** | `docs/frontend/{FRONTEND_AUDIT_REPORT,MASTER_FRONTEND_CONTROL,WORKFLOW_EXECUTION_PROTOCOL}.md` created. |
| **Milestone 2 — Authentication UI** | **Implemented** | `/login`, `/register`, `/forgot-password`, `/reset-password`, `/verify-email`, `/early-access` bridge, `AuthContext` (memory-only), `ProtectedRoute`, `authService.ts` contract adapter, Zod schemas + custom `zodResolver.ts` (avoided installing `@hookform/resolvers`), single-brand `AuthLayout`, `vite-env.d.ts`, `AuthFlow.test.tsx` (`12` tests). |
| **Milestone 3 — Dashboard Foundation (Refined)** | **Implemented** | Framed `AppShell`, collapsible forest-green `Sidebar` (`248px` / `68px`), aligned `56px` `Topbar`, focus-trapped `MobileNavigation` drawer, single-source-of-truth `navigation.ts` (`7` primary + `2` account routes), `components/ui/workspace/` primitives, `ModuleFoundationPage.tsx`, `DashboardFoundation.test.tsx` (`7` tests). |
| **Milestone 4 — Student Dashboard** | **Implemented (Awaiting Owner Visual Approval)** | `StudentDashboardPage.tsx` (replaced obsolete `DashboardFoundationPage.tsx`) + 8 modular components under `components/student/`, `types/dashboard.ts`, `services/dashboardService.ts` (honest empty defaults; zero fabricated metrics), `STUDENT_DASHBOARD_IMPLEMENTATION.md`, `StudentDashboard.test.tsx` (`6` tests). |
| **Temporary Dev-Only Preview** | **Implemented (Temporary — Dev Only)** | `frontend/src/features/dev-preview/` + `frontend/tests/DevPreview.test.tsx` (`4` tests). Double-gated by `import.meta.env.DEV === true && import.meta.env.VITE_DEV_PREVIEW === "true"`; completely excluded from production `dist/` bundles. Delete cleanly before backend auth integration. |
| **`.tsbuildinfo` Hygiene** | **Resolved** | `*.tsbuildinfo` added to `.gitignore`. |
| **Automated Quality Baseline** | **Verified** | `typecheck` PASS, `lint` PASS, Vitest **`37/37` across `5` test files**, production `build` PASS (`0` preview strings/chunks). |
| **Frozen Landing Page (`/`)** | **Protected & Verified** | Untouched (`LandingPage.test.tsx` `8/8` + Edge regression checks passing). |
| **Milestones 5–9 & Backend/DB/AI-ML/Infra** | **Planned / Not Implemented** | Learning Workspace (M5), Assessment Workspace (M6), Skill Intelligence Centre (M7), Supporting Pages (M8), Final QA (M9), FastAPI backend, PostgreSQL schemas, AI/ML services, and sandbox VM remain unbuilt. |
| **Open Owner Decisions** | **Pending** | Transparent SVG logo exports (`ascendary-mark.svg`, `ascendary-logo.svg`), Milestone 4 visual sign-off, commit/push authorization, and optional sync of `400+` commit target in `AGENTS.md` / `docs/development/commit-ledger.md`. |
