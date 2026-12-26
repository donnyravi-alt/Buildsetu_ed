import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SectionHeader } from "../../../../components/ui/workspace";
import type {
  JourneyStageSnapshot,
  JourneyStageStatus,
} from "../../../../types/dashboard";

export interface JourneyOverviewProps {
  stages: readonly JourneyStageSnapshot[];
}

const STAGE_STATUS_LABELS: Record<JourneyStageStatus, string> = {
  not_started: "Not started",
  in_progress: "In progress",
  completed: "Completed",
};

/**
 * Four-stage ASCENDARY learning journey overview (Discover → Develop → Demonstrate → Rise).
 * Never implies stage completion unless backed by real state.
 */
export function JourneyOverview({ stages }: JourneyOverviewProps) {
  return (
    <section aria-label="Learning journey overview" className="space-y-3.5">
      <SectionHeader
        title="Your learning journey"
        description="Four connected stages from diagnosing gaps to demonstrating practical readiness."
      />
      <ol className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
        {stages.map((stage) => {
          const isComplete = stage.status === "completed";
          const isInProgress = stage.status === "in_progress";
          return (
            <li key={stage.id} className="flex">
              <Link
                to={stage.to}
                className="group flex w-full flex-col justify-between bg-panel p-5 transition-colors hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus-ring"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.11em] text-ink-accent">
                      {stage.order} · {stage.label}
                    </span>
                    <span
                      className={`font-mono text-[11px] uppercase tracking-[0.06em] ${
                        isComplete
                          ? "text-status-success-fg"
                          : isInProgress
                            ? "text-status-warning-fg"
                            : "text-ink-muted"
                      }`}
                    >
                      {STAGE_STATUS_LABELS[stage.status]}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-body">
                    {stage.purpose}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 border-t border-line pt-3 text-xs font-medium text-ink-primary transition-colors group-hover:text-ink-accent">
                  <span>{stage.ctaLabel}</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
