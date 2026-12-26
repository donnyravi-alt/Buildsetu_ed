import { Route, Routes } from "react-router-dom";
import { IntelligenceNotFound } from "./components/IntelligenceNotFound";
import { IntelligenceOverviewPage } from "./pages/IntelligenceOverviewPage";
import { ReadinessPage } from "./pages/ReadinessPage";
import { RecommendationsPage } from "./pages/RecommendationsPage";
import { SkillDetailPage } from "./pages/SkillDetailPage";
import { SkillGapsPage } from "./pages/SkillGapsPage";
import { SkillsDirectoryPage } from "./pages/SkillsDirectoryPage";

/**
 * Relative nested router mounted inside DashboardShell for /intelligence/*.
 * Preserves existing AppShell, Sidebar, Topbar, ProtectedRoute, and DevPreviewShell.
 */
export function IntelligenceRouter() {
  return (
    <Routes>
      <Route index element={<IntelligenceOverviewPage />} />
      <Route path="skills" element={<SkillsDirectoryPage />} />
      <Route path="skills/:skillId" element={<SkillDetailPage />} />
      <Route path="gaps" element={<SkillGapsPage />} />
      <Route path="readiness" element={<ReadinessPage />} />
      <Route path="recommendations" element={<RecommendationsPage />} />
      <Route
        path="*"
        element={
          <IntelligenceNotFound
            title="Skill Intelligence page not found"
            description="The requested Skill Intelligence path does not exist."
          />
        }
      />
    </Routes>
  );
}
