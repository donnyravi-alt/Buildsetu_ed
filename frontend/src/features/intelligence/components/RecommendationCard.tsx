import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { DevelopmentRecommendationItem } from "../../../types/intelligence";

export interface RecommendationCardProps {
  recommendation: DevelopmentRecommendationItem;
}

/**
 * Data-backed (or explicitly labelled illustrative) development recommendation card
 * linking directly to the target Skill, Learning lesson, and Assessment check.
 */
export function RecommendationCard({
  recommendation,
}: RecommendationCardProps) {
  return (
    <article className="space-y-3 rounded-lg border border-line bg-panel p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Priority #{recommendation.priorityRank} · {recommendation.skillName}
          </p>
          <h3 className="mt-1 font-display text-base font-semibold text-ink-primary">
            {recommendation.title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center rounded border border-line-strong bg-status-success-bg px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-primary">
            {recommendation.priorityLabel}
          </span>
          {recommendation.isIllustrative && (
            <span className="inline-flex items-center rounded border border-status-warning-border bg-subtle px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-primary">
              Illustrative
            </span>
          )}
        </div>
      </div>

      <p className="text-sm leading-relaxed text-ink-body">
        {recommendation.reason}
      </p>

      <div className="flex flex-wrap items-center gap-3 border-t border-line pt-3.5">
        <Link
          to={recommendation.learningRoute.to}
          className="inline-flex h-8 items-center gap-1.5 rounded-md bg-action-bg px-3 text-xs font-medium text-action-fg transition-colors hover:bg-action-bg-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <span>{recommendation.learningRoute.label}</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>

        <Link
          to={recommendation.assessmentRoute.to}
          className="inline-flex h-8 items-center rounded-md border border-line bg-canvas px-3 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          {recommendation.assessmentRoute.label}
        </Link>

        <Link
          to={`/intelligence/skills/${recommendation.skillId}`}
          className="ml-auto text-xs font-medium text-ink-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink-primary hover:decoration-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          Inspect skill
        </Link>
      </div>
    </article>
  );
}
