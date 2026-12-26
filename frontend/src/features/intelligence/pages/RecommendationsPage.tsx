import { AlertCircle, ArrowLeft, Hourglass, ListChecks } from "lucide-react";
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
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-panel px-3 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Back to Overview</span>
          </Link>
        }
      />

      {snapshot.status === "pending" ? (
        <section
          aria-label="Recommendations pending"
          className="rounded-lg border border-status-info-border bg-status-info-bg p-6"
        >
          <div className="flex items-start gap-3">
            <Hourglass size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-ink-primary" />
            <div className="space-y-1.5">
              <h2 className="font-display text-lg font-semibold text-ink-primary">
                Generating recommendations
              </h2>
              <p className="text-sm leading-relaxed text-ink-body">
                {snapshot.summary}
              </p>
            </div>
          </div>
        </section>
      ) : snapshot.status === "error" ? (
        <section
          role="alert"
          aria-label="Recommendations error"
          className="rounded-lg border border-status-warning-border bg-status-warning-bg p-6"
        >
          <div className="flex items-start gap-3">
            <AlertCircle size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-ink-primary" />
            <div className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-ink-primary">
                Unable to load recommendations
              </h2>
              <p className="text-sm leading-relaxed text-ink-body">
                {snapshot.summary}
              </p>
              {snapshot.errorDetail && (
                <pre className="overflow-x-auto rounded border border-line bg-panel p-3 font-mono text-xs text-ink-body">
                  {snapshot.errorDetail}
                </pre>
              )}
            </div>
          </div>
        </section>
      ) : snapshot.status === "unavailable" || snapshot.items.length === 0 ? (
        <section
          aria-label="Recommendations unavailable"
          className="space-y-4 rounded-lg border border-line bg-panel p-6"
        >
          <div className="flex items-start gap-3">
            <ListChecks size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-ink-muted" />
            <div className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-ink-primary">
                No personalized recommendations yet
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-ink-body">
                {snapshot.summary}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4">
            <Link
              to="/learning"
              className="inline-flex h-9 items-center rounded-md bg-action-bg px-4 text-xs font-medium text-action-fg transition-colors hover:bg-action-bg-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              Browse Learning Workspace
            </Link>
            <Link
              to="/assessments"
              className="inline-flex h-9 items-center rounded-md border border-line bg-canvas px-4 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              Open Assessments
            </Link>

            {!recommendationsOverride && (
              <button
                type="button"
                onClick={() => setDemoMode(true)}
                aria-pressed={demoMode}
                className="ml-auto inline-flex h-9 items-center rounded-md border border-status-warning-border bg-subtle px-3 text-xs font-medium text-ink-primary transition-colors hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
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
              className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-status-warning-border bg-status-warning-bg px-4 py-3 text-xs leading-relaxed text-ink-primary"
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
                  className="inline-flex h-8 shrink-0 items-center rounded-md border border-line-strong bg-panel px-3 font-medium text-ink-primary transition-colors hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  Return to honest state
                </button>
              )}
            </div>
          )}

          <p className="text-xs leading-relaxed text-ink-muted">{snapshot.summary}</p>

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
