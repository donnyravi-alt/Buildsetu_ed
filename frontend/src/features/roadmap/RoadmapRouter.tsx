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
          <div className="space-y-4">
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink-primary">
              Roadmap page not found
            </h1>
            <EmptyState
              icon={Compass}
              title="Unavailable roadmap route"
              description="The requested roadmap route does not exist."
              action={
                <Link
                  to="/roadmap"
                  className="inline-flex h-9 items-center rounded-md bg-action-bg px-4 text-xs font-medium text-action-fg transition-colors hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  Return to Roadmap
                </Link>
              }
            />
          </div>
        }
      />
    </Routes>
  );
}
