import { ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import type {
  LearningDomainMeta,
  LearningModuleMeta,
} from "../../../types/learning";

export interface ModuleListProps {
  modules: readonly LearningModuleMeta[];
  domainsById?: Readonly<Record<string, LearningDomainMeta>>;
  showDomainLabel?: boolean;
}

/**
 * Hairline-divided ordered module list.
 * Clearly distinguishes available illustrative modules from planned outlines.
 */
export function ModuleList({
  modules,
  domainsById,
  showDomainLabel = false,
}: ModuleListProps) {
  return (
    <ol className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-panel">
      {modules.map((mod) => {
        const domain = domainsById?.[mod.domainId];
        const isAvailable = mod.availability === "available";
        const moduleHref = `/learning/${mod.domainId}/${mod.id}`;
        const orderLabel = String(mod.order).padStart(2, "0");

        return (
          <li key={mod.id}>
            <Link
              to={moduleHref}
              className="group flex flex-col gap-4 p-5 transition-colors hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus-ring sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-accent">
                    {showDomainLabel && domain
                      ? `${domain.shortName} · Module ${orderLabel}`
                      : `Module ${orderLabel}`}
                  </span>
                  <span
                    className={`font-mono text-[11px] uppercase tracking-[0.1em] ${
                      isAvailable ? "text-ink-primary" : "text-ink-muted"
                    }`}
                  >
                    {isAvailable ? "Illustrative sample available" : "Planned outline"}
                  </span>
                  {mod.estimatedMinutes !== null && (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted">
                      <Clock size={11} aria-hidden="true" />
                      {mod.estimatedMinutes} min read
                    </span>
                  )}
                </div>

                <h3 className="mt-1.5 font-display text-base font-semibold text-ink-primary">
                  {mod.title}
                </h3>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink-body">
                  {mod.summary}
                </p>

                {mod.topicPreview.length > 0 && (
                  <p className="mt-2.5 text-xs text-ink-muted">
                    Topics: {mod.topicPreview.join(" · ")}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-4 sm:flex-col sm:items-end sm:gap-2 sm:pt-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  Not started
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-primary transition-colors group-hover:text-ink-accent">
                  <span>{isAvailable ? "Open module" : "View outline"}</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
