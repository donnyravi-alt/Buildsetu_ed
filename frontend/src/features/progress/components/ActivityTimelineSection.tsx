import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { EmptyState, SectionHeader } from "../../../components/ui/workspace";
import type {
  ActivityCategoryFilter,
  ActivityEventType,
  ActivityTimelineEvent,
} from "../../../types/progress";

export interface ActivityTimelineSectionProps {
  events: readonly ActivityTimelineEvent[];
}

/**
 * Activity timeline with type, date-range, and category filters.
 * Displays an honest empty state when zero real or demo events exist.
 */
export function ActivityTimelineSection({
  events,
}: ActivityTimelineSectionProps) {
  const [eventType, setEventType] = useState<"all" | ActivityEventType>("all");
  const [dateRange, setDateRange] = useState<"all" | "7d" | "30d">("all");
  const [category, setCategory] = useState<"all" | ActivityCategoryFilter>("all");

  const filtered = useMemo(() => {
    return events.filter((ev) => {
      if (eventType !== "all" && ev.type !== eventType) return false;
      if (dateRange !== "all" && ev.dateBucket !== dateRange) return false;
      if (category !== "all" && ev.category !== category) return false;
      return true;
    });
  }, [events, eventType, dateRange, category]);

  return (
    <section aria-label="Activity timeline" className="space-y-4">
      <SectionHeader
        title="Activity timeline"
        description="Chronological log of completed lessons, submitted assessments, graded evaluations, verified skills, and milestones."
      />

      {events.length === 0 ? (
        <EmptyState
          title="No activity recorded yet"
          description="Lessons, assessment submissions, deterministic evaluations, skill verifications, and completed milestones will appear here once recorded by the backend."
          note="Zero fabricated timeline events"
        />
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter activity by type"
              value={eventType}
              onChange={(e) =>
                setEventType(e.target.value as "all" | ActivityEventType)
              }
              className="h-9 rounded-md border border-line bg-panel px-3 text-xs text-ink-body focus-visible:border-focus-ring focus-visible:outline-none"
            >
              <option value="all">All event types</option>
              <option value="lesson_completed">Lesson completed</option>
              <option value="assessment_submitted">Assessment submitted</option>
              <option value="assessment_evaluated">Assessment evaluated</option>
              <option value="skill_verified">Skill verified</option>
              <option value="milestone_completed">Milestone completed</option>
            </select>

            <select
              aria-label="Filter activity by date range"
              value={dateRange}
              onChange={(e) =>
                setDateRange(e.target.value as "all" | "7d" | "30d")
              }
              className="h-9 rounded-md border border-line bg-panel px-3 text-xs text-ink-body focus-visible:border-focus-ring focus-visible:outline-none"
            >
              <option value="all">All dates</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
            </select>

            <select
              aria-label="Filter activity by category"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as "all" | ActivityCategoryFilter)
              }
              className="h-9 rounded-md border border-line bg-panel px-3 text-xs text-ink-body focus-visible:border-focus-ring focus-visible:outline-none"
            >
              <option value="all">All domains</option>
              <option value="Python">Python</option>
              <option value="DSA">DSA</option>
              <option value="DBMS">DBMS</option>
              <option value="SQL">SQL</option>
              <option value="General">General</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              title="No matching activity"
              description="Try adjusting your activity type, date range, or category filters."
              action={
                <button
                  type="button"
                  onClick={() => {
                    setEventType("all");
                    setDateRange("all");
                    setCategory("all");
                  }}
                  className="inline-flex h-8 items-center rounded-md border border-line bg-canvas px-3 text-xs font-medium text-ink-primary"
                >
                  Clear filters
                </button>
              }
            />
          ) : (
            <ol className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-panel">
              {filtered.map((ev) => (
                <li
                  key={ev.id}
                  className="flex flex-col justify-between gap-2 p-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                      <span>{ev.category}</span>
                      <span>·</span>
                      <span>{ev.occurredAt}</span>
                    </div>
                    <p className="text-sm font-medium text-ink-primary">{ev.title}</p>
                    <p className="text-xs text-ink-body">{ev.detail}</p>
                  </div>
                  {ev.to && (
                    <Link
                      to={ev.to}
                      className="shrink-0 text-xs font-medium text-ink-primary underline decoration-line underline-offset-4 hover:decoration-focus-ring"
                    >
                      Open
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
    </section>
  );
}
