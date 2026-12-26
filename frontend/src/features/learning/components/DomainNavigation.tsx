import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { LearningDomainMeta, LearningModuleMeta } from "../../../types/learning";

export interface DomainNavigationProps {
  domains: readonly LearningDomainMeta[];
  modules: readonly LearningModuleMeta[];
  activeDomainId?: string;
}

/**
 * Unified hairline-divided domain grid (Python, DSA, DBMS, SQL).
 * Displays actual module counts from catalog metadata—zero fabricated completion % or scores.
 */
export function DomainNavigation({
  domains,
  modules,
  activeDomainId,
}: DomainNavigationProps) {
  return (
    <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 xl:grid-cols-4">
      {domains.map((domain) => {
        const domainModules = modules.filter((m) => m.domainId === domain.id);
        const availableCount = domainModules.filter(
          (m) => m.availability === "available"
        ).length;
        const isActive = activeDomainId === domain.id;

        return (
          <Link
            key={domain.id}
            to={`/learning/${domain.id}`}
            aria-current={isActive ? "page" : undefined}
            className={`group flex flex-col justify-between p-5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brass ${
              isActive ? "bg-sand/35" : "bg-white/80 hover:bg-sand/25"
            }`}
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brass">
                {domainModules.length}{" "}
                {domainModules.length === 1 ? "module" : "modules"}
                {availableCount > 0 ? ` · ${availableCount} sample` : " · planned"}
              </p>
              <h3 className="mt-2 font-display text-[15px] font-semibold text-forest">
                {domain.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                {domain.tagline}
              </p>
            </div>

            <span className="mt-4 inline-flex items-center justify-between gap-2 border-t border-border pt-3 text-xs font-medium text-forest transition-colors group-hover:text-brass">
              <span>Explore {domain.shortName}</span>
              <ArrowRight size={13} aria-hidden="true" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
