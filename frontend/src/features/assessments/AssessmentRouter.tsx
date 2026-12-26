import { Route, Routes } from "react-router-dom";
import { AssessmentNotFound } from "./components/AssessmentNotFound";
import { AssessmentDetailsPage } from "./pages/AssessmentDetailsPage";
import { AssessmentOverviewPage } from "./pages/AssessmentOverviewPage";
import { AssessmentResultsPage } from "./pages/AssessmentResultsPage";
import { AssessmentWorkspacePage } from "./pages/AssessmentWorkspacePage";

/**
 * Relative nested router mounted inside DashboardShell for /assessments/*.
 * Reuses the single AppShell, Sidebar, Topbar, and ProtectedRoute / DevPreviewShell boundary.
 */
export function AssessmentRouter() {
  return (
    <Routes>
      <Route index element={<AssessmentOverviewPage />} />
      <Route path=":assessmentId" element={<AssessmentDetailsPage />} />
      <Route
        path=":assessmentId/workspace"
        element={<AssessmentWorkspacePage />}
      />
      <Route path=":assessmentId/results" element={<AssessmentResultsPage />} />
      <Route
        path="*"
        element={
          <AssessmentNotFound
            title="Assessment page not found"
            description="The requested assessment route does not exist."
          />
        }
      />
    </Routes>
  );
}
