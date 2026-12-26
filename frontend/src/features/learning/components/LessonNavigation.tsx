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
      className="space-y-4 border-t border-line pt-6"
    >
      <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
        {links.previous ? (
          <Link
            to={links.previous.to}
            className="group flex flex-col justify-between bg-panel p-4 transition-colors hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus-ring"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              <ArrowLeft size={12} aria-hidden="true" />
              Previous lesson
            </span>
            <span className="mt-1.5 font-display text-sm font-semibold text-ink-primary transition-colors group-hover:text-ink-accent">
              {links.previous.title}
            </span>
          </Link>
        ) : (
          <div className="flex flex-col justify-center bg-canvas p-4 text-xs text-ink-muted">
            First lesson in this module
          </div>
        )}

        {links.next ? (
          <Link
            to={links.next.to}
            className="group flex flex-col justify-between bg-panel p-4 text-left transition-colors hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus-ring sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Next lesson
              <ArrowRight size={12} aria-hidden="true" />
            </span>
            <span className="mt-1.5 font-display text-sm font-semibold text-ink-primary transition-colors group-hover:text-ink-accent">
              {links.next.title}
            </span>
          </Link>
        ) : (
          <Link
            to={links.moduleTo}
            className="group flex flex-col justify-between bg-subtle p-4 text-left transition-colors hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus-ring sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-accent">
              End of module
              <ArrowRight size={12} aria-hidden="true" />
            </span>
            <span className="mt-1.5 font-display text-sm font-semibold text-ink-primary">
              Return to {moduleTitle}
            </span>
          </Link>
        )}
      </div>

      <Link
        to={links.moduleTo}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-primary transition-colors hover:text-ink-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
      >
        <ArrowLeft size={13} aria-hidden="true" />
        <span>Back to {moduleTitle}</span>
      </Link>
    </nav>
  );
}
