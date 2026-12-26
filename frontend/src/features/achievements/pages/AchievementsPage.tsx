import { ArrowLeft, Award, Lock } from "lucide-react";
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
  ILLUSTRATIVE_DEMO_ACHIEVEMENTS,
  getInitialAchievementsSnapshot,
} from "../../../services/achievementService";
import type {
  AchievementCategoryId,
  AchievementStatusKind,
  AchievementsSnapshot,
} from "../../../types/achievement";
import { CertificatePanel } from "../components/CertificatePanel";

export interface AchievementsPageProps {
  /** Optional snapshot injection strictly for testing loading/error/empty/demo states. */
  snapshotOverride?: AchievementsSnapshot;
  onRetry?: () => void;
}

const STATUS_LABELS: Record<AchievementStatusKind, string> = {
  earned: "Earned",
  in_progress: "In progress",
  locked: "Locked",
  unavailable: "Unavailable",
};

const STATUS_STYLES: Record<AchievementStatusKind, string> = {
  earned: "border-forest/30 bg-forest/10 text-forest",
  in_progress: "border-brass/45 bg-sand/50 text-forest-deep",
  locked: "border-border bg-ivory text-muted",
  unavailable: "border-border bg-white text-muted",
};

/**
 * Achievements & Recognition Centre mounted at /achievements.
 * Never fabricates earned badges or issued certificates by default.
 */
export function AchievementsPage({
  snapshotOverride,
  onRetry,
}: AchievementsPageProps) {
  const [demoMode, setDemoMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | AchievementCategoryId
  >("all");
  const [selectedStatus, setSelectedStatus] = useState<
    "all" | AchievementStatusKind
  >("all");

  const snapshot =
    snapshotOverride ??
    (demoMode
      ? ILLUSTRATIVE_DEMO_ACHIEVEMENTS
      : getInitialAchievementsSnapshot());

  const filtered = useMemo(() => {
    return snapshot.achievements.filter((item) => {
      if (selectedCategory !== "all" && item.categoryId !== selectedCategory) {
        return false;
      }
      if (selectedStatus !== "all" && item.status !== selectedStatus) {
        return false;
      }
      return true;
    });
  }, [snapshot.achievements, selectedCategory, selectedStatus]);

  const earnedCount = snapshot.achievements.filter(
    (a) => a.status === "earned"
  ).length;

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <PageHeader
          eyebrow="Demonstrate · Verified Milestones"
          title="Achievements"
          description="Evidence-backed milestones and recognition unlocked strictly through passing deterministic checks and structured learning criteria."
          badge={
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              {earnedCount} earned · {snapshot.achievements.length} criteria
            </span>
          }
          actions={
            <Link
              to="/dashboard"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-white/85 px-3 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-sand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              <ArrowLeft size={13} aria-hidden="true" />
              <span>Dashboard</span>
            </Link>
          }
        />

        <div
          role="note"
          className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-brass/35 bg-sand/30 px-4 py-2.5 text-xs leading-relaxed text-forest-deep"
        >
          <div>
            {snapshot.isIllustrative ? (
              <>
                <strong>Illustrative demonstration data:</strong> Previewing sample
                earned/in-progress states and certificate card layout. None are
                awarded records.
              </>
            ) : (
              <>
                <strong>Honest achievement state:</strong> {snapshot.summary}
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
              {demoMode ? "Return to honest state" : "Preview illustrative example"}
            </button>
          )}
        </div>
      </div>

      {snapshot.status === "loading" ? (
        <LoadingState label="Loading achievements…" rows={4} />
      ) : snapshot.status === "error" ? (
        <ErrorState
          title="Unable to load achievements"
          description={
            snapshot.errorMessage ??
            "Could not retrieve achievement records right now."
          }
          onRetry={onRetry}
        />
      ) : snapshot.status === "unavailable" ? (
        <EmptyState
          icon={Award}
          title="Achievement service unavailable"
          description={snapshot.summary}
        />
      ) : snapshot.status === "empty" || snapshot.achievements.length === 0 ? (
        <>
          <EmptyState
            icon={Award}
            title="No achievements configured yet"
            description="Achievement criteria will appear here once verification rules are published."
          />
          <CertificatePanel certificates={snapshot.certificates} />
        </>
      ) : (
        <>
          <section aria-label="Achievement catalog" className="space-y-4">
            <SectionHeader
              title="Milestones & recognition criteria"
              description="Filter by configurable category or verification status."
            />

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div
                role="group"
                aria-label="Filter achievements by category"
                className="flex flex-wrap gap-1.5"
              >
                <button
                  type="button"
                  aria-pressed={selectedCategory === "all"}
                  onClick={() => setSelectedCategory("all")}
                  className={`inline-flex h-8 items-center rounded-md border px-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
                    selectedCategory === "all"
                      ? "border-forest bg-forest text-ivory"
                      : "border-border bg-white/85 text-graphite hover:border-forest"
                  }`}
                >
                  All categories
                </button>
                {snapshot.categories.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`inline-flex h-8 items-center rounded-md border px-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
                        active
                          ? "border-forest bg-forest text-ivory"
                          : "border-border bg-white/85 text-graphite hover:border-forest"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              <select
                aria-label="Filter achievements by status"
                value={selectedStatus}
                onChange={(e) =>
                  setSelectedStatus(
                    e.target.value as "all" | AchievementStatusKind
                  )
                }
                className="h-9 rounded-md border border-border bg-white/85 px-3 text-xs text-graphite focus-visible:border-brass focus-visible:outline-none"
              >
                <option value="all">All statuses</option>
                <option value="earned">Earned</option>
                <option value="in_progress">In progress</option>
                <option value="locked">Locked</option>
                <option value="unavailable">Unavailable</option>
              </select>
            </div>

            {filtered.length === 0 ? (
              <EmptyState
                title="No achievements match these filters"
                description="Reset category or status filters to see all available criteria."
                action={
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("all");
                      setSelectedStatus("all");
                    }}
                    className="inline-flex h-8 items-center rounded-md border border-border bg-ivory px-3 text-xs font-medium text-forest"
                  >
                    Clear filters
                  </button>
                }
              />
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {filtered.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between rounded-lg border border-border bg-white/85 p-5"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                          {snapshot.categories.find((c) => c.id === item.categoryId)
                            ?.label ?? item.categoryId}
                        </p>
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] ${STATUS_STYLES[item.status]}`}
                          >
                            {item.status === "locked" && (
                              <Lock size={10} aria-hidden="true" />
                            )}
                            <span>{STATUS_LABELS[item.status]}</span>
                          </span>
                          {item.isIllustrative && (
                            <span className="rounded border border-brass/35 bg-sand/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-forest-deep">
                              Illustrative
                            </span>
                          )}
                        </div>
                      </div>

                      <div>
                        <h3 className="font-display text-base font-semibold text-forest">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-graphite/85">
                          {item.description}
                        </p>
                      </div>

                      <div className="rounded border border-border/80 bg-ivory/75 p-3 text-xs">
                        <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                          Requirement
                        </p>
                        <p className="mt-1 leading-relaxed text-graphite">
                          {item.requirement}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/75 pt-3 text-xs text-muted">
                      <span>{item.recognitionDetail}</span>
                      {item.awardDate && (
                        <span className="font-mono text-[11px]">
                          {item.awardDate}
                        </span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <CertificatePanel certificates={snapshot.certificates} />
        </>
      )}
    </div>
  );
}
