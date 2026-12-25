# Temporary Development-Only Protected Page Preview

This isolated directory allows the project owner to visually inspect all nine protected ASCENDARY frontend routes locally before backend authentication exists.

**It is strictly for visual inspection and never creates a real or fake authenticated session.**

## Safety Guarantees
- Double-gated by `import.meta.env.DEV === true` **and** `VITE_DEV_PREVIEW === "true"`.
- In production builds (`npm run build`), Vite statically folds `import.meta.env.DEV` to `false`, completely excluding `DevPreviewShell` and `DevPreviewBanner` from `dist/`.
- Does **not** modify `ProtectedRoute.tsx`, `AuthContext.tsx`, `authService.ts`, OAuth flows, or backend API contracts.
- Writes nothing to `localStorage` or `sessionStorage`, sets no fake tokens, and passes `AuthContext.Provider value={null}` so the UI truthfully displays `No active session` and hides `Sign Out`.

## How to Activate Locally (PowerShell)

```powershell
cd C:\Users\donny\Downloads\BuildSetu_GitHub_Scaffold\BuildSetu\frontend
$env:VITE_DEV_PREVIEW="true"; npm run dev
```

Open any of the nine routes directly:
- `http://localhost:5173/dashboard`
- `http://localhost:5173/learning`
- `http://localhost:5173/assessments`
- `http://localhost:5173/intelligence`
- `http://localhost:5173/roadmap`
- `http://localhost:5173/progress`
- `http://localhost:5173/achievements`
- `http://localhost:5173/profile`
- `http://localhost:5173/settings`

Normal `npm run dev` (without `VITE_DEV_PREVIEW="true"`) keeps `ProtectedRoute` redirecting to `/login`.

## How to Remove Cleanly (Before Backend Auth Integration)

1. Delete `frontend/src/features/dev-preview/` and `frontend/tests/DevPreview.test.tsx`.
2. In `frontend/src/app/App.tsx`, remove the `lazy` import for `DevPreviewShell` and render `<ProtectedRoute><DashboardShell /></ProtectedRoute>` unconditionally on `PROTECTED_APP_PATHS`.
3. Re-run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`.
