import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Gauge,
  GitBranch,
  Layers,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ErrorState,
  LoadingState,
  SectionHeader,
} from "../../../components/ui/workspace";
import { ILLUSTRATIVE_DEMO_OVERVIEW_SNAPSHOT } from "../../../services/intelligenceFixtures";
import { getInitialIntelligenceSnapshot } from "../../../services/intelligenceService";
import type { IntelligenceSnapshot } from "../../../types/intelligence";
import { CompetencyMap } from "../components/CompetencyMap";
import { IntelligenceHeader } from "../components/IntelligenceHeader";
import { RecommendationCard } from "../components/RecommendationCard";
import { SkillCategoryBreakdown } from "../components/SkillCategoryBreakdown";
import { SkillProfile } from "../components/SkillProfile";

export interface IntelligenceOverviewPageProps {
  /** Optional snapshot injection strictly for testing loading/error/demo states. */
  snapshotOverride?: IntelligenceSnapshot;
  onRetry?: () => void;
}

const SECTION_LINKS = [
  {
    to: "/intelligence/skills",
    title: "Skills Directory",
    description: "Browse skills, prerequisites, and direct Learning & Assessment routes.",
    icon: Layers,
  },
  {
    to: "/intelligence/gaps",
    title: "Skill Gap Analysis",
    description: "Inspect deterministic topic deficits against rubric targets.",
    icon: Compass,
  },
  {
    to: "/intelligence/readiness",
    title: "Readiness Overview",
    description: "Review verified coverage across Python, DSA, DBMS, and SQL.",
    icon: Gauge,
  },
  {
    to: "/intelligence/recommendations",
    title: "Recommendations",
    description: "Explore next study modules prioritized from diagnosed gaps.",
    icon: Sparkles,
  },
] as const;

/**
 * Central Skill Intelligence Centre overview mounted at /intelligence.
 * Serves the Discover stage of Discover → Develop → Demonstrate → Rise.
 */
