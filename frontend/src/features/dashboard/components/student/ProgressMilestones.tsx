import { ArrowRight, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { EmptyState } from "../../../../components/ui/workspace";
import type { ProgressMilestoneItem } from "../../../../types/dashboard";

export interface ProgressMilestonesProps {
  milestones: readonly ProgressMilestoneItem[];
}

const MILESTONE_STATUS_LABELS: Record<ProgressMilestoneItem["status"], string> = {
  locked: "Upcoming",
  in_progress: "In progress",
  verified: "Verified",
};

/**
 * Progress and Milestones panel.
 * Avoids fabricated streaks, badges, certificates, or completion percentages.
 */
export function ProgressMilestones({ milestones }: ProgressMilestonesProps) {
  return (
    <section
      aria-labelledby="asc-milestones-heading"
      className="flex flex-col justify-between bg-subtle p-6 lg:col-span-5"
    >
      <div>
        <div className="mb-4 border-b border-line pb-3">
          <h2
            id="asc-milestones-heading"
            className="font-display text-base font-semibold tracking-[-0.012em] text-ink-primary"
          >
            Progress and milestones
          </h2>
        </div>

        {milestones.length > 0 ? (
          <ul className="divide-y divide-line">
            {milestones.map((milestone) => (
              <li
                key={milestone.id}
                className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink-primary">
                    {milestone.title}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {milestone.detail}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                  {MILESTONE_STATUS_LABELS[milestone.status]}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            variant="embedded"
            icon={Award}
            title="No milestones earned yet"
            description="Verified progress milestones are issued strictly from completed backend evaluations. No streaks, certificates, or badges are shown until earned."
          />
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-line pt-3.5">
        <Link
          to="/progress"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-primary transition-colors hover:text-ink-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <span>View Progress</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
        <Link
          to="/achievements"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-primary transition-colors hover:text-ink-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <span>Achievements</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
