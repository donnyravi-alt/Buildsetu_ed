import { ArrowRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  EmptyState,
  ErrorState,
  LoadingState,
  SectionHeader,
} from "../../../components/ui/workspace";
import {
  getAllLearningModules,
  getInitialLearningState,
  getLearningDomains,
} from "../../../services/learningService";
import type {
  LearningDomainId,
  LearningDomainMeta,
  LearningStateSnapshot,
} from "../../../types/learning";
import { DomainNavigation } from "../components/DomainNavigation";
import { LearningHeader } from "../components/LearningHeader";
import { ModuleList } from "../components/ModuleList";

export interface LearningOverviewPageProps {
  /** Optional state injection strictly for testing loading/error/recommended states. */
  state?: LearningStateSnapshot;
  onRetry?: () => void;
}

const FILTER_OPTIONS: readonly { id: "all" | LearningDomainId; label: string }[] = [
  { id: "all", label: "All domains" },
  { id: "python", label: "Python" },
  { id: "dsa", label: "DSA" },
  { id: "dbms", label: "DBMS" },
  { id: "sql", label: "SQL" },
];

/**
 * Central Learning Workspace overview mounted at /learning.
 * Serves the DEVELOP stage while connecting naturally to Discover (/intelligence)
 * and Demonstrate (/assessments).
 */
