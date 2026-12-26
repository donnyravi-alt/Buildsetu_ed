import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  EmptyState,
  ErrorState,
  LoadingState,
  PageHeader,
  SectionHeader,
} from "../../../components/ui/workspace";
import {
  ILLUSTRATIVE_DEMO_PROGRESS,
  getInitialProgressSnapshot,
} from "../../../services/progressService";
import type { ProgressSnapshot } from "../../../types/progress";
import { ActivityTimelineSection } from "../components/ActivityTimelineSection";

export interface ProgressPageProps {
  /** Optional snapshot injection strictly for testing loading/error/empty/demo states. */
  snapshotOverride?: ProgressSnapshot;
  onRetry?: () => void;
}

/**
 * Student Progress Centre mounted at /progress.
 * Aggregates learning domains, skill updates, assessment history, and timeline events
 * without fabricating percentages or completion figures.
 */
export function ProgressPage({ snapshotOverride, onRetry }: ProgressPageProps) {
  const [demoMode, setDemoMode] = useState(false);

  const snapshot =
    snapshotOverride ??
    (demoMode ? ILLUSTRATIVE_DEMO_PROGRESS : getInitialProgressSnapshot());

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <PageHeader
          eyebrow="Rise · Longitudinal View"
          title="Progress"
          description="Monitor verified assessment history, learning continuity, competency growth, and completed milestones across Python, DSA, DBMS, and SQL."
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
                to="/roadmap"
                className="inline-flex h-8 items-center rounded-md border border-line bg-panel px-3 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                Roadmap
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
                <strong>Illustrative demonstration data:</strong> Previewing sample
                learning activity, graded attempt history, and timeline filtering.
              </>
            ) : (
              <>
                <strong>Honest progress state:</strong> {snapshot.summary}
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
        <LoadingState label="Loading progress records…" rows={4} />
      ) : snapshot.status === "error" ? (
        <ErrorState
          title="Unable to load progress"
          description={
            snapshot.errorMessage ??
            "Could not retrieve progress history from the backend right now."
          }
          onRetry={onRetry}
        />
      ) : snapshot.status === "unavailable" ? (
        <EmptyState
          title="Progress tracking unavailable"
          description={snapshot.summary}
        />
      ) : (
        <>
          {/* Progress Overview Summary Strip */}
          <section
            aria-label="Progress summary"
            className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
          >
            <div className="bg-panel p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Overall status
              </p>
              <p className="mt-1.5 text-sm font-semibold text-ink-primary">
                {snapshot.overallSummaryLabel ?? "No recorded activity"}
              </p>
            </div>
            <div className="bg-panel p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Skill evidence
              </p>
              <p className="mt-1.5 text-sm font-semibold text-ink-primary">
                {snapshot.skillProgress.verifiedCount !== null
                  ? `${snapshot.skillProgress.verifiedCount} updated (demo)`
                  : "0 verified"}
              </p>
            </div>
            <div className="bg-panel p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Assessment attempts
              </p>
              <p className="mt-1.5 text-sm font-semibold text-ink-primary">
                {snapshot.assessmentHistory.length}
              </p>
            </div>
            <div className="bg-panel p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Milestones
              </p>
              <p className="mt-1.5 text-sm font-semibold text-ink-primary">
                {snapshot.milestonesCompletedLabel}
              </p>
            </div>
          </section>

          {/* Learning Progress */}
          <section aria-label="Learning progress" className="space-y-3">
            <SectionHeader
              title="Learning progress"
              description="Domain study continuity across Python, DSA, DBMS, and SQL."
            />

            {snapshot.status === "no_learning_progress" ? (
              <EmptyState
                title="No learning completions recorded"
                description="Completed lessons and modules will appear once backend tracking connects."
                action={
                  <Link
                    to="/learning"
                    className="inline-flex h-8 items-center rounded-md bg-action-bg px-3 text-xs font-medium text-action-fg"
                  >
                    Open Learning Workspace
                  </Link>
                }
              />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {snapshot.learningProgress.map((item) => (
                  <article
                    key={item.domain}
                    className="flex flex-col justify-between rounded-lg border border-line bg-panel p-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-base font-semibold text-ink-primary">
                          {item.domain}
                        </h3>
                        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                          {item.statusLabel}
                        </span>
                      </div>
                      <p className="font-mono text-xs text-ink-body">
                        Modules:{" "}
                        {item.modulesCompleted !== null
                          ? `${item.modulesCompleted} / ${item.modulesTotal}`
                          : `— / ${item.modulesTotal}`}{" "}
                        · Lessons:{" "}
                        {item.lessonsCompleted !== null
                          ? `${item.lessonsCompleted} / ${item.lessonsTotal}`
                          : `— / ${item.lessonsTotal}`}
                      </p>
                    </div>
                    <div className="mt-3 border-t border-line pt-2.5">
                      <Link
                        to={item.continueTo}
                        className="text-xs font-medium text-ink-primary underline decoration-line underline-offset-4 hover:decoration-focus-ring"
                      >
                        Continue in {item.domain}
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Skill Development */}
          <section
            aria-label="Skill development progress"
            className="space-y-3 rounded-lg border border-line bg-panel p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-base font-semibold text-ink-primary">
                Skill development
              </h2>
              <Link
                to="/intelligence"
                className="text-xs font-medium text-ink-primary underline decoration-line underline-offset-4 hover:decoration-focus-ring"
              >
                Open Skill Intelligence
              </Link>
            </div>
            <p className="text-xs text-ink-muted">
              {snapshot.skillProgress.summaryLabel}
            </p>
            {snapshot.skillProgress.recentChanges.length > 0 && (
              <ul className="list-disc space-y-1 pl-5 text-xs text-ink-body">
                {snapshot.skillProgress.recentChanges.map((change, idx) => (
                  <li key={idx}>{change}</li>
                ))}
              </ul>
            )}
          </section>

          {/* Assessment History */}
          <section aria-label="Assessment history" className="space-y-3">
            <SectionHeader
              title="Assessment history"
              description="Submitted attempts and deterministic evaluation records."
            />

            {snapshot.assessmentHistory.length === 0 ? (
              <EmptyState
                title="No assessment attempts recorded yet"
                description="Submitted diagnostics and practical coding/SQL evaluations will populate here strictly from stored attempt snapshots."
                action={
                  <Link
                    to="/assessments"
                    className="inline-flex h-8 items-center rounded-md border border-line bg-canvas px-3 text-xs font-medium text-ink-primary hover:border-line-strong"
                  >
                    Open Assessments
                  </Link>
                }
              />
            ) : (
              <div className="overflow-x-auto rounded-lg border border-line bg-panel">
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="bg-subtle text-ink-primary">
                    <tr>
                      <th scope="col" className="border-b border-line px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em]">
                        Assessment
                      </th>
                      <th scope="col" className="border-b border-line px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em]">
                        Attempt date
                      </th>
                      <th scope="col" className="border-b border-line px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em]">
                        Status
                      </th>
                      <th scope="col" className="border-b border-line px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em]">
                        Score
                      </th>
                      <th scope="col" className="border-b border-line px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em]">
                        Results
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {snapshot.assessmentHistory.map((row) => (
                      <tr key={row.id}>
                        <td className="px-4 py-3 font-medium text-ink-primary">
                          {row.assessmentTitle}
                        </td>
                        <td className="px-4 py-3 text-ink-muted">{row.attemptDate}</td>
                        <td className="px-4 py-3 text-ink-body">{row.evaluationStatus}</td>
                        <td className="px-4 py-3 font-mono text-ink-body">
                          {row.score !== null && row.maxScore !== null
                            ? `${row.score} / ${row.maxScore}`
                            : "—"}
                        </td>
                        <td className="px-4 py-3">
                          <Link
                            to={row.resultsTo}
                            className="font-medium text-ink-primary underline decoration-line underline-offset-4 hover:decoration-focus-ring"
                          >
                            View results
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <ActivityTimelineSection events={snapshot.timelineEvents} />
        </>
      )}
    </div>
  );
}
