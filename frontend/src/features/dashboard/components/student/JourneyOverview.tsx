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
      <ol className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 xl:grid-cols-4">
        {stages.map((stage) => {
          const isComplete = stage.status === "completed";
          const isInProgress = stage.status === "in_progress";
          return (
            <li key={stage.id} className="flex">
              <Link
                to={stage.to}
                className="group flex w-full flex-col justify-between bg-white/80 p-5 transition-colors hover:bg-sand/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brass"
              >
                <div>
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-brass">
                      {stage.order} · {stage.label}
                    </span>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.08em] ${
                        isComplete
                          ? "text-forest"
                          : isInProgress
                            ? "text-brass"
                            : "text-muted"
                      }`}
                    >
                      {STAGE_STATUS_LABELS[stage.status]}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-graphite/90">
                    {stage.purpose}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 border-t border-border pt-3 text-xs font-medium text-forest transition-colors group-hover:text-brass">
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
