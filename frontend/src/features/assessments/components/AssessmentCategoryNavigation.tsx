import type {
  AssessmentCategoryId,
  AssessmentCategoryMeta,
} from "../../../types/assessment";

export interface AssessmentCategoryNavigationProps {
  categories: readonly AssessmentCategoryMeta[];
  selectedCategory: "all" | AssessmentCategoryId;
  countsByCategory: Record<string, number>;
  totalCount: number;
  onSelectCategory: (categoryId: "all" | AssessmentCategoryId) => void;
}

/**
 * Configurable category selector derived directly from assessmentService metadata.
 */
export function AssessmentCategoryNavigation({
  categories,
  selectedCategory,
  countsByCategory,
  totalCount,
  onSelectCategory,
}: AssessmentCategoryNavigationProps) {
  return (
    <div
      role="group"
      aria-label="Filter assessments by category"
      className="flex flex-wrap gap-2"
    >
      <button
        type="button"
        aria-pressed={selectedCategory === "all"}
        onClick={() => onSelectCategory("all")}
        className={`inline-flex h-9 items-center gap-2 rounded-md border px-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
          selectedCategory === "all"
            ? "border-action-bg bg-action-bg text-action-fg"
            : "border-line bg-panel text-ink-body hover:border-line-strong hover:text-ink-primary"
        }`}
      >
        <span>All categories</span>
        <span
          className={`font-mono text-[11px] ${
            selectedCategory === "all" ? "text-sand" : "text-ink-muted"
          }`}
        >
          {totalCount}
        </span>
      </button>

      {categories.map((category) => {
        const active = selectedCategory === category.id;
        const count = countsByCategory[category.id] ?? 0;
        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={active}
            onClick={() => onSelectCategory(category.id)}
            title={category.description}
            className={`inline-flex h-9 items-center gap-2 rounded-md border px-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
              active
                ? "border-action-bg bg-action-bg text-action-fg"
                : "border-line bg-panel text-ink-body hover:border-line-strong hover:text-ink-primary"
            }`}
          >
            <span>{category.label}</span>
            <span
              className={`font-mono text-[11px] ${active ? "text-sand" : "text-ink-muted"}`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
