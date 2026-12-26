import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { LessonNavigationLinks } from "../../../types/learning";

export interface LessonNavigationProps {
  links: LessonNavigationLinks;
  moduleTitle: string;
}

/**
 * Previous / next lesson footer navigation with a clear return path to the module.
 */
export function LessonNavigation({ links, moduleTitle }: LessonNavigationProps) {
  return (
    <nav
      aria-label="Lesson navigation"
      className="space-y-4 border-t border-border pt-6"
    >
      <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
        {links.previous ? (
          <Link
            to={links.previous.to}
            className="group flex flex-col justify-between bg-white/80 p-4 transition-colors hover:bg-sand/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brass"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              <ArrowLeft size={12} aria-hidden="true" />
              Previous lesson
            </span>
            <span className="mt-1.5 font-display text-sm font-semibold text-forest transition-colors group-hover:text-brass">
              {links.previous.title}
            </span>
          </Link>
        ) : (
          <div className="flex flex-col justify-center bg-ivory p-4 text-xs text-muted">
            First lesson in this module
          </div>
        )}

        {links.next ? (
          <Link
            to={links.next.to}
            className="group flex flex-col justify-between bg-white/80 p-4 text-left transition-colors hover:bg-sand/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brass sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              Next lesson
              <ArrowRight size={12} aria-hidden="true" />
            </span>
            <span className="mt-1.5 font-display text-sm font-semibold text-forest transition-colors group-hover:text-brass">
              {links.next.title}
            </span>
          </Link>
        ) : (
          <Link
            to={links.moduleTo}
            className="group flex flex-col justify-between bg-sand/30 p-4 text-left transition-colors hover:bg-sand/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brass sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-brass">
              End of module
              <ArrowRight size={12} aria-hidden="true" />
            </span>
            <span className="mt-1.5 font-display text-sm font-semibold text-forest">
              Return to {moduleTitle}
            </span>
          </Link>
        )}
      </div>

      <Link
        to={links.moduleTo}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-forest transition-colors hover:text-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
      >
        <ArrowLeft size={13} aria-hidden="true" />
        <span>Back to {moduleTitle}</span>
      </Link>
    </nav>
  );
}
