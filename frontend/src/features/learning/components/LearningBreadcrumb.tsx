import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export interface LearningBreadcrumbItem {
  label: string;
  to?: string;
}

export interface LearningBreadcrumbProps {
  items: readonly LearningBreadcrumbItem[];
}

/**
 * In-page semantic breadcrumb connecting Overview → Domain → Module → Lesson.
 */
export function LearningBreadcrumb({ items }: LearningBreadcrumbProps) {
  return (
    <nav
      aria-label="Learning path breadcrumb"
      className="flex flex-wrap items-center gap-1.5 text-xs text-muted"
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex min-w-0 items-center gap-1.5">
            {idx > 0 && (
              <ChevronRight size={12} aria-hidden="true" className="shrink-0 text-muted/70" />
            )}
            {isLast || !item.to ? (
              <span
                aria-current={isLast ? "page" : undefined}
                className={`truncate ${isLast ? "font-medium text-forest" : ""}`}
              >
                {item.label}
              </span>
            ) : (
              <Link
                to={item.to}
                className="truncate transition-colors hover:text-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
