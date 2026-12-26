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
      <h2 className="font-display text-base font-semibold text-forest">
        {heading}
      </h2>
      <div
        className={`grid gap-px overflow-hidden rounded-lg border border-border bg-border ${
          references.length > 1 ? "sm:grid-cols-2" : "grid-cols-1"
        }`}
      >
        {references.map((ref) => (
          <Link
            key={ref.id}
            to={ref.to}
            className="group flex flex-col justify-between bg-sand/25 p-5 transition-colors hover:bg-sand/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brass"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brass">
                {KIND_LABELS[ref.kind]}
              </p>
              <p className="mt-1.5 font-display text-[15px] font-semibold text-forest">
                {ref.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-graphite/85">
                {ref.description}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
              <span className="font-mono text-[10px] text-muted">
                {ref.boundaryNote}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-forest transition-colors group-hover:text-brass">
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
