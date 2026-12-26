import { AlertCircle, Hourglass, ServerOff } from "lucide-react";
import { Link } from "react-router-dom";
import type { ReadinessSnapshot } from "../../../types/intelligence";

export interface ReadinessBreakdownProps {
  readiness: ReadinessSnapshot;
  isDemoActive?: boolean;
  onToggleDemo?: () => void;
}

/**
 * Evidence-oriented Readiness visual breakdown supporting all 4 states:
 * unavailable, pending, available, error.
 * Never fabricates placement probability, salary claims, or career guarantees.
 */
export function ReadinessBreakdown({
  readiness,
  isDemoActive = false,
  onToggleDemo,
}: ReadinessBreakdownProps) {
  if (readiness.status === "pending") {
    return (
      <section
        aria-label="Readiness calculation pending"
        className="rounded-lg border border-status-info-border bg-status-info-bg p-6"
      >
        <div className="flex items-start gap-3">
          <Hourglass size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-ink-primary" />
          <div className="space-y-1.5">
            <h2 className="font-display text-lg font-semibold text-ink-primary">
              Readiness calculation in progress
            </h2>
            <p className="text-sm leading-relaxed text-ink-body">
              {readiness.summary}
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (readiness.status === "error") {
    return (
      <section
        role="alert"
        aria-label="Readiness data error"
        className="rounded-lg border border-status-warning-border bg-status-warning-bg p-6"
      >
        <div className="flex items-start gap-3">
          <AlertCircle size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-ink-primary" />
          <div className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-ink-primary">
              Unable to retrieve readiness overview
            </h2>
            <p className="text-sm leading-relaxed text-ink-body">
              {readiness.summary}
            </p>
            {readiness.errorDetail && (
              <pre className="overflow-x-auto rounded border border-line bg-panel p-3 font-mono text-xs text-ink-body">
                {readiness.errorDetail}
              </pre>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (readiness.status === "unavailable") {
    return (
      <section
        aria-label="Readiness unavailable"
        className="space-y-5 rounded-lg border border-line bg-panel p-6"
      >
        <div className="flex items-start gap-3">
          <ServerOff size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-ink-muted" />
          <div className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-ink-primary">
              Readiness cannot be calculated yet
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-ink-body">
              {readiness.summary}
            </p>
          </div>
        </div>

        {/* Unassessed areas clarity */}
        {readiness.unassessedAreas.length > 0 && (
          <div className="space-y-2 border-t border-line pt-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Areas requiring verified assessment evidence
            </p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {readiness.unassessedAreas.map((area, idx) => (
                <li
                  key={idx}
                  className="rounded border border-line bg-canvas px-3 py-2 text-xs text-ink-body"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4">
          {readiness.recommendedNextActions.map((act) => (
            <Link
              key={act.to}
              to={act.to}
              className="inline-flex h-9 items-center rounded-md border border-line bg-canvas px-4 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              {act.label}
            </Link>
          ))}

          {onToggleDemo && (
            <button
              type="button"
              onClick={onToggleDemo}
              aria-pressed={isDemoActive}
              className="ml-auto inline-flex h-9 items-center rounded-md border border-status-warning-border bg-subtle px-3 text-xs font-medium text-ink-primary transition-colors hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              Preview illustrative example
            </button>
          )}
        </div>
      </section>
    );
  }

  // status === "available"
  const coveragePct = readiness.competencyCoverage
    ? Math.round(
        (readiness.competencyCoverage.assessedSkills /
          Math.max(1, readiness.competencyCoverage.totalMvpSkills)) *
          100
      )
    : 0;

  return (
    <div className="space-y-6">
      {readiness.isIllustrative && (
        <div
          role="note"
          className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-status-warning-border bg-status-warning-bg px-4 py-3 text-xs leading-relaxed text-ink-primary"
        >
          <div>
            <strong>Illustrative demonstration data:</strong> These sample figures
            demonstrate the readiness breakdown layout only. ASCENDARY never
            fabricates placement likelihood or salary promises.
          </div>
          {onToggleDemo && (
            <button
              type="button"
              onClick={onToggleDemo}
              aria-pressed={isDemoActive}
              className="inline-flex h-8 shrink-0 items-center rounded-md border border-line-strong bg-panel px-3 font-medium text-ink-primary transition-colors hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              Return to honest state
            </button>
          )}
        </div>
      )}

      {/* Top readiness & coverage grid */}
      <section
        aria-label="Overall readiness and coverage metrics"
        className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3"
      >
        <div className="bg-panel p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Latest verified readiness
          </p>
          <p className="mt-1.5 font-display text-2xl font-bold text-ink-primary tabular-nums">
            {readiness.overallLatestScore !== null
              ? `${readiness.overallLatestScore}%`
              : "Not recorded"}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Derived strictly from evaluated MVP assessments.
          </p>
        </div>

        <div className="bg-panel p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Best verified score
          </p>
          <p className="mt-1.5 font-display text-2xl font-bold text-ink-primary tabular-nums">
            {readiness.overallBestScore !== null
              ? `${readiness.overallBestScore}%`
              : "Not recorded"}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Tracks highest reproducible attempt score.
          </p>
        </div>

        <div className="bg-panel p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Competency coverage
          </p>
          <p className="mt-1.5 font-display text-2xl font-bold text-ink-primary tabular-nums">
            {readiness.competencyCoverage
              ? `${readiness.competencyCoverage.assessedSkills} / ${readiness.competencyCoverage.totalMvpSkills} skills`
              : "—"}
          </p>
          <svg
            role="img"
            aria-label={`Competency coverage: ${coveragePct}% of core skills evaluated`}
            viewBox="0 0 100 6"
            preserveAspectRatio="none"
            className="mt-2 block h-2 w-full overflow-hidden rounded-full border border-line bg-canvas"
          >
            <rect
              x="0"
              y="0"
              width={coveragePct}
              height="6"
              fill="var(--asc-chart-active)"
            />
          </svg>
        </div>
      </section>

      {/* Skill-based readiness breakdown visualisation */}
      <section
        aria-label="Skill-based readiness breakdown"
        className="space-y-4 rounded-lg border border-line bg-panel p-5"
      >
        <div>
          <h2 className="font-display text-base font-semibold text-ink-primary">
            Domain readiness breakdown
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            {readiness.summary}
          </p>
        </div>

        <ul className="space-y-3.5">
          {readiness.domainBreakdown.map((row) => (
            <li key={row.domain} className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-ink-primary">
                  {row.domain}{" "}
                  <span className="font-normal text-ink-muted">
                    — {row.statusLabel} ({row.coverageLabel})
                  </span>
                </span>
                <span className="font-mono text-[11px] tabular-nums text-ink-muted">
                  {row.latestScore !== null
                    ? `Latest ${row.latestScore}% · Best ${row.bestScore ?? row.latestScore}%`
                    : "Unassessed"}
                </span>
              </div>

                <svg
                role="img"
                aria-label={
                  row.latestScore !== null
                    ? `${row.domain} latest readiness ${row.latestScore}%`
                    : `${row.domain} unassessed`
                }
                viewBox="0 0 100 6"
                preserveAspectRatio="none"
                className="block h-2.5 w-full overflow-hidden rounded-full border border-line bg-canvas"
              >
                {row.bestScore !== null && (
                  <rect
                    x="0"
                    y="0"
                    width={row.bestScore}
                    height="6"
                    fill="var(--asc-chart-base)"
                  />
                )}
                {row.latestScore !== null && (
                  <rect
                    x="0"
                    y="0"
                    width={row.latestScore}
                    height="6"
                    fill="var(--asc-chart-active)"
                  />
                )}
              </svg>
            </li>
          ))}
        </ul>
      </section>

      {/* Evidence, strengths, development areas, and unassessed areas */}
      <div className="grid gap-4 md:grid-cols-2">
        <section className="space-y-2 rounded-lg border border-line bg-panel p-5">
          <h3 className="font-display text-sm font-semibold text-ink-primary">
            Supporting evidence
          </h3>
          <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-ink-body">
            {readiness.supportingEvidence.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-2 rounded-lg border border-line bg-panel p-5">
          <h3 className="font-display text-sm font-semibold text-ink-primary">
            Areas requiring additional assessment
          </h3>
          <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-ink-body">
            {readiness.unassessedAreas.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* Recommended next actions */}
      {readiness.recommendedNextActions.length > 0 && (
        <section className="rounded-lg border border-line bg-subtle p-5">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Recommended next actions
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {readiness.recommendedNextActions.map((act) => (
              <Link
                key={act.to}
                to={act.to}
                className="rounded-md border border-line bg-panel p-3.5 transition-colors hover:border-line-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                <p className="text-xs font-semibold text-ink-primary">{act.label}</p>
                <p className="mt-1 text-xs text-ink-muted">{act.note}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
