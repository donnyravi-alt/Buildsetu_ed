import {
  AlertCircle,
  CheckCircle2,
  Compass,
  Hourglass,
  Info,
} from "lucide-react";
import { Link } from "react-router-dom";
import type {
  SkillGapAnalysisSnapshot,
  SkillGapSeverity,
} from "../../../types/intelligence";

const SEVERITY_BADGE: Record<SkillGapSeverity, string> = {
  high: "border-forest bg-forest text-ivory",
  medium: "border-brass/50 bg-sand/70 text-forest-deep",
  low: "border-border bg-ivory text-graphite",
};

export interface SkillGapAnalysisProps {
  analysis: SkillGapAnalysisSnapshot;
  isDemoActive?: boolean;
  onToggleDemo?: () => void;
}

/**
 * Complete Skill Gap Analysis view covering all 6 required states:
 * no_profile, analysis_pending, analysis_available, analysis_failed,
 * no_gaps, insufficient_info.
 * Includes an accessible current-vs-target SVG comparison visual when real
 * or opt-in illustrative gap data is present.
 */
export function SkillGapAnalysis({
  analysis,
  isDemoActive = false,
  onToggleDemo,
}: SkillGapAnalysisProps) {
  if (analysis.status === "analysis_pending") {
    return (
      <section
        aria-label="Skill gap analysis pending"
        className="rounded-lg border border-sage/50 bg-sage/15 p-6"
      >
        <div className="flex items-start gap-3">
          <Hourglass size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-forest" />
          <div className="space-y-1.5">
            <h2 className="font-display text-lg font-semibold text-forest">
              Gap analysis in progress
            </h2>
            <p className="text-sm leading-relaxed text-graphite/85">
              {analysis.summary}
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (analysis.status === "analysis_failed") {
    return (
      <section
        role="alert"
        aria-label="Skill gap analysis failed"
        className="rounded-lg border border-brass/50 bg-sand/40 p-6"
      >
        <div className="flex items-start gap-3">
          <AlertCircle size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-forest-deep" />
          <div className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-forest">
              Unable to load gap analysis
            </h2>
            <p className="text-sm leading-relaxed text-graphite/85">
              {analysis.summary}
            </p>
            {analysis.errorDetail && (
              <pre className="overflow-x-auto rounded border border-border bg-white/85 p-3 font-mono text-xs text-graphite">
                {analysis.errorDetail}
              </pre>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (analysis.status === "no_gaps") {
    return (
      <section
        aria-label="No identified skill gaps"
        className="rounded-lg border border-forest/25 bg-white/85 p-6"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-forest" />
          <div className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-forest">
              No topic deficits identified
            </h2>
            <p className="text-sm leading-relaxed text-graphite/85">
              {analysis.summary}
            </p>
            <div className="pt-2">
              <Link
                to="/assessments"
                className="text-xs font-medium text-forest underline decoration-border underline-offset-4 hover:decoration-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                Continue verifying in Assessments
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (analysis.status === "insufficient_info") {
    return (
      <section
        aria-label="Insufficient information for gap analysis"
        className="space-y-4 rounded-lg border border-border bg-white/85 p-6"
      >
        <div className="flex items-start gap-3">
          <Info size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-brass" />
          <div className="space-y-1.5">
            <h2 className="font-display text-lg font-semibold text-forest">
              Insufficient diagnostic evidence
            </h2>
            <p className="text-sm leading-relaxed text-graphite/85">
              {analysis.summary}
            </p>
            {analysis.insufficientDetails && analysis.insufficientDetails.length > 0 && (
              <ul className="list-disc space-y-1 pl-5 pt-1 text-xs text-muted">
                {analysis.insufficientDetails.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="border-t border-border pt-3">
          <Link
            to="/assessments"
            className="text-xs font-medium text-forest underline decoration-border underline-offset-4 hover:decoration-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            Complete additional assessments
          </Link>
        </div>
      </section>
    );
  }

  if (analysis.status === "no_profile") {
    return (
      <section
        aria-label="No skill profile available"
        className="space-y-4 rounded-lg border border-border bg-white/85 p-6"
      >
        <div className="flex items-start gap-3">
          <Compass size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-muted" />
          <div className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-forest">
              No skill gap profile available yet
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-graphite/85">
              {analysis.summary}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
          <Link
            to="/assessments"
            className="inline-flex h-9 items-center rounded-md bg-forest px-4 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            Explore Assessments
          </Link>
          <Link
            to="/learning"
            className="inline-flex h-9 items-center rounded-md border border-border bg-ivory px-4 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-sand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            Study in Learning Workspace
          </Link>

          {onToggleDemo && (
            <button
              type="button"
              onClick={onToggleDemo}
              aria-pressed={isDemoActive}
              className="ml-auto inline-flex h-9 items-center rounded-md border border-brass/45 bg-sand/30 px-3 text-xs font-medium text-forest-deep transition-colors hover:bg-sand/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              Preview illustrative example
            </button>
          )}
        </div>
      </section>
    );
  }

  // status === "analysis_available"
  return (
    <div className="space-y-6">
      {analysis.isIllustrative && (
        <div
          role="note"
          className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-brass/45 bg-sand/40 px-4 py-3 text-xs leading-relaxed text-forest-deep"
        >
          <div>
            <strong>Illustrative demonstration data:</strong> These sample gaps
            show how rubric deficits, severity tiers, and comparison bars
            render. They are not real student scores.
          </div>
          {onToggleDemo && (
            <button
              type="button"
              onClick={onToggleDemo}
              aria-pressed={isDemoActive}
              className="inline-flex h-7 shrink-0 items-center rounded border border-forest/30 bg-white/85 px-2.5 font-medium text-forest transition-colors hover:border-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              Return to honest state
            </button>
          )}
        </div>
      )}

      {/* Accessible Gap Comparison Visualisation */}
      <section
        aria-label="Gap comparison chart"
        className="space-y-4 rounded-lg border border-border bg-white/85 p-5"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-semibold text-forest">
              Current vs. target competency comparison
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {analysis.summary}
            </p>
          </div>
          {analysis.scoringVersion && (
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
              Engine: {analysis.scoringVersion}
            </span>
          )}
        </div>

        <ul className="space-y-4">
          {analysis.gaps.map((gap) => (
            <li key={gap.id} className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-forest-deep">
                  #{gap.priorityRank} · {gap.skillName}
                </span>
                <span className="font-mono text-[11px] tabular-nums text-muted">
                  Current {gap.currentScore} / Target {gap.targetScore} (Deficit −
                  {gap.deficit})
                </span>
              </div>

              <svg
                role="img"
                aria-label={`${gap.skillName}: current ${gap.currentScore}, target ${gap.targetScore}, deficit ${gap.deficit}`}
                viewBox="0 0 100 8"
                preserveAspectRatio="none"
                className="block h-3 w-full overflow-hidden rounded-full border border-border bg-ivory"
              >
                <rect
                  x="0"
                  y="0"
                  width={Math.min(100, gap.targetScore)}
                  height="8"
                  fill="#E9DFC9"
                />
                <rect
                  x="0"
                  y="0"
                  width={Math.min(100, gap.currentScore)}
                  height="8"
                  fill="#153D32"
                />
              </svg>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-4 border-t border-border/80 pt-3 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-sm bg-forest" />
            Current rubric score
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 rounded-sm border border-border bg-sand"
            />
            Target rubric threshold
          </span>
        </div>
      </section>

      {/* Detailed Gap Cards */}
      <div className="space-y-4">
        {analysis.gaps.map((gap) => (
          <article
            key={gap.id}
            className="space-y-4 rounded-lg border border-border bg-white/85 p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  {gap.categoryLabel} · Priority #{gap.priorityRank}
                </p>
                <h3 className="mt-1 font-display text-base font-semibold text-forest">
                  <Link
                    to={`/intelligence/skills/${gap.skillId}`}
                    className="transition-colors hover:text-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                  >
                    {gap.skillName}
                  </Link>
                </h3>
              </div>

              <span
                className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] ${SEVERITY_BADGE[gap.severity]}`}
              >
                {gap.severity} severity
              </span>
            </div>

            <p className="text-sm leading-relaxed text-graphite/90">
              {gap.rationale}
            </p>

            {gap.nextSteps.length > 0 && (
              <div className="space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                  Recommended next steps
                </p>
                <ul className="list-disc space-y-1 pl-5 text-xs text-graphite/85">
                  {gap.nextSteps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 border-t border-border/75 pt-3">
              {gap.learningLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="inline-flex h-8 items-center rounded-md bg-forest px-3 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                >
                  {link.label}
                </Link>
              ))}
              {gap.assessmentLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="inline-flex h-8 items-center rounded-md border border-border bg-ivory px-3 text-xs font-medium text-forest transition-colors hover:border-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
