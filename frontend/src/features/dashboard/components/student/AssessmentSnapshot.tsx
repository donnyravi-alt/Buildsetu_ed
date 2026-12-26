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
      className="flex flex-col justify-between bg-subtle p-6 lg:col-span-4 lg:p-7"
    >
      <div>
        <div className="flex items-center gap-2 text-ink-muted">
          <Code2 size={15} strokeWidth={1.8} aria-hidden="true" />
          <p className="font-mono text-[11px] uppercase tracking-[0.12em]">
            Assessment Snapshot
          </p>
        </div>
        <h2
          id="asc-assessment-snapshot-heading"
          className="mt-2.5 font-display text-lg font-semibold tracking-[-0.015em] text-ink-primary"
        >
          {hasRealSummary
            ? "Verified assessment summary"
            : "Awaiting first assessment"}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
          {hasRealSummary
            ? "Scores reflect deterministic evaluation snapshots from completed assessments."
            : "Diagnostics and practical checks evaluate your understanding and pinpoint topics to strengthen. No assessment data is recorded yet."}
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line">
          <div className="bg-panel p-3.5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Latest
            </dt>
            <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-ink-primary">
              {hasRealSummary && summary.latestScore !== null
                ? `${summary.latestScore}%`
                : "—"}
            </dd>
          </div>
          <div className="bg-panel p-3.5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Best
            </dt>
            <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-ink-primary">
              {hasRealSummary && summary.bestScore !== null
                ? `${summary.bestScore}%`
                : "—"}
            </dd>
          </div>
          <div className="col-span-2 bg-panel px-3.5 py-2.5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Status
            </dt>
            <dd className="mt-0.5 text-xs font-medium text-ink-body">
              {hasRealSummary && summary.attemptsCount !== null
                ? `${summary.attemptsCount} completed${summary.lastAttemptLabel ? ` · ${summary.lastAttemptLabel}` : ""}`
                : "No assessment attempts yet"}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-5 border-t border-line pt-3.5">
        <Link
          to="/assessments"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-primary transition-colors hover:text-ink-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <span>Open Assessments</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
