import { useLocation } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { getWorkspaceRouteMeta } from "./navigation";
import { ModuleFoundationPage } from "./pages/ModuleFoundationPage";
import { StudentDashboardPage } from "./pages/StudentDashboardPage";

/**
 * Shared protected workspace entry mounted across all Milestone 3–8 routes.
 * Renders the StudentDashboardPage on /dashboard (and fallback standalone tests),
 * and the reusable ModuleFoundationPage on sibling protected routes.
 */
export function DashboardShell() {
  const { pathname } = useLocation();
  const routeMeta = getWorkspaceRouteMeta(pathname);
  const isDashboard = routeMeta.path === "/dashboard";

  return (
    <AppShell currentRoute={routeMeta}>
      {isDashboard ? (
        <StudentDashboardPage route={routeMeta} />
      ) : (
        <ModuleFoundationPage route={routeMeta} />
      )}
    </AppShell>
  );
}
