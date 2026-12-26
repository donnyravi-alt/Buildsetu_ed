import { ArrowRight, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import type { DashboardNextStep } from "../../../../types/dashboard";

export interface NextStepSectionProps {
  nextStep: DashboardNextStep | null;
}

const KIND_LABELS: Record<DashboardNextStep["kind"], string> = {
  continue_module: "Continue Learning",
  resume_practice: "Resume Practice",
  review_gap: "Review Skill Gap",
  start_assessment: "Start Assessment",
};

/**
 * Prominent Recommended Next Step / Continue Learning panel.
 * Carries the primary visual weight of the dashboard without fabricating AI recommendations.
 */
export function NextStepSection({ nextStep }: NextStepSectionProps) {
  if (nextStep) {
    return (
      <section
        aria-labelledby="asc-next-step-heading"
        className="flex flex-col justify-between bg-panel p-6 lg:col-span-8 lg:p-7"
      >
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-accent">
            {KIND_LABELS[nextStep.kind]}
          </p>
          <h2
            id="asc-next-step-heading"
            className="mt-2 font-display text-xl font-semibold tracking-[-0.018em] text-ink-primary"
          >
            {nextStep.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-body">
            {nextStep.description}
          </p>
        </div>

        <div className="mt-6 border-t border-line pt-4">
          <Link
            to={nextStep.to}
            className="inline-flex h-9 items-center gap-2 rounded-md bg-action-bg px-4 text-xs font-medium text-action-fg transition-colors hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <span>{nextStep.actionLabel}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="asc-next-step-heading"
      className="flex flex-col justify-between bg-panel p-6 lg:col-span-8 lg:p-7"
    >
      <div>
        <div className="flex items-center gap-2 text-ink-accent">
          <Compass size={15} strokeWidth={1.8} aria-hidden="true" />
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em]">
            Continue Learning · Next Step
          </p>
        </div>
        <h2
          id="asc-next-step-heading"
          className="mt-2.5 font-display text-xl font-semibold tracking-[-0.018em] text-ink-primary"
        >
          Your personalized next step will appear here
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-body">
          Once learning sessions and diagnostics are active, this space will
          direct you to continue a module, resume topic practice, review a
          diagnosed skill gap, or start your next assessment. No recommendations
          are active yet.
        </p>

        <ol className="mt-5 grid gap-4 border-t border-line pt-4 text-xs text-ink-muted sm:grid-cols-3">
          <li>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink-primary">
              01 · Baseline
            </span>
            <p className="mt-1 leading-relaxed text-ink-secondary">
              Take an initial assessment across Python, DSA, DBMS, or SQL.
            </p>
          </li>
          <li>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink-primary">
              02 · Focus
            </span>
            <p className="mt-1 leading-relaxed text-ink-secondary">
              Work through targeted lessons mapped to diagnosed weak topics.
            </p>
          </li>
          <li>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink-primary">
              03 · Verify
            </span>
            <p className="mt-1 leading-relaxed text-ink-secondary">
              Confirm improvement with deterministic coding and SQL checks.
            </p>
          </li>
        </ol>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-4">
        <Link
          to="/assessments"
          className="inline-flex h-9 items-center gap-2 rounded-md bg-action-bg px-4 text-xs font-medium text-action-fg transition-colors hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <span>Go to Assessments</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
        <Link
          to="/learning"
          className="inline-flex h-9 items-center gap-2 rounded-md border border-line bg-action-secondary px-4 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-action-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <span>Browse Learning</span>
        </Link>
      </div>
    </section>
  );
}
