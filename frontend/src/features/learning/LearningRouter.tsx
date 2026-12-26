import { Route, Routes } from "react-router-dom";
import { LearningNotFound } from "./components/LearningNotFound";
import { LearningDomainPage } from "./pages/LearningDomainPage";
import { LearningLessonPage } from "./pages/LearningLessonPage";
import { LearningModulePage } from "./pages/LearningModulePage";
import { LearningOverviewPage } from "./pages/LearningOverviewPage";

/**
 * Relative nested router mounted inside DashboardShell for /learning/*.
 * Reuses the single AppShell, Sidebar, Topbar, and ProtectedRoute / DevPreviewShell boundary.
 */
export function LearningRouter() {
  return (
    <Routes>
      <Route index element={<LearningOverviewPage />} />
      <Route path=":domainId" element={<LearningDomainPage />} />
      <Route path=":domainId/:moduleId" element={<LearningModulePage />} />
      <Route
        path=":domainId/:moduleId/:lessonId"
        element={<LearningLessonPage />}
      />
      <Route
        path="*"
        element={
          <LearningNotFound
            title="Learning page not found"
            description="The requested learning path does not exist."
          />
        }
      />
    </Routes>
  );
}
