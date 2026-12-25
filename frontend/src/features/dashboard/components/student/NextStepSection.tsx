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
 * Displays an honest onboarding empty state until backend recommendations or
 * active learning state exist—never fabricates AI suggestions or progress.
 */
export function NextStepSection({ nextStep }: NextStepSectionProps) {
  if (nextStep) {
    return (
      <section
        aria-labelledby="asc-next-step-heading"
        className="flex flex-col justify-between bg-white/85 p-6 lg:col-span-8"
      >
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-brass">
            {KIND_LABELS[nextStep.kind]}
          </p>
          <h2
            id="asc-next-step-heading"
            className="mt-2 font-display text-xl font-semibold tracking-[-0.015em] text-forest"
          >
            {nextStep.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-graphite/85">
            {nextStep.description}
          </p>
        </div>

        <div className="mt-6 border-t border-border pt-4">
          <Link
            to={nextStep.to}
            className="inline-flex h-9 items-center gap-2 rounded-md bg-forest px-4 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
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
      className="flex flex-col justify-between bg-white/85 p-6 lg:col-span-8"
    >
      <div>
        <div className="flex items-center gap-2 text-brass">
          <Compass size={15} strokeWidth={1.8} aria-hidden="true" />
          <p className="font-mono text-[10px] uppercase tracking-[0.14em]">
            Continue Learning · Next Step
          </p>
        </div>
        <h2
          id="asc-next-step-heading"
          className="mt-2.5 font-display text-xl font-semibold tracking-[-0.018em] text-forest"
        >
          Your personalized next step will appear here
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-graphite/85">
          Once learning sessions and diagnostics are active, this space will
          direct you to continue a module, resume topic practice, review a
          diagnosed skill gap, or start your next assessment. No recommendations
          are active yet.
        </p>

        <ol className="mt-5 grid gap-3 border-t border-border pt-4 text-xs text-muted sm:grid-cols-3">
          <li>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-forest">
              Step 1 · Baseline
            </span>
            <p className="mt-0.5 leading-relaxed">
              Take an initial assessment across Python, DSA, DBMS, or SQL.
            </p>
          </li>
          <li>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-forest">
              Step 2 · Focus
            </span>
            <p className="mt-0.5 leading-relaxed">
              Work through targeted lessons mapped to diagnosed weak topics.
            </p>
          </li>
          <li>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-forest">
              Step 3 · Verify
            </span>
            <p className="mt-0.5 leading-relaxed">
              Confirm improvement with deterministic coding and SQL checks.
            </p>
          </li>
        </ol>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-4">
        <Link
          to="/assessments"
          className="inline-flex h-9 items-center gap-2 rounded-md bg-forest px-4 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          <span>Go to Assessments</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
        <Link
          to="/learning"
          className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-ivory px-4 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-sand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          <span>Browse Learning</span>
        </Link>
      </div>
    </section>
  );
}
