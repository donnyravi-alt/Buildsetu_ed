import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SectionHeader } from "../../../../components/ui/workspace";
import type {
  DomainSkillSnapshot,
  DomainSkillStatus,
} from "../../../../types/dashboard";

export interface SkillOverviewSectionProps {
  domains: readonly DomainSkillSnapshot[];
}

const DOMAIN_STATUS_COPY: Record<DomainSkillStatus, string> = {
  not_assessed: "Not assessed",
  in_progress: "Assessment in progress",
  assessed: "Assessed",
};

/**
 * Introduces the four initial CSE/IT domains (Python, DSA, DBMS, SQL).
 * Displays strictly neutral states until real diagnostic results exist.
 */
export function SkillOverviewSection({ domains }: SkillOverviewSectionProps) {
  return (
    <section aria-label="Skill development overview" className="space-y-3.5">
      <SectionHeader
        title="Skill development overview"
        description="Core technical domains tracked once diagnostic assessments are completed."
        actions={
          <Link
            to="/intelligence"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-primary transition-colors hover:text-ink-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <span>Open Skill Intelligence</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        }
      />

      <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
        {domains.map((domain) => {
          const hasScore = domain.latestScore !== null;
          return (
            <div
              key={domain.id}
              className="flex flex-col justify-between bg-panel p-5"
            >
              <div>
                <h3 className="font-display text-[15px] font-semibold text-ink-primary">
                  {domain.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  {domain.focus}
                </p>
              </div>

              <div className="mt-5 border-t border-line pt-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                    {DOMAIN_STATUS_COPY[domain.status]}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-ink-primary">
                    {hasScore ? `${domain.latestScore}%` : "No data"}
                  </span>
                </div>
                {hasScore && (
                  <div
                    className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-subtle"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full rounded-full bg-action-bg"
                      style={{
                        width: `${Math.max(0, Math.min(100, domain.latestScore ?? 0))}%`,
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
