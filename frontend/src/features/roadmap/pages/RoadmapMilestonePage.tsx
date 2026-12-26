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
      <EmptyState
        icon={Compass}
        title="Roadmap milestone not found"
        description="The requested roadmap milestone identifier does not exist."
        action={
          <Link
            to="/roadmap"
            className="inline-flex h-9 items-center rounded-md bg-forest px-4 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            Return to Roadmap
          </Link>
        }
      />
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
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-white/85 px-3 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-sand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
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
