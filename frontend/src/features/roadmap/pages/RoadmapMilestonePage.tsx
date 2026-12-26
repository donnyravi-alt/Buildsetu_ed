import { ArrowLeft, Compass } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { EmptyState, PageHeader } from "../../../components/ui/workspace";
import { getRoadmapMilestoneById } from "../../../services/roadmapService";
import { MilestoneDetailPanel } from "../components/MilestoneDetailPanel";

/**
 * Dedicated milestone detail route at /roadmap/:milestoneId.
 * Provides calm recovery when an unknown milestone ID is requested.
 */
export function RoadmapMilestonePage() {
  const { milestoneId } = useParams<{ milestoneId: string }>();
  const milestone = getRoadmapMilestoneById(milestoneId);

  if (!milestone) {
    return (
      <div className="space-y-4">
        <h1 className="font-display text-2xl font-bold tracking-tight text-ink-primary">
          Roadmap milestone not found
        </h1>
        <EmptyState
          icon={Compass}
          title="Unavailable roadmap milestone"
          description="The requested roadmap milestone identifier does not exist."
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
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`Roadmap · Stage: ${milestone.stageId}`}
        title={milestone.title}
        description={milestone.description}
        actions={
          <Link
            to="/roadmap"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-panel px-3 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Back to Roadmap</span>
          </Link>
        }
      />

      <MilestoneDetailPanel
        milestone={milestone}
        showDedicatedPageLink={false}
      />
    </div>
  );
}
