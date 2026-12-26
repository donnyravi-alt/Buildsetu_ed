import { ChevronLeft, ChevronRight } from "lucide-react";
import type { AssessmentProblem } from "../../../types/assessment";

export interface ProblemNavigationProps {
  problems: readonly AssessmentProblem[];
  activeProblemId: string;
  onSelectProblem: (problemId: string) => void;
}

/**
 * Compact numbered problem navigator with Previous / Next controls.
 */
export function ProblemNavigation({
  problems,
  activeProblemId,
  onSelectProblem,
}: ProblemNavigationProps) {
  const activeIndex = Math.max(
    0,
    problems.findIndex((p) => p.id === activeProblemId)
  );
  const prev = activeIndex > 0 ? problems[activeIndex - 1] : null;
  const next = activeIndex < problems.length - 1 ? problems[activeIndex + 1] : null;

  return (
    <nav
      aria-label="Assessment problems navigation"
      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-white/85 px-3 py-2"
    >
      <div className="flex flex-wrap items-center gap-1.5">
        {problems.map((problem, idx) => {
          const isActive = problem.id === activeProblemId;
          return (
            <button
              key={problem.id}
              type="button"
              aria-current={isActive ? "step" : undefined}
              onClick={() => onSelectProblem(problem.id)}
              className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
                isActive
                  ? "border-forest bg-forest text-ivory"
                  : "border-border bg-ivory text-graphite hover:border-forest hover:text-forest"
              }`}
            >
              <span className="font-mono text-[10px]">{idx + 1}.</span>
              <span className="max-w-[180px] truncate">{problem.title}</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={!prev}
          onClick={() => prev && onSelectProblem(prev.id)}
          aria-label="Previous problem"
          className="inline-flex h-8 items-center gap-1 rounded-md border border-border bg-ivory px-2.5 text-xs font-medium text-forest transition-colors hover:border-forest disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          <ChevronLeft size={14} aria-hidden="true" />
          <span className="hidden sm:inline">Previous</span>
        </button>
        <button
          type="button"
          disabled={!next}
          onClick={() => next && onSelectProblem(next.id)}
          aria-label="Next problem"
          className="inline-flex h-8 items-center gap-1 rounded-md border border-border bg-ivory px-2.5 text-xs font-medium text-forest transition-colors hover:border-forest disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight size={14} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
