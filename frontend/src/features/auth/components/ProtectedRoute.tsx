import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { sanitizeRedirectPath } from "../../../services/authService";
import { useAuth } from "../context/useAuth";

interface ProtectedRouteProps {
  children: ReactNode;
}

/**
 * Usability route guard matching mandatory session requirements.
 * Note: Backend endpoints enforce authoritative session authorization.
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { status } = useAuth();
  const location = useLocation();

  if (status === "checking") {
    return (
      <main
        className="flex min-h-screen items-center justify-center bg-canvas px-6 text-ink-body"
        aria-busy="true"
      >
        <p className="text-sm text-ink-muted">Verifying session…</p>
      </main>
    );
  }

  if (status !== "authenticated") {
    const requestedPath = sanitizeRedirectPath(
      `${location.pathname}${location.search}`,
      "/dashboard"
    );
    const nextParam = encodeURIComponent(requestedPath);
    return <Navigate to={`/login?next=${nextParam}`} replace />;
  }

  return <>{children}</>;
}
