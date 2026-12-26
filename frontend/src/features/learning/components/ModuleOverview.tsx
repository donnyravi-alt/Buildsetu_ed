import { Clock } from "lucide-react";
import type { LearningModuleMeta } from "../../../types/learning";

export interface ModuleOverviewProps {
  module: LearningModuleMeta;
  lessonCount: number;
}

/**
 * Structured two-column summary inside LearningModulePage describing objectives,
 * prerequisites, and truthful availability/duration metadata before entering lessons.
 */
export function ModuleOverview({ module, lessonCount }: ModuleOverviewProps) {
  return (
    <section
      aria-label="Module overview"
      className="grid gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-12"
    >
      <div className="bg-panel p-6 lg:col-span-8">
        <h2 className="font-display text-base font-semibold text-ink-primary">
          Learning objectives
        </h2>
        <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-ink-body">
          {module.objectives.map((objective) => (
            <li key={objective} className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass"
                aria-hidden="true"
              />
              <span>{objective}</span>
            </li>
          ))}
        </ul>
      </div>

      <aside className="flex flex-col justify-between bg-subtle p-6 lg:col-span-4">
        <dl className="space-y-4">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Availability
            </dt>
            <dd className="mt-1 text-sm font-medium text-ink-primary">
              {module.availability === "available"
                ? `${lessonCount} illustrative ${lessonCount === 1 ? "lesson" : "lessons"} ready`
                : "Planned — lessons not yet published"}
            </dd>
          </div>

          {module.estimatedMinutes !== null && (
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Estimated reading time
              </dt>
              <dd className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-ink-body">
                <Clock size={14} aria-hidden="true" className="text-ink-muted" />
                <span>{module.estimatedMinutes} minutes</span>
              </dd>
            </div>
          )}

          {module.prerequisites.length > 0 && (
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Prerequisites
              </dt>
              <dd className="mt-1 space-y-1 text-xs leading-relaxed text-ink-body">
                {module.prerequisites.map((prereq) => (
                  <p key={prereq}>{prereq}</p>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </aside>
    </section>
  );
}
