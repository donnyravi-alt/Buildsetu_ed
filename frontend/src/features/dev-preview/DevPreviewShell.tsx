import { AuthContext } from "../auth/context/useAuth";
import { DashboardShell } from "../dashboard/DashboardShell";
import { DevPreviewBanner } from "./DevPreviewBanner";

/**
 * Isolated development-only preview wrapper for inspecting the 9 protected workspace routes
 * before backend authentication is available.
 *
 * Strictly provides AuthContext = null so:
 * - No fake user, email, token, or authenticated session exists.
 * - Topbar hides Sign Out and shows generic Profile.
 * - DashboardFoundationPage explicitly displays "No active session".
 * - Nothing is written to localStorage or sessionStorage.
 *
 * Only ever lazy-imported when import.meta.env.DEV === true && VITE_DEV_PREVIEW === "true".
 */
export function DevPreviewShell() {
  return (
    <AuthContext.Provider value={null}>
      <div className="min-h-screen bg-ivory">
        <DevPreviewBanner />
        <DashboardShell />
      </div>
    </AuthContext.Provider>
  );
}

export default DevPreviewShell;
