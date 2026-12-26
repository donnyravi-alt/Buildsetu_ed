import { Link } from "react-router-dom";
import type {
  JourneyStageId,
  RoadmapStageSummary,
} from "../../../types/roadmap";

export interface JourneyStageCardsProps {
  stages: readonly RoadmapStageSummary[];
  selectedStage: "all" | JourneyStageId;
  onSelectStage: (stage: "all" | JourneyStageId) => void;
}

/**
 * Displays Discover → Develop → Demonstrate → Rise stages with objectives,
 * relevant modules, honest completion state, and stage selection controls.
 */
export function JourneyStageCards({
  stages,
  selectedStage,
  onSelectStage,
}: JourneyStageCardsProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="group"
          aria-label="Filter roadmap by journey stage"
          className="flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            aria-pressed={selectedStage === "all"}
            onClick={() => onSelectStage("all")}
            className={`inline-flex h-8 items-center rounded-md border px-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
              selectedStage === "all"
                ? "border-action-bg bg-action-bg text-action-fg"
                : "border-line bg-panel text-ink-body hover:border-line-strong"
            }`}
          >
            All stages
          </button>
          {stages.map((stage) => {
            const active = selectedStage === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectStage(stage.id)}
                className={`inline-flex h-8 items-center rounded-md border px-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                  active
                    ? "border-action-bg bg-action-bg text-action-fg"
                    : "border-line bg-panel text-ink-body hover:border-line-strong"
                }`}
              >
                0{stage.order} · {stage.title}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {stages.map((stage) => {
          const isSelected = selectedStage === stage.id;
          return (
            <article
              key={stage.id}
              className={`flex flex-col justify-between rounded-lg border p-5 transition-colors ${
                isSelected || stage.isCurrent
                  ? "border-line-strong bg-subtle"
                  : "border-line bg-panel"
              }`}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-accent">
                    Stage 0{stage.order}
                  </p>
                  <span className="inline-flex items-center rounded border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                    {stage.isCurrent
                      ? "Current stage (demo)"
                      : stage.completionLabel ?? "Not started"}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-ink-primary">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-body">
                    {stage.description}
                  </p>
                </div>

                <ul className="list-disc space-y-1 pl-4 text-xs text-ink-muted">
                  {stage.objectives.map((obj, idx) => (
                    <li key={idx}>{obj}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 space-y-2 border-t border-line pt-3">
                <div className="flex flex-wrap gap-2">
                  {stage.relevantModules.map((mod) => (
                    <Link
                      key={mod.to}
                      to={mod.to}
                      className="text-xs font-medium text-ink-primary underline decoration-line underline-offset-4 hover:decoration-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      {mod.label}
                    </Link>
                  ))}
                </div>
                <p className="font-mono text-[11px] text-ink-muted">
                  {stage.milestoneIds.length}{" "}
                  {stage.milestoneIds.length === 1 ? "milestone" : "milestones"}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
