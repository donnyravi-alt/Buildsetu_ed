import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Compass } from "lucide-react";
import { Suspense, lazy } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { EmptyState } from "../components/ui/workspace";
import { ProtectedRoute } from "../features/auth/components/ProtectedRoute";
import { AuthProvider } from "../features/auth/context/AuthContext";
import { ForgotPasswordPage } from "../features/auth/pages/ForgotPasswordPage";
import { LoginPage } from "../features/auth/pages/LoginPage";
import { RegisterPage } from "../features/auth/pages/RegisterPage";
import { ResetPasswordPage } from "../features/auth/pages/ResetPasswordPage";
import { VerifyEmailPage } from "../features/auth/pages/VerifyEmailPage";
import { DashboardShell } from "../features/dashboard/DashboardShell";
import { PROTECTED_APP_PATHS } from "../features/dashboard/navigation";
import type { AuthService } from "../types/auth";
import { ThemeProvider } from "./theme/ThemeProvider";

const queryClient = new QueryClient();

const LandingPage = lazy(() =>
  import("../features/landing/LandingPage").then((m) => ({
    default: m.LandingPage,
  }))
);
const EarlyAccessPlaceholder = lazy(() =>
  import("../features/landing/EarlyAccessPlaceholder").then((m) => ({
    default: m.EarlyAccessPlaceholder,
  }))
);

/**
 * TEMPORARY DEVELOPMENT-ONLY PREVIEW (remove folder + branch before backend auth integration).
 * Statically gated by import.meta.env.DEV so production builds completely exclude DevPreviewShell.
 */
const DevPreviewShell =
  import.meta.env.DEV && import.meta.env.VITE_DEV_PREVIEW === "true"
    ? lazy(() => import("../features/dev-preview/DevPreviewShell"))
    : null;

function RouteFallback() {
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-canvas text-sm text-ink-muted"
      aria-busy="true"
    >
      Loading ASCENDARY…
    </main>
  );
}

function RouteNotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas p-6 text-ink-body">
      <div className="w-full max-w-lg space-y-4">
        <header className="space-y-1">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-accent">
            ASCENDARY · 404
          </p>
          <h1 className="font-display text-2xl font-bold text-ink-primary">
            Page not found
          </h1>
        </header>
        <EmptyState
          icon={Compass}
          title="Route unavailable"
          description="The requested ASCENDARY URL does not match any public or workspace route."
          action={
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to="/"
                className="inline-flex h-9 items-center rounded-md bg-action-bg px-4 text-xs font-medium text-action-fg transition-colors hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                Return to Home
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex h-9 items-center rounded-md border border-line bg-panel px-4 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                Open Dashboard
              </Link>
            </div>
          }
        />
      </div>
    </main>
  );
}

interface AppRoutesProps {
  authService?: AuthService;
}

/**
 * Separates Router-less route tree so unit tests can wrap AppRoutes inside MemoryRouter
 * with custom mock/contract AuthService instances.
 */
export function AppRoutes({ authService }: AppRoutesProps) {
  return (
    <AuthProvider service={authService}>
      <Routes>
        {/* Public routes (lazy-split cleanly from workspace bundles) */}
        <Route
          path="/"
          element={
            <Suspense fallback={<RouteFallback />}>
              <LandingPage />
            </Suspense>
          }
        />
        <Route
          path="/early-access"
          element={
            <Suspense fallback={<RouteFallback />}>
              <EarlyAccessPlaceholder />
            </Suspense>
          }
        />

        {/* Authentication routes (deep-forest signature atmosphere preserved across modes) */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />

        {/* Protected application routes (Milestones 3-8) */}
        {PROTECTED_APP_PATHS.map((protectedPath) => (
          <Route
            key={protectedPath}
            path={
              protectedPath === "/learning"
                ? "/learning/*"
                : protectedPath === "/assessments"
                  ? "/assessments/*"
                  : protectedPath === "/intelligence"
                    ? "/intelligence/*"
                    : protectedPath === "/roadmap"
                      ? "/roadmap/*"
                      : protectedPath
            }
            element={
              DevPreviewShell ? (
                <Suspense fallback={<RouteFallback />}>
                  <DevPreviewShell />
                </Suspense>
              ) : (
                <ProtectedRoute>
                  <DashboardShell />
                </ProtectedRoute>
              )
            }
          />
        ))}

        {/* Global calm 404 fallback */}
        <Route path="*" element={<RouteNotFound />} />
      </Routes>
    </AuthProvider>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
