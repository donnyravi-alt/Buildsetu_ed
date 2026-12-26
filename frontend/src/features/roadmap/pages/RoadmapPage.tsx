import { ArrowLeft, Compass } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  EmptyState,
  ErrorState,
  LoadingState,
  PageHeader,
  SectionHeader,
} from "../../../components/ui/workspace";
import {
  ILLUSTRATIVE_DEMO_ROADMAP,
  getInitialRoadmapSnapshot,
} from "../../../services/roadmapService";
import type { JourneyStageId, RoadmapSnapshot } from "../../../types/roadmap";
import { JourneyStageCards } from "../components/JourneyStageCards";
import { MilestoneDetailPanel } from "../components/MilestoneDetailPanel";

export interface RoadmapPageProps {
  /** Optional snapshot injection strictly for testing loading/error/empty/demo states. */
  snapshotOverride?: RoadmapSnapshot;
  onRetry?: () => void;
}

const STATUS_BADGES: Record<string, string> = {
  not_started: "Not started",
  in_progress: "In progress",
  completed: "Completed",
  blocked: "Blocked",
  upcoming: "Upcoming",
};

/**
 * Student Development Roadmap mounted at /roadmap.
 * Connects Discover → Develop → Demonstrate → Rise without inventing completion states.
 */
export function RoadmapPage({ snapshotOverride, onRetry }: RoadmapPageProps) {
  const [demoMode, setDemoMode] = useState(false);
  const [selectedStage, setSelectedStage] = useState<"all" | JourneyStageId>("all");
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>("");

  const snapshot =
    snapshotOverride ??
    (demoMode ? ILLUSTRATIVE_DEMO_ROADMAP : getInitialRoadmapSnapshot());

  const visibleMilestones = useMemo(() => {
    if (selectedStage === "all") return snapshot.milestones;
    return snapshot.milestones.filter((m) => m.stageId === selectedStage);
  }, [snapshot.milestones, selectedStage]);

  const activeMilestone =
    visibleMilestones.find((m) => m.id === selectedMilestoneId) ??
    visibleMilestones[0] ??
    null;

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <PageHeader
          eyebrow="Develop · Structured Path"
          title="Roadmap"
          description="Follow ASCENDARY’s four-stage development sequence—Discover, Develop, Demonstrate, and Rise—connecting skill gaps cleanly to focused study and verification."
          badge={
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              {snapshot.currentStageId
                ? `Current stage: ${snapshot.currentStageId.toUpperCase()} (demo)`
                : "Current stage: Not yet determined"}
            </span>
          }
          actions={
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/dashboard"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-panel px-3 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                <ArrowLeft size={13} aria-hidden="true" />
                <span>Dashboard</span>
              </Link>
              <Link
                to="/learning"
                className="inline-flex h-8 items-center rounded-md border border-line bg-panel px-3 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                Learning
              </Link>
              <Link
                to="/intelligence"
                className="inline-flex h-8 items-center rounded-md bg-action-bg px-3 text-xs font-medium text-action-fg transition-colors hover:bg-action-bg-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                Intelligence
              </Link>
            </div>
          }
        />

        <div
          role="note"
          className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-status-warning-border bg-status-warning-bg px-4 py-2.5 text-xs leading-relaxed text-ink-primary"
        >
          <div>
            {snapshot.isIllustrative ? (
              <>
                <strong>Illustrative demonstration data:</strong> Sample
                stage and milestone statuses show how completed and active
                checkpoints render once diagnostics exist.
              </>
            ) : (
              <>
                <strong>Honest roadmap baseline:</strong> No personalized
                student roadmap or completion history is recorded yet. Curriculum
                milestones below remain in baseline status until diagnostic
                results populate them.
              </>
            )}
          </div>

          {!snapshotOverride && (
            <button
              type="button"
              onClick={() => setDemoMode((prev) => !prev)}
              aria-pressed={demoMode}
              className="inline-flex h-8 shrink-0 items-center rounded-md border border-line-strong bg-panel px-3 font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              {demoMode ? "Return to honest state" : "Preview illustrative example"}
            </button>
          )}
        </div>
      </div>

      {snapshot.status === "loading" ? (
        <LoadingState label="Loading development roadmap…" rows={4} />
      ) : snapshot.status === "error" ? (
        <ErrorState
          title="Unable to load roadmap"
          description={
            snapshot.errorMessage ??
            "Could not retrieve personalized roadmap milestones right now."
          }
          onRetry={onRetry}
        />
      ) : snapshot.status === "no_milestones" || snapshot.stages.length === 0 ? (
        <EmptyState
          icon={Compass}
          title="No roadmap milestones available"
          description="Personalized milestones will populate once diagnostic assessments and learning recommendations are connected."
          action={
            <Link
              to="/intelligence"
              className="inline-flex h-9 items-center rounded-md bg-action-bg px-4 text-xs font-medium text-action-fg transition-colors hover:bg-action-bg-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              Open Skill Intelligence
            </Link>
          }
        />
      ) : (
        <>
          <section aria-label="Four-stage journey overview" className="space-y-3">
            <SectionHeader
              title="Journey stages"
              description="Inspect each stage’s objectives, modules, and milestone count."
            />
            <JourneyStageCards
              stages={snapshot.stages}
              selectedStage={selectedStage}
              onSelectStage={setSelectedStage}
            />
          </section>

          <section aria-label="Milestone timeline and inspector" className="space-y-4">
            <SectionHeader
              title="Milestone timeline"
              description="Select any milestone to inspect requirements, associated skills, and next study/verification routes."
            />

            {visibleMilestones.length === 0 ? (
              <EmptyState
                title="No milestones in this stage"
                description="Switch back to All stages to inspect the full roadmap sequence."
                action={
                  <button
                    type="button"
                    onClick={() => setSelectedStage("all")}
                    className="inline-flex h-8 items-center rounded-md border border-line bg-canvas px-3 text-xs font-medium text-ink-primary"
                  >
                    Show all stages
                  </button>
                }
              />
            ) : (
              <div className="grid gap-5 lg:grid-cols-12">
                <ol className="space-y-2.5 lg:col-span-5">
                  {visibleMilestones.map((ms) => {
                    const selected = activeMilestone?.id === ms.id;
                    return (
                      <li key={ms.id}>
                        <button
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setSelectedMilestoneId(ms.id)}
                          className={`flex w-full items-start justify-between gap-3 rounded-lg border p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                            selected
                              ? "border-focus-ring bg-subtle"
                              : "border-line bg-panel hover:border-line-strong"
                          }`}
                        >
                          <div className="min-w-0 space-y-1">
                            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                              0{ms.order} · {ms.domainLabel}
                            </p>
                            <p className="font-display text-sm font-semibold text-ink-primary">
                              {ms.title}
                            </p>
                          </div>
                          <span className="shrink-0 rounded border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                            {STATUS_BADGES[ms.status]}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>

                <div className="min-w-0 lg:col-span-7">
                  {activeMilestone && (
                    <MilestoneDetailPanel milestone={activeMilestone} />
                  )}
                </div>
              </div>
            )}
          </section>

          <nav
            aria-label="Roadmap connected navigation"
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-canvas p-4 text-xs"
          >
            <span className="text-ink-muted">Continue across connected modules:</span>
            <div className="flex flex-wrap gap-3">
              <Link to="/learning" className="font-medium text-ink-primary underline decoration-line underline-offset-4 hover:decoration-focus-ring">
                Learning Workspace
              </Link>
              <Link to="/assessments" className="font-medium text-ink-primary underline decoration-line underline-offset-4 hover:decoration-focus-ring">
                Assessments
              </Link>
              <Link to="/intelligence" className="font-medium text-ink-primary underline decoration-line underline-offset-4 hover:decoration-focus-ring">
                Skill Intelligence
              </Link>
              <Link to="/progress" className="font-medium text-ink-primary underline decoration-line underline-offset-4 hover:decoration-focus-ring">
                Progress
              </Link>
            </div>
          </nav>
        </>
      )}
    </div>
  );
}
