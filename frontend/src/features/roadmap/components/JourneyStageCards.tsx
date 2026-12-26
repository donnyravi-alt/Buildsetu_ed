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
            className={`inline-flex h-8 items-center rounded-md border px-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
              selectedStage === "all"
                ? "border-forest bg-forest text-ivory"
                : "border-border bg-white/85 text-graphite hover:border-forest"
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
                className={`inline-flex h-8 items-center rounded-md border px-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
                  active
                    ? "border-forest bg-forest text-ivory"
                    : "border-border bg-white/85 text-graphite hover:border-forest"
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
                  ? "border-forest/45 bg-sand/25"
                  : "border-border bg-white/85"
              }`}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brass">
                    Stage 0{stage.order}
                  </p>
                  <span className="inline-flex items-center rounded border border-border bg-ivory px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                    {stage.isCurrent
                      ? "Current stage (demo)"
                      : stage.completionLabel ?? "Not started"}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-forest">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-graphite/85">
                    {stage.description}
                  </p>
                </div>

                <ul className="list-disc space-y-1 pl-4 text-xs text-muted">
                  {stage.objectives.map((obj, idx) => (
                    <li key={idx}>{obj}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 space-y-2 border-t border-border/75 pt-3">
                <div className="flex flex-wrap gap-2">
                  {stage.relevantModules.map((mod) => (
                    <Link
                      key={mod.to}
                      to={mod.to}
                      className="text-xs font-medium text-forest underline decoration-border underline-offset-4 hover:decoration-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                    >
                      {mod.label}
                    </Link>
                  ))}
                </div>
                <p className="font-mono text-[10px] text-muted">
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
