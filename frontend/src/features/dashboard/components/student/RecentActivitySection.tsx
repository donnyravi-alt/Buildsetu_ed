import { Activity } from "lucide-react";
import { Link } from "react-router-dom";
import { EmptyState } from "../../../../components/ui/workspace";
import type { RecentActivityItem } from "../../../../types/dashboard";

export interface RecentActivitySectionProps {
  items: readonly RecentActivityItem[];
}

const ACTIVITY_TYPE_LABELS: Record<RecentActivityItem["type"], string> = {
  module_opened: "Module",
  topic_practiced: "Practice",
  lesson_completed: "Completed",
  assessment_attempt: "Assessment",
};

/**
 * Recent Learning Activity panel.
 * Supports future modules, practice topics, completed lessons, and assessment attempts.
 * Shows an honest empty state until real backend records exist.
 */
export function RecentActivitySection({ items }: RecentActivitySectionProps) {
  return (
    <section
      aria-labelledby="asc-recent-activity-heading"
      className="bg-white/80 p-6 lg:col-span-7"
    >
      <div className="mb-4 border-b border-border pb-3">
        <h2
          id="asc-recent-activity-heading"
          className="font-display text-base font-semibold tracking-[-0.012em] text-forest"
        >
          Recent learning activity
        </h2>
      </div>

      {items.length > 0 ? (
        <ul className="divide-y divide-border">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0"
            >
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.11em] text-brass">
                  {ACTIVITY_TYPE_LABELS[item.type]}
                </p>
                {item.to ? (
                  <Link
                    to={item.to}
                    className="mt-0.5 block text-sm font-medium text-forest transition-colors hover:text-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                  >
                    {item.title}
                  </Link>
                ) : (
                  <p className="mt-0.5 text-sm font-medium text-forest">
                    {item.title}
                  </p>
                )}
                <p className="mt-0.5 text-xs text-muted">{item.context}</p>
              </div>
              <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                {item.timestampLabel}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          variant="embedded"
          icon={Activity}
          title="No learning activity yet"
          description="Recently opened modules, practised topics, completed lessons, and assessment attempts will appear here once you begin working inside connected workflows."
        />
      )}
    </section>
  );
}
