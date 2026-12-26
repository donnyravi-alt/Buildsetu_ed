import { Search, X } from "lucide-react";
import type {
  AssessmentAvailability,
  AssessmentDifficulty,
} from "../../../types/assessment";

export interface AssessmentFiltersProps {
  query: string;
  difficulty: "all" | AssessmentDifficulty;
  availability: "all" | AssessmentAvailability;
  hasActiveFilters: boolean;
  onQueryChange: (value: string) => void;
  onDifficultyChange: (value: "all" | AssessmentDifficulty) => void;
  onAvailabilityChange: (value: "all" | AssessmentAvailability) => void;
  onClearAll: () => void;
}

/**
 * Search, difficulty, and availability controls for the Assessment Overview page.
 */
export function AssessmentFilters({
  query,
  difficulty,
  availability,
  hasActiveFilters,
  onQueryChange,
  onDifficultyChange,
  onAvailabilityChange,
  onClearAll,
}: AssessmentFiltersProps) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:justify-between">
      <label className="relative flex w-full items-center md:max-w-sm">
        <Search
          size={14}
          aria-hidden="true"
          className="pointer-events-none absolute left-3 text-ink-muted"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search assessments, skills, or languages"
          aria-label="Search assessments"
          className="h-9 w-full rounded-md border border-line bg-panel pl-9 pr-3 text-xs text-ink-body placeholder:text-ink-muted focus-visible:border-focus-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring/25"
        />
      </label>

      <div className="flex flex-wrap items-center gap-2">
        <label className="inline-flex items-center gap-2 text-xs text-ink-muted">
          <span className="sr-only">Filter by difficulty</span>
          <select
            aria-label="Filter by difficulty"
            value={difficulty}
            onChange={(e) =>
              onDifficultyChange(e.target.value as "all" | AssessmentDifficulty)
            }
            className="h-9 rounded-md border border-line bg-panel px-3 text-xs text-ink-body focus-visible:border-focus-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring/25"
          >
            <option value="all">All difficulties</option>
            <option value="foundational">Foundational</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </label>

        <label className="inline-flex items-center gap-2 text-xs text-ink-muted">
          <span className="sr-only">Filter by availability</span>
          <select
            aria-label="Filter by availability"
            value={availability}
            onChange={(e) =>
              onAvailabilityChange(e.target.value as "all" | AssessmentAvailability)
            }
            className="h-9 rounded-md border border-line bg-panel px-3 text-xs text-ink-body focus-visible:border-focus-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring/25"
          >
            <option value="all">All availability</option>
            <option value="available">Available</option>
            <option value="upcoming">Upcoming</option>
            <option value="completed">Completed</option>
            <option value="unavailable">Unavailable</option>
          </select>
        </label>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-line bg-canvas px-3 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <X size={13} aria-hidden="true" />
            <span>Clear filters</span>
          </button>
        )}
      </div>
    </div>
  );
}
