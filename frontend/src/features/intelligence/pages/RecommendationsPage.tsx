import { AlertCircle, ArrowLeft, Hourglass, Sparkles } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ILLUSTRATIVE_DEMO_RECOMMENDATIONS } from "../../../services/intelligenceFixtures";
import { getInitialRecommendationsState } from "../../../services/intelligenceService";
import type { RecommendationsSnapshot } from "../../../types/intelligence";
import { IntelligenceBreadcrumb } from "../components/IntelligenceBreadcrumb";
import { IntelligenceHeader } from "../components/IntelligenceHeader";
import { RecommendationCard } from "../components/RecommendationCard";

export interface RecommendationsPageProps {
  /** Optional injection strictly for testing available/pending/error/unavailable states. */
  recommendationsOverride?: RecommendationsSnapshot;
}

/**
 * Development Recommendations page mounted at /intelligence/recommendations.
 * Explains data-driven prioritization when available and discloses backend
 * dependence honestly without pretending a live AI engine is active.
 */
export function RecommendationsPage({
  recommendationsOverride,
}: RecommendationsPageProps) {
  const [demoMode, setDemoMode] = useState(false);

  const snapshot =
    recommendationsOverride ??
    (demoMode
      ? ILLUSTRATIVE_DEMO_RECOMMENDATIONS
      : getInitialRecommendationsState());

  return (
    <div className="space-y-6">
      <IntelligenceBreadcrumb
        items={[
          { label: "Skill Intelligence", to: "/intelligence" },
          { label: "Recommendations" },
        ]}
      />

      <IntelligenceHeader
        title="Development Recommendations"
        description="Targeted learning modules and practical verification tasks derived from diagnosed topic gaps."
        actions={
          <Link
            to="/intelligence"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-white/85 px-3 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-sand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Back to Overview</span>
          </Link>
        }
      />

      {snapshot.status === "pending" ? (
        <section
          aria-label="Recommendations pending"
          className="rounded-lg border border-sage/50 bg-sage/15 p-6"
        >
          <div className="flex items-start gap-3">
            <Hourglass size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-forest" />
            <div className="space-y-1.5">
              <h2 className="font-display text-lg font-semibold text-forest">
                Generating recommendations
              </h2>
              <p className="text-sm leading-relaxed text-graphite/85">
                {snapshot.summary}
              </p>
            </div>
          </div>
        </section>
      ) : snapshot.status === "error" ? (
        <section
          role="alert"
          aria-label="Recommendations error"
          className="rounded-lg border border-brass/50 bg-sand/40 p-6"
        >
          <div className="flex items-start gap-3">
            <AlertCircle size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-forest-deep" />
            <div className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-forest">
                Unable to load recommendations
              </h2>
              <p className="text-sm leading-relaxed text-graphite/85">
                {snapshot.summary}
              </p>
              {snapshot.errorDetail && (
                <pre className="overflow-x-auto rounded border border-border bg-white/85 p-3 font-mono text-xs text-graphite">
                  {snapshot.errorDetail}
                </pre>
              )}
            </div>
          </div>
        </section>
      ) : snapshot.status === "unavailable" || snapshot.items.length === 0 ? (
        <section
          aria-label="Recommendations unavailable"
          className="space-y-4 rounded-lg border border-border bg-white/85 p-6"
        >
          <div className="flex items-start gap-3">
            <Sparkles size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-muted" />
            <div className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-forest">
                No personalized recommendations yet
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-graphite/85">
                {snapshot.summary}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
            <Link
              to="/learning"
              className="inline-flex h-9 items-center rounded-md bg-forest px-4 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              Browse Learning Workspace
            </Link>
            <Link
              to="/assessments"
              className="inline-flex h-9 items-center rounded-md border border-border bg-ivory px-4 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-sand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              Open Assessments
            </Link>

            {!recommendationsOverride && (
              <button
                type="button"
                onClick={() => setDemoMode(true)}
                aria-pressed={demoMode}
                className="ml-auto inline-flex h-9 items-center rounded-md border border-brass/45 bg-sand/30 px-3 text-xs font-medium text-forest-deep transition-colors hover:bg-sand/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                Preview illustrative example
              </button>
            )}
          </div>
        </section>
      ) : (
        <div className="space-y-5">
          {snapshot.isIllustrative && (
            <div
              role="note"
              className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-brass/45 bg-sand/40 px-4 py-3 text-xs leading-relaxed text-forest-deep"
            >
              <div>
                <strong>Illustrative demonstration data:</strong> These sample
                recommendations preview how diagnosed deficits prioritize Learning
                lessons and verification assessments.
              </div>
              {!recommendationsOverride && (
                <button
                  type="button"
                  onClick={() => setDemoMode(false)}
                  aria-pressed={demoMode}
                  className="inline-flex h-7 shrink-0 items-center rounded border border-forest/30 bg-white/85 px-2.5 font-medium text-forest transition-colors hover:border-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                >
                  Return to honest state
                </button>
              )}
            </div>
          )}

          <p className="text-xs leading-relaxed text-muted">{snapshot.summary}</p>

          <div className="grid gap-4">
            {snapshot.items.map((item) => (
              <RecommendationCard key={item.id} recommendation={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
