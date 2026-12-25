import { ArrowRight, Code2 } from "lucide-react";
import { Link } from "react-router-dom";
import type { DashboardAssessmentSummary } from "../../../../types/dashboard";

export interface AssessmentSnapshotProps {
  summary: DashboardAssessmentSummary | null;
}

/**
 * Restrained Assessment Snapshot paired alongside NextStepSection.
 * Displays honest neutral states until real deterministic assessment attempts exist.
 */
export function AssessmentSnapshot({ summary }: AssessmentSnapshotProps) {
  const hasRealSummary =
    summary !== null &&
    (summary.latestScore !== null ||
      summary.bestScore !== null ||
      summary.attemptsCount !== null);

  return (
    <aside
      aria-labelledby="asc-assessment-snapshot-heading"
      className="flex flex-col justify-between bg-sand/30 p-6 lg:col-span-4"
    >
      <div>
        <div className="flex items-center gap-2 text-muted">
          <Code2 size={15} strokeWidth={1.8} aria-hidden="true" />
          <p className="font-mono text-[10px] uppercase tracking-[0.14em]">
            Assessment Snapshot
          </p>
        </div>
        <h2
          id="asc-assessment-snapshot-heading"
          className="mt-2.5 font-display text-lg font-semibold tracking-[-0.015em] text-forest"
        >
          {hasRealSummary
            ? "Verified assessment summary"
            : "Awaiting first assessment"}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          {hasRealSummary
            ? "Scores reflect deterministic evaluation snapshots from completed assessments."
            : "Diagnostics and practical checks evaluate your understanding and pinpoint topics to strengthen. No assessment data is recorded yet."}
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border">
          <div className="bg-ivory p-3">
            <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
              Latest Score
            </dt>
            <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-forest">
              {hasRealSummary && summary.latestScore !== null
                ? `${summary.latestScore}%`
                : "—"}
            </dd>
          </div>
          <div className="bg-ivory p-3">
            <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
              Best Score
            </dt>
            <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-forest">
              {hasRealSummary && summary.bestScore !== null
                ? `${summary.bestScore}%`
                : "—"}
            </dd>
          </div>
          <div className="col-span-2 bg-ivory px-3 py-2.5">
            <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
              Status
            </dt>
            <dd className="mt-0.5 text-xs font-medium text-graphite">
              {hasRealSummary && summary.attemptsCount !== null
                ? `${summary.attemptsCount} completed${summary.lastAttemptLabel ? ` · ${summary.lastAttemptLabel}` : ""}`
                : "No assessment attempts yet"}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-5 border-t border-border pt-3.5">
        <Link
          to="/assessments"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-forest transition-colors hover:text-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          <span>Open Assessments</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
