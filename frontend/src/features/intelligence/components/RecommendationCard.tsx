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
    <article className="space-y-3 rounded-lg border border-border bg-white/85 p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Priority #{recommendation.priorityRank} · {recommendation.skillName}
          </p>
          <h3 className="mt-1 font-display text-base font-semibold text-forest">
            {recommendation.title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center rounded border border-forest/25 bg-forest/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-forest">
            {recommendation.priorityLabel}
          </span>
          {recommendation.isIllustrative && (
            <span className="inline-flex items-center rounded border border-brass/35 bg-sand/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-forest-deep">
              Illustrative
            </span>
          )}
        </div>
      </div>

      <p className="text-sm leading-relaxed text-graphite/90">
        {recommendation.reason}
      </p>

      <div className="flex flex-wrap items-center gap-3 border-t border-border/75 pt-3.5">
        <Link
          to={recommendation.learningRoute.to}
          className="inline-flex h-8 items-center gap-1.5 rounded-md bg-forest px-3 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          <span>{recommendation.learningRoute.label}</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>

        <Link
          to={recommendation.assessmentRoute.to}
          className="inline-flex h-8 items-center rounded-md border border-border bg-ivory px-3 text-xs font-medium text-forest transition-colors hover:border-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          {recommendation.assessmentRoute.label}
        </Link>

        <Link
          to={`/intelligence/skills/${recommendation.skillId}`}
          className="ml-auto text-xs font-medium text-muted underline decoration-border underline-offset-4 transition-colors hover:text-forest hover:decoration-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          Inspect skill
        </Link>
      </div>
    </article>
  );
}
