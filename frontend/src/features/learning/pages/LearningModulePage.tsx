import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { EmptyState, SectionHeader } from "../../../components/ui/workspace";
import {
  getLearningDomain,
  getLearningModule,
  getLessonsForModule,
} from "../../../services/learningService";
import type { PracticeReference } from "../../../types/learning";
import { LearningBreadcrumb } from "../components/LearningBreadcrumb";
import { LearningHeader } from "../components/LearningHeader";
import { LearningNotFound } from "../components/LearningNotFound";
import { LessonProgress } from "../components/LessonProgress";
import { ModuleOverview } from "../components/ModuleOverview";
import { PracticeEntryPoint } from "../components/PracticeEntryPoint";

/**
 * Structured module overview and lesson syllabus mounted at /learning/:domainId/:moduleId.
 */
export function LearningModulePage() {
  const { domainId, moduleId } = useParams();
  const domain = getLearningDomain(domainId);
  const mod = getLearningModule(domainId, moduleId);

  if (!domain || !mod) {
    return (
      <div className="space-y-6">
        <LearningBreadcrumb
          items={[
            { label: "Learning", to: "/learning" },
            ...(domain
              ? [{ label: domain.name, to: `/learning/${domain.id}` }]
              : []),
            { label: "Module unavailable" },
          ]}
        />
        <LearningNotFound
          title="Learning module not found"
          description="We could not locate that module inside the selected domain."
          backLabel={domain ? `Back to ${domain.shortName}` : "Return to Learning"}
          backTo={domain ? `/learning/${domain.id}` : "/learning"}
        />
      </div>
    );
  }

  const lessons = getLessonsForModule(domain.id, mod.id);

  const practiceRefs: readonly PracticeReference[] = [
    {
      id: `mod-prac-${mod.id}`,
      kind: "related_assessment",
      label: "Open related assessments",
      description: `Move from ${mod.title} into future practical verification exercises.`,
      to: "/assessments",
      boundaryNote: "Assessment Workspace arrives in Milestone 6.",
    },
    {
      id: `mod-gap-${mod.id}`,
      kind: "related_review",
      label: "View Skill Intelligence",
      description: "See where diagnosed topic gaps will map back to learning modules.",
      to: "/intelligence",
      boundaryNote: "Skill Intelligence arrives in Milestone 7.",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <LearningBreadcrumb
          items={[
            { label: "Learning", to: "/learning" },
            { label: domain.name, to: `/learning/${domain.id}` },
            { label: mod.title },
          ]}
        />
        <LearningHeader
          eyebrow={`${domain.shortName} · Module ${String(mod.order).padStart(2, "0")}`}
          title={mod.title}
          description={mod.summary}
          actions={
            <Link
              to={`/learning/${domain.id}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-line bg-panel px-3.5 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Back to {domain.shortName}</span>
            </Link>
          }
        />
      </div>

      <ModuleOverview module={mod} lessonCount={lessons.length} />

      <LessonProgress status={null} label="Module completion" />

      <section aria-label="Ordered lessons" className="space-y-3.5">
        <SectionHeader
          title="Ordered lessons"
          description={
            lessons.length > 0
              ? "Read lessons sequentially or jump directly to any topic."
              : "Planned outline — lessons for this module have not been authored yet."
          }
        />

        {lessons.length > 0 ? (
          <ol className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-panel">
            {lessons.map((lesson) => {
              const lessonHref = `/learning/${domain.id}/${mod.id}/${lesson.id}`;
              return (
                <li key={lesson.id}>
                  <Link
                    to={lessonHref}
                    className="group flex flex-col gap-3 p-5 transition-colors hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus-ring sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-accent">
                          Lesson {String(lesson.order).padStart(2, "0")}
                        </span>
                        {lesson.estimatedMinutes !== null && (
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted">
                            <Clock size={11} aria-hidden="true" />
                            {lesson.estimatedMinutes} min
                          </span>
                        )}
                        {lesson.isIllustrative && (
                          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                            Illustrative sample
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 font-display text-[15px] font-semibold text-ink-primary">
                        {lesson.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                        {lesson.summary}
                      </p>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-ink-primary transition-colors group-hover:text-ink-accent">
                      <span>Open lesson</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        ) : (
          <EmptyState
            title="Lesson content not yet published"
            description="This module outline is planned as part of the curriculum. Authored lessons will appear here once published."
            note={`Planned topics: ${mod.topicPreview.join(" · ")}`}
          />
        )}
      </section>

      <PracticeEntryPoint references={practiceRefs} />
    </div>
  );
}
