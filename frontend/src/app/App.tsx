import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense, lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "../features/auth/components/ProtectedRoute";
import { AuthProvider } from "../features/auth/context/AuthContext";
import { ForgotPasswordPage } from "../features/auth/pages/ForgotPasswordPage";
import { LoginPage } from "../features/auth/pages/LoginPage";
import { RegisterPage } from "../features/auth/pages/RegisterPage";
import { ResetPasswordPage } from "../features/auth/pages/ResetPasswordPage";
import { VerifyEmailPage } from "../features/auth/pages/VerifyEmailPage";
import { DashboardShell } from "../features/dashboard/DashboardShell";
import { PROTECTED_APP_PATHS } from "../features/dashboard/navigation";
import { EarlyAccessPlaceholder } from "../features/landing/EarlyAccessPlaceholder";
import { LandingPage } from "../features/landing/LandingPage";
import type { AuthService } from "../types/auth";

const queryClient = new QueryClient();

/**
 * TEMPORARY DEVELOPMENT-ONLY PREVIEW (remove folder + branch before backend auth integration).
 * Statically gated by import.meta.env.DEV so production builds completely exclude DevPreviewShell.
 */
const DevPreviewShell =
  import.meta.env.DEV && import.meta.env.VITE_DEV_PREVIEW === "true"
    ? lazy(() => import("../features/dev-preview/DevPreviewShell"))
    : null;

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
        {/* Public routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/early-access" element={<EarlyAccessPlaceholder />} />

        {/* Authentication routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />

        {/* Protected application routes (Milestones 3-8 will mount scoped screens here) */}
        {PROTECTED_APP_PATHS.map((protectedPath) => (
          <Route
            key={protectedPath}
            path={protectedPath}
            element={
              DevPreviewShell ? (
                <Suspense
                  fallback={
                    <main
                      className="flex min-h-screen items-center justify-center bg-ivory text-sm text-muted"
                      aria-busy="true"
                    >
                      Loading preview…
                    </main>
                  }
                >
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
      </Routes>
    </AuthProvider>
  );
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