export function LearningOverviewPage({
  state = getInitialLearningState(),
  onRetry,
}: LearningOverviewPageProps) {
  const domains = getLearningDomains();
  const allModules = getAllLearningModules();

  const [selectedDomain, setSelectedDomain] = useState<"all" | LearningDomainId>("all");
  const [query, setQuery] = useState("");

  const domainsById = useMemo(() => {
    const map: Record<string, LearningDomainMeta> = {};
    for (const d of domains) map[d.id] = d;
    return map;
  }, [domains]);

  const filteredModules = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return allModules.filter((mod) => {
      if (selectedDomain !== "all" && mod.domainId !== selectedDomain) {
        return false;
      }
      if (!normalized) return true;
      const haystack = [mod.title, mod.summary, ...mod.topicPreview]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [allModules, selectedDomain, query]);

  return (
    <div className="space-y-8">
      <LearningHeader
        title="Learning"
        description="Explore structured modules across Python, Data Structures & Algorithms, DBMS, and SQL—and move cleanly from understanding a concept to practical verification."
        meta={
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Illustrative curriculum preview · Live progress pending backend
          </span>
        }
      />

      {state.status === "loading" ? (
        <LoadingState label="Loading learning workspace…" rows={4} />
      ) : state.status === "error" ? (
        <ErrorState
          title="Unable to load learning workspace"
          description={
            state.errorMessage ??
            "We could not retrieve your learning paths right now. Please try again."
          }
          onRetry={onRetry}
        />
      ) : (
        <>
          {/* Journey context & honest next learning action split */}
          <section
            aria-label="Learning journey and next action"
            className="grid gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-12"
          >
            <div className="bg-panel p-6 lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                Recommended next step
              </p>
              {state.recommendedNextRef ? (
                <>
                  <h2 className="mt-2 font-display text-lg font-semibold text-ink-primary">
                    {state.recommendedNextRef.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-body">
                    {state.recommendedNextRef.reason}
                  </p>
                  <Link
                    to={
                      state.recommendedNextRef.lessonId
                        ? `/learning/${state.recommendedNextRef.domainId}/${state.recommendedNextRef.moduleId}/${state.recommendedNextRef.lessonId}`
                        : `/learning/${state.recommendedNextRef.domainId}/${state.recommendedNextRef.moduleId}`
                    }
                    className="mt-4 inline-flex h-9 items-center gap-2 rounded-md bg-action-bg px-4 text-xs font-medium text-action-fg transition-colors hover:bg-action-bg-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  >
                    <span>Open recommended topic</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </>
              ) : (
                <>
                  <h2 className="mt-2 font-display text-lg font-semibold text-ink-primary">
                    No personalized recommendation active yet
                  </h2>
                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink-body">
                    Targeted recommendations will appear here once diagnostic
                    results identify specific weak topics. For now, browse any
                    domain below or open an illustrative sample lesson.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Link
                      to="/learning/python/py-foundations/control-flow-and-functions"
                      className="inline-flex h-9 items-center gap-2 rounded-md bg-action-bg px-4 text-xs font-medium text-action-fg transition-colors hover:bg-action-bg-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      <span>Read sample Python lesson</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <Link
                      to="/dashboard"
                      className="inline-flex h-9 items-center rounded-md border border-line bg-canvas px-4 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      Back to Dashboard
                    </Link>
                  </div>
                </>
              )}
            </div>

            <aside className="flex flex-col justify-between bg-subtle p-6 lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Journey Context
                </p>
                <ol className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.1em]">
                  <li>
                    <Link
                      to="/intelligence"
                      className="text-ink-muted transition-colors hover:text-ink-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      Discover
                    </Link>
                  </li>
                  <li aria-hidden="true" className="text-ink-muted">
                    →
                  </li>
                  <li>
                    <span
                      aria-current="step"
                      className="font-medium text-ink-primary underline decoration-brass decoration-2 underline-offset-4"
                    >
                      Develop
                    </span>
                  </li>
                  <li aria-hidden="true" className="text-ink-muted">
                    →
                  </li>
                  <li>
                    <Link
                      to="/assessments"
                      className="text-ink-muted transition-colors hover:text-ink-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      Demonstrate
                    </Link>
                  </li>
                  <li aria-hidden="true" className="text-ink-muted">
                    →
                  </li>
                  <li>
                    <Link
                      to="/roadmap"
                      className="text-ink-muted transition-colors hover:text-ink-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      Rise
                    </Link>
                  </li>
                </ol>
                <p className="mt-3 text-xs leading-relaxed text-ink-body">
                  This workspace serves the <strong>Develop</strong> stage.
                  Diagnosed gaps from Skill Intelligence feed into modules here,
                  and practical checks verify learning inside Assessments.
                </p>
              </div>
              <p className="mt-4 border-t border-line pt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                No student completion records stored
              </p>
            </aside>
          </section>

          {/* Domains */}
          <section aria-label="Learning domains" className="space-y-3.5">
            <SectionHeader
              title="Learning domains"
              description="Four initial CSE/IT domains matching approved MVP scope."
            />
            <DomainNavigation domains={domains} modules={allModules} />
          </section>

          {/* Module & topic discovery */}
          <section aria-label="Modules and topics" className="space-y-4">
            <SectionHeader
              title="Browse modules and topics"
              description="Filter the structured curriculum preview by domain or topic keyword."
            />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div
                role="group"
                aria-label="Filter modules by domain"
                className="flex flex-wrap gap-1.5"
              >
                {FILTER_OPTIONS.map((option) => {
                  const active = selectedDomain === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedDomain(option.id)}
                      className={`inline-flex h-8 items-center rounded-md border px-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                        active
                          ? "border-action-bg bg-action-bg text-action-fg"
                          : "border-line bg-panel text-ink-body hover:border-line-strong hover:text-ink-primary"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              <label className="relative flex w-full items-center sm:w-64">
                <Search
                  size={14}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 text-ink-muted"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter topics or modules"
                  aria-label="Filter topics or modules"
                  className="h-9 w-full rounded-md border border-line bg-panel pl-9 pr-3 text-xs text-ink-body placeholder:text-ink-muted focus-visible:border-focus-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring/25"
                />
              </label>
            </div>

            {filteredModules.length > 0 ? (
              <ModuleList
                modules={filteredModules}
                domainsById={domainsById}
                showDomainLabel
              />
            ) : (
              <EmptyState
                title="No matching modules found"
                description="Try clearing your search term or switching back to all domains."
                action={
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDomain("all");
                      setQuery("");
                    }}
                    className="inline-flex h-8 items-center rounded-md border border-line bg-canvas px-3 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  >
                    Clear filters
                  </button>
                }
              />
            )}
          </section>
        </>
      )}
    </div>
  );
}
