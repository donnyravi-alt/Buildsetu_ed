import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { PracticeReference } from "../../../types/learning";

export interface PracticeEntryPointProps {
  references: readonly PracticeReference[];
  heading?: string;
}

const KIND_LABELS: Record<PracticeReference["kind"], string> = {
  topic_practice: "Practice",
  related_review: "Review",
  related_assessment: "Assessment",
};

/**
 * Clean handoff links from Learning into future Assessment (M6) or Skill Intelligence (M7) areas.
 * Contains zero coding judges, editors, or execution engines.
 */
export function PracticeEntryPoint({
  references,
  heading = "Practice & next steps",
}: PracticeEntryPointProps) {
  if (references.length === 0) return null;

  return (
    <section aria-label={heading} className="space-y-3">
      <h2 className="font-display text-base font-semibold text-ink-primary">
        {heading}
      </h2>
      <div
        className={`grid gap-px overflow-hidden rounded-lg border border-line bg-line ${
          references.length > 1 ? "sm:grid-cols-2" : "grid-cols-1"
        }`}
      >
        {references.map((ref) => (
          <Link
            key={ref.id}
            to={ref.to}
            className="group flex flex-col justify-between bg-subtle p-5 transition-colors hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus-ring"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-accent">
                {KIND_LABELS[ref.kind]}
              </p>
              <p className="mt-1.5 font-display text-[15px] font-semibold text-ink-primary">
                {ref.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-body">
                {ref.description}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
              <span className="font-mono text-[11px] text-ink-muted">
                {ref.boundaryNote}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-primary transition-colors group-hover:text-ink-accent">
                <span>Open</span>
                <ArrowRight size={13} aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
