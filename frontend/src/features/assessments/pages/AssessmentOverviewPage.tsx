import { ArrowLeft, BookOpen } from "lucide-react";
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
  getAssessmentCategories,
  getInitialAssessmentOverviewState,
} from "../../../services/assessmentService";
import type {
  AssessmentAvailability,
  AssessmentCategoryId,
  AssessmentCategoryMeta,
  AssessmentDifficulty,
  AssessmentOverviewState,
} from "../../../types/assessment";
import { AssessmentCard } from "../components/AssessmentCard";
import { AssessmentCategoryNavigation } from "../components/AssessmentCategoryNavigation";
import { AssessmentFilters } from "../components/AssessmentFilters";

export interface AssessmentOverviewPageProps {
  /** Optional state injection strictly for testing loading/error/empty/unavailable states. */
  state?: AssessmentOverviewState;
  onRetry?: () => void;
}

/**
 * Assessment Workspace overview page mounted at /assessments.
 * Serves the Demonstrate stage of Discover → Develop → Demonstrate → Rise.
 */
export function AssessmentOverviewPage({
  state = getInitialAssessmentOverviewState(),
  onRetry,
}: AssessmentOverviewPageProps) {
  const categories = getAssessmentCategories();
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | AssessmentCategoryId
  >("all");
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<"all" | AssessmentDifficulty>("all");
  const [availability, setAvailability] = useState<"all" | AssessmentAvailability>(
    "all"
  );

  const categoriesById = useMemo(() => {
    const map: Record<string, AssessmentCategoryMeta> = {};
    for (const cat of categories) map[cat.id] = cat;
    return map;
  }, [categories]);

  const countsByCategory = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of state.assessments) {
      counts[item.categoryId] = (counts[item.categoryId] ?? 0) + 1;
    }
    return counts;
  }, [state.assessments]);

  const hasAvailableAssessments = useMemo(
    () => state.assessments.some((item) => item.availability === "available"),
    [state.assessments]
  );

  const filteredAssessments = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return state.assessments.filter((item) => {
      if (selectedCategory !== "all" && item.categoryId !== selectedCategory) {
        return false;
      }
      if (difficulty !== "all" && item.difficulty !== difficulty) {
        return false;
      }
      if (availability !== "all" && item.availability !== availability) {
        return false;
      }
      if (!normalized) return true;
      const haystack = [
        item.title,
        item.shortDescription,
        categoriesById[item.categoryId]?.label ?? item.categoryId,
        ...item.evaluatedSkills,
        ...item.supportedLanguages,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [
    state.assessments,
    selectedCategory,
    difficulty,
    availability,
    query,
    categoriesById,
  ]);

  const hasActiveFilters =
    selectedCategory !== "all" ||
    difficulty !== "all" ||
    availability !== "all" ||
    query.trim().length > 0;

  const clearFilters = () => {
    setSelectedCategory("all");
    setDifficulty("all");
    setAvailability("all");
    setQuery("");
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <PageHeader
          eyebrow="Demonstrate · Assessment Workspace"
          title="Assessments"
          description="Verify practical ability across Python, Data Structures & Algorithms, DBMS, and SQL through structured problem statements, sample checks, and deterministic evaluation workflows."
          badge={
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Illustrative preview · backend pending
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
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-panel px-3 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                <BookOpen size={13} aria-hidden="true" />
                <span>Learning Workspace</span>
              </Link>
            </div>
          }
        />

        <div
          role="note"
          className="rounded-md border border-status-warning-border bg-status-warning-bg px-4 py-2.5 text-xs leading-relaxed text-ink-primary"
        >
          <strong>Illustrative sample data:</strong> Assessments shown below are
          isolated frontend preview fixtures demonstrating discovery, problem
          inspection, and workspace structure. No live backend code execution,
          grading, or submission persistence is connected yet.
        </div>
      </div>

      {state.status === "loading" ? (
        <LoadingState label="Loading assessments…" rows={4} />
      ) : state.status === "error" ? (
        <ErrorState
          title="Unable to load assessments"
          description={
            state.errorMessage ??
            "We could not retrieve assessment listings right now. Please try again."
          }
          onRetry={onRetry}
        />
      ) : state.status === "empty" || state.assessments.length === 0 ? (
        <EmptyState
          title="No assessments published yet"
          description="Assessments will appear here once diagnostic snapshots and practical challenges are loaded from the backend question bank."
          note="Pending GET /api/v1/questions"
          action={
            <Link
              to="/learning"
              className="inline-flex h-9 items-center rounded-md bg-action-bg px-4 text-xs font-medium text-action-fg transition-colors hover:bg-action-bg-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              Browse Learning Workspace
            </Link>
          }
        />
      ) : (
        <>
          <section aria-label="Assessment categories" className="space-y-3">
            <SectionHeader
              title="Categories"
              description="Browse by technical area. Categories are driven from configurable metadata."
            />
            <AssessmentCategoryNavigation
              categories={categories}
              selectedCategory={selectedCategory}
              countsByCategory={countsByCategory}
              totalCount={state.assessments.length}
              onSelectCategory={setSelectedCategory}
            />
          </section>

          <section aria-label="Assessment discovery" className="space-y-4">
            <SectionHeader
              title="Available & upcoming assessments"
              description={`Showing ${filteredAssessments.length} of ${state.assessments.length} catalog entries.`}
            />

            {!hasAvailableAssessments && (
              <div
                role="note"
                className="rounded-md border border-line bg-canvas px-4 py-3 text-xs text-ink-muted"
              >
                No assessments are currently open for live workspace preview.
                Upcoming and backend-dependent entries remain inspectable via
                their details pages.
              </div>
            )}

            <AssessmentFilters
              query={query}
              difficulty={difficulty}
              availability={availability}
              hasActiveFilters={hasActiveFilters}
              onQueryChange={setQuery}
              onDifficultyChange={setDifficulty}
              onAvailabilityChange={setAvailability}
              onClearAll={clearFilters}
            />

            {filteredAssessments.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                {filteredAssessments.map((assessment) => (
                  <AssessmentCard
                    key={assessment.id}
                    assessment={assessment}
                    category={categoriesById[assessment.categoryId]}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No matching assessments found"
                description="Try clearing your search term or relaxing category, difficulty, or availability filters."
                action={
                  <button
                    type="button"
                    onClick={clearFilters}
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
