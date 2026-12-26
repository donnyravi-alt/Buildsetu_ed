import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { SectionHeader } from "../../../components/ui/workspace";
import {
  getAllLearningModules,
  getLearningDomain,
  getLearningDomains,
  getModulesForDomain,
} from "../../../services/learningService";
import { DomainNavigation } from "../components/DomainNavigation";
import { LearningBreadcrumb } from "../components/LearningBreadcrumb";
import { LearningHeader } from "../components/LearningHeader";
import { LearningNotFound } from "../components/LearningNotFound";
import { LessonProgress } from "../components/LessonProgress";
import { ModuleList } from "../components/ModuleList";

/**
 * Reusable domain view mounted at /learning/:domainId.
 */
export function LearningDomainPage() {
  const { domainId } = useParams();
  const domain = getLearningDomain(domainId);

  if (!domain) {
    return (
      <div className="space-y-6">
        <LearningBreadcrumb
          items={[
            { label: "Learning", to: "/learning" },
            { label: "Domain unavailable" },
          ]}
        />
        <LearningNotFound
          title="Learning domain not found"
          description="The requested domain does not exist in the current ASCENDARY curriculum (Python, DSA, DBMS, and SQL)."
        />
      </div>
    );
  }

  const allDomains = getLearningDomains();
  const allModules = getAllLearningModules();
  const domainModules = getModulesForDomain(domain.id);

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <LearningBreadcrumb
          items={[
            { label: "Learning", to: "/learning" },
            { label: domain.name },
          ]}
        />
        <LearningHeader
          eyebrow={`${domain.shortName} · Learning Domain`}
          title={domain.name}
          description={domain.description}
          actions={
            <Link
              to="/learning"
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-line bg-panel px-3.5 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>All domains</span>
            </Link>
          }
        />
      </div>

      {/* Domain objectives + honest status */}
      <section
        aria-label="Domain learning objectives"
        className="grid gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-12"
      >
        <div className="bg-panel p-6 lg:col-span-8">
          <h2 className="font-display text-base font-semibold text-ink-primary">
            Learning objectives
          </h2>
          <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-ink-body">
            {domain.objectives.map((objective) => (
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
        <div className="flex flex-col justify-between gap-4 bg-subtle p-6 lg:col-span-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Modules in domain
            </p>
            <p className="mt-1 font-display text-2xl font-bold tabular-nums text-ink-primary">
              {domainModules.length}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">
              Ordered from foundational concepts toward practical assessment
              readiness.
            </p>
          </div>
          <LessonProgress status={null} label="Domain progress" />
        </div>
      </section>

      {/* Ordered modules */}
      <section aria-label={`${domain.name} modules`} className="space-y-3.5">
        <SectionHeader
          title="Ordered modules"
          description="Select a module to inspect objectives, prerequisites, and lessons."
        />
        <ModuleList modules={domainModules} />
      </section>

      {/* Switch domain */}
      <section aria-label="Switch learning domain" className="space-y-3.5">
        <SectionHeader title="Other learning domains" />
        <DomainNavigation
          domains={allDomains}
          modules={allModules}
          activeDomainId={domain.id}
        />
      </section>
    </div>
  );
}
