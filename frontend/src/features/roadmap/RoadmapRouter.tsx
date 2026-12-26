import { Compass } from "lucide-react";
import { Link, Route, Routes } from "react-router-dom";
import { EmptyState } from "../../components/ui/workspace";
import { RoadmapMilestonePage } from "./pages/RoadmapMilestonePage";
import { RoadmapPage } from "./pages/RoadmapPage";

/**
 * Relative nested router mounted inside DashboardShell for /roadmap/*.
 */
export function RoadmapRouter() {
  return (
    <Routes>
      <Route index element={<RoadmapPage />} />
      <Route path=":milestoneId" element={<RoadmapMilestonePage />} />
      <Route
        path="*"
        element={
          <EmptyState
            icon={Compass}
            title="Roadmap page not found"
            description="The requested roadmap route does not exist."
            action={
              <Link
                to="/roadmap"
                className="inline-flex h-9 items-center rounded-md bg-forest px-4 text-xs font-medium text-ivory"
              >
                Return to Roadmap
              </Link>
            }
          />
        }
      />
    </Routes>
  );
}