export function IntelligenceOverviewPage({
  snapshotOverride,
  onRetry,
}: IntelligenceOverviewPageProps) {
  const [demoMode, setDemoMode] = useState(false);

  const snapshot =
    snapshotOverride ??
    (demoMode
      ? ILLUSTRATIVE_DEMO_OVERVIEW_SNAPSHOT
      : getInitialIntelligenceSnapshot());

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <IntelligenceHeader
          title="Skill Intelligence"
          description="Understand which skills you have demonstrated, how concepts connect across Python, DSA, DBMS, and SQL, where evidence-backed gaps exist, and what to develop next."
          badge={
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              {snapshot.profile.isIllustrative
                ? "Illustrative demo overlay active"
                : "Discover stage · Backend diagnosis pending"}
            </span>
          }
          actions={
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/dashboard"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-white/85 px-3 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-sand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                <ArrowLeft size={13} aria-hidden="true" />
                <span>Dashboard</span>
              </Link>
              <Link
                to="/intelligence/skills"
                className="inline-flex h-8 items-center gap-1.5 rounded-md bg-forest px-3 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                <span>Skills Directory</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          }
        />

        <div
          role="note"
          className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-brass/35 bg-sand/30 px-4 py-2.5 text-xs leading-relaxed text-forest-deep"
        >
          <div>
            {snapshot.profile.isIllustrative ? (
              <>
                <strong>Illustrative example active:</strong> Viewing sample
                competency ratings, deficits, and readiness figures to preview
                the full Skill Intelligence layout. No real student scores are stored.
              </>
            ) : (
              <>
                <strong>Honest profile state:</strong> The skill taxonomy and
                prerequisite map below reflect ASCENDARY’s catalog structure. No
                proficiency scores, rankings, or gap percentages are fabricated
                before real backend evaluations complete.
              </>
            )}
          </div>

          {!snapshotOverride && (
            <button
              type="button"
              onClick={() => setDemoMode((prev) => !prev)}
              aria-pressed={demoMode}
              className="inline-flex h-7 shrink-0 items-center rounded border border-forest/30 bg-white/85 px-2.5 font-medium text-forest transition-colors hover:border-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              {demoMode
                ? "Return to honest state"
                : "Preview illustrative example"}
            </button>
          )}
        </div>
      </div>

      {snapshot.status === "loading" ? (
        <LoadingState label="Loading skill intelligence…" rows={4} />
      ) : snapshot.status === "error" ? (
        <ErrorState
          title="Unable to load Skill Intelligence"
          description={
            snapshot.errorMessage ??
            "Could not retrieve skill profile or gap records right now."
          }
          onRetry={onRetry}
        />
      ) : (
        <>
          {/* Sub-module quick navigation */}
          <section aria-label="Skill Intelligence sections" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SECTION_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group flex flex-col justify-between rounded-lg border border-border bg-white/85 p-4 transition-colors hover:border-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-forest">
                      <Icon size={16} aria-hidden="true" />
                      <ArrowRight
                        size={14}
                        aria-hidden="true"
                        className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-forest"
                      />
                    </div>
                    <h2 className="font-display text-sm font-semibold text-forest">
                      {item.title}
                    </h2>
                    <p className="text-xs leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </section>

          {/* Student skill profile & strengths/attention areas */}
          <SkillProfile profile={snapshot.profile} />

          {/* Category distribution visualisation + Competency map */}
          <section aria-label="Visualisations" className="space-y-6">
            <SectionHeader
              title="Skill taxonomy & relationships"
              description="Configurable categories paired with prerequisite progression links."
            />
            <SkillCategoryBreakdown
              categories={snapshot.categories}
              skills={snapshot.skills}
              isIllustrative={snapshot.profile.isIllustrative}
            />
            <CompetencyMap skills={snapshot.skills} />
          </section>

          {/* Gap Analysis, Readiness & Recommendations summary triad */}
          <section
            aria-label="Gap analysis, readiness, and recommendations summaries"
            className="grid gap-4 lg:grid-cols-3"
          >
            <article className="flex flex-col justify-between rounded-lg border border-border bg-white/85 p-5">
              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  Gap summary
                </p>
                <h2 className="font-display text-base font-semibold text-forest">
                  {snapshot.gaps.status === "analysis_available"
                    ? `${snapshot.gaps.gaps.length} priority gaps identified`
                    : "No gap diagnosis recorded"}
                </h2>
                <p className="text-xs leading-relaxed text-graphite/85">
                  {snapshot.gaps.summary}
                </p>
              </div>
              <Link
                to="/intelligence/gaps"
                className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-forest underline decoration-border underline-offset-4 hover:decoration-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                <span>Open Gap Analysis</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </article>

            <article className="flex flex-col justify-between rounded-lg border border-border bg-white/85 p-5">
              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  Readiness overview
                </p>
                <h2 className="font-display text-base font-semibold text-forest">
                  {snapshot.readiness.overallLatestScore !== null
                    ? `${snapshot.readiness.overallLatestScore}% latest verified`
                    : "Readiness unavailable"}
                </h2>
                <p className="text-xs leading-relaxed text-graphite/85">
                  {snapshot.readiness.summary}
                </p>
              </div>
              <Link
                to="/intelligence/readiness"
                className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-forest underline decoration-border underline-offset-4 hover:decoration-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                <span>Open Readiness Overview</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </article>

            <article className="flex flex-col justify-between rounded-lg border border-border bg-white/85 p-5">
              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  Development recommendations
                </p>
                <h2 className="font-display text-base font-semibold text-forest">
                  {snapshot.recommendations.status === "available"
                    ? `${snapshot.recommendations.items.length} next actions prioritized`
                    : "No recommendations active"}
                </h2>
                <p className="text-xs leading-relaxed text-graphite/85">
                  {snapshot.recommendations.summary}
                </p>
              </div>
              <Link
                to="/intelligence/recommendations"
                className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-forest underline decoration-border underline-offset-4 hover:decoration-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                <span>Open Recommendations</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </article>
          </section>

          {snapshot.recommendations.status === "available" &&
            snapshot.recommendations.items.length > 0 && (
              <section aria-label="Sample recommendations preview" className="space-y-3">
                <SectionHeader
                  title="Prioritized focus previews (illustrative)"
                  description="Linked directly to Learning Workspace lessons and Assessments."
                />
                <div className="grid gap-4 md:grid-cols-2">
                  {snapshot.recommendations.items.map((item) => (
                    <RecommendationCard key={item.id} recommendation={item} />
                  ))}
                </div>
              </section>
            )}

          {/* Connected Workspace Journey Links */}
          <section
            aria-label="Connected platform modules"
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-ivory/80 p-4 text-xs"
          >
            <div className="flex items-center gap-2 text-graphite/85">
              <GitBranch size={14} aria-hidden="true" className="text-forest" />
              <span>
                Connected journey: <strong>Discover</strong> here →{" "}
                <strong>Develop</strong> in Learning →{" "}
                <strong>Demonstrate</strong> in Assessments →{" "}
                <strong>Rise</strong> via Roadmap & Progress.
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/learning"
                className="font-medium text-forest underline decoration-border underline-offset-4 hover:decoration-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                Learning Workspace
              </Link>
              <Link
                to="/assessments"
                className="font-medium text-forest underline decoration-border underline-offset-4 hover:decoration-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                Assessments
              </Link>
              <Link
                to="/roadmap"
                className="font-medium text-forest underline decoration-border underline-offset-4 hover:decoration-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                Roadmap
              </Link>
              <Link
                to="/progress"
                className="font-medium text-forest underline decoration-border underline-offset-4 hover:decoration-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                Progress
              </Link>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
