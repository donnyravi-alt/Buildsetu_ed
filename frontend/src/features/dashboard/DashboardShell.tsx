import { Suspense, lazy } from "react";
import { useLocation } from "react-router-dom";
import { LoadingState } from "../../components/ui/workspace";
import { AppShell } from "./components/AppShell";
import { getWorkspaceRouteMeta } from "./navigation";
import { ModuleFoundationPage } from "./pages/ModuleFoundationPage";
import { StudentDashboardPage } from "./pages/StudentDashboardPage";

const LearningRouter = lazy(() =>
  import("../learning/LearningRouter").then((m) => ({
    default: m.LearningRouter,
  }))
);
const AssessmentRouter = lazy(() =>
  import("../assessments/AssessmentRouter").then((m) => ({
    default: m.AssessmentRouter,
  }))
);
const IntelligenceRouter = lazy(() =>
  import("../intelligence/IntelligenceRouter").then((m) => ({
    default: m.IntelligenceRouter,
  }))
);
const RoadmapRouter = lazy(() =>
  import("../roadmap/RoadmapRouter").then((m) => ({
    default: m.RoadmapRouter,
  }))
);
const ProgressPage = lazy(() =>
  import("../progress/pages/ProgressPage").then((m) => ({
    default: m.ProgressPage,
  }))
);
const AchievementsPage = lazy(() =>
  import("../achievements/pages/AchievementsPage").then((m) => ({
    default: m.AchievementsPage,
  }))
);
const ProfilePage = lazy(() =>
  import("../profile/pages/ProfilePage").then((m) => ({
    default: m.ProfilePage,
  }))
);
const SettingsPage = lazy(() =>
  import("../settings/pages/SettingsPage").then((m) => ({
    default: m.SettingsPage,
  }))
);

/**
 * Shared protected workspace entry mounted across all Milestone 3–8 routes.
 * Route-splits heavy Milestones 5–8 modules cleanly inside the single AppShell.
 */
export function DashboardShell() {
  const { pathname } = useLocation();
  const routeMeta = getWorkspaceRouteMeta(pathname);
  const isAssessments = routeMeta.path === "/assessments";
  const isAssessmentWorkspace =
    isAssessments && pathname.endsWith("/workspace");

  const renderContent = () => {
    switch (routeMeta.path) {
      case "/dashboard":
        return <StudentDashboardPage route={routeMeta} />;
      case "/learning":
        return <LearningRouter />;
      case "/assessments":
        return <AssessmentRouter />;
      case "/intelligence":
        return <IntelligenceRouter />;
      case "/roadmap":
        return <RoadmapRouter />;
      case "/progress":
        return <ProgressPage />;
      case "/achievements":
        return <AchievementsPage />;
      case "/profile":
        return <ProfilePage />;
      case "/settings":
        return <SettingsPage />;
      default:
        return <ModuleFoundationPage route={routeMeta} />;
    }
  };

  return (
    <AppShell
      currentRoute={routeMeta}
      containerWidth={isAssessmentWorkspace ? "wide" : "default"}
    >
      <Suspense fallback={<LoadingState label="Loading workspace module…" rows={4} />}>
        {renderContent()}
      </Suspense>
    </AppShell>
  );
}
