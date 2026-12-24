# SkillBridge AI (BuildSetu) — Frontend Architecture

> **Status:** Proposed Blueprint — Framework Selection Pending (`TBD`)

---

## 1. Responsibilities (`frontend/`)
- Render user interfaces, forms, and AI-assisted workflows.
- Manage client-side UI state and server-cache state.
- Handle authentication flows (login, token/session refresh, logout, route guards).
- Enforce responsive layouts and WCAG 2.1 AA accessibility.

---

## 2. Recommended Application Structure

```text
frontend/
├── src/
│   ├── app/            # Routing, providers, global error boundaries
│   ├── features/       # Domain feature modules (auth, core workflows TBD)
│   ├── components/     # Reusable accessible UI primitives
│   ├── services/       # Typed API client targeting API_BASE_URL
│   ├── hooks/          # Shared state & query hooks
│   └── types/          # Shared API request/response DTOs
└── tests/              # Component & integration tests
```

---

## 3. State Management & API Integration
- **Server State:** Dedicated query/cache layer (e.g., TanStack Query or framework equivalent) for retries, loading/error states, and cache invalidation.
- **Client UI State:** Local component state or lightweight store for modals, filters, and theme.
- **API Integration:** Centralized HTTP client configured via `API_BASE_URL`, attaching auth headers/cookies, correlation IDs, and normalized error handling.

---

## 4. Frontend/Backend Communication Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant FE as Frontend (API Client)
    participant BE as Backend API
    U->>FE: Trigger action / form submit
    FE->>FE: Client-side schema validation
    FE->>BE: HTTPS Request + Auth Token + X-Request-ID
    alt Valid & Authorized
        BE-->>FE: 200/201 JSON Response
        FE-->>U: Render updated UI state
    else Validation / Auth / Server Error
        BE-->>FE: 4xx/5xx Structured Error JSON
        FE-->>U: Display accessible error feedback
    end
```

---

## 5. Responsive Design & Accessibility
- Mobile-first breakpoints, semantic HTML5 landmarks, keyboard-only navigation, visible focus rings, and ARIA attributes for dynamic loading/error announcements.

---

## 6. Technology Evaluation (Pending Approval)

| Option | Maintainability | Performance | Complexity | Recommendation |
| :--- | :--- | :--- | :--- | :--- |
| **Next.js (React + TypeScript)** | High (large ecosystem) | High (SSR/SSG) | Medium | **Recommended** if SEO/SSR is needed |
| **React + Vite (TypeScript)** | High | High (SPA) | Low-Medium | **Recommended** if pure authenticated SPA |
