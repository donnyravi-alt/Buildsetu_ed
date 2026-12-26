import { ArrowLeft, Clock, Info } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import {
  getLearningDomain,
  getLearningLesson,
  getLearningModule,
  getLessonNavigationLinks,
  getLessonsForModule,
} from "../../../services/learningService";
import { LearningBreadcrumb } from "../components/LearningBreadcrumb";
import { LearningNotFound } from "../components/LearningNotFound";
import { LessonContent } from "../components/LessonContent";
import { LessonNavigation } from "../components/LessonNavigation";
import { LessonProgress } from "../components/LessonProgress";
import { PracticeEntryPoint } from "../components/PracticeEntryPoint";

/**
 * Focused editorial lesson-reading experience mounted at
 * /learning/:domainId/:moduleId/:lessonId.
 *
 * Prioritizes comfortable measure (~70ch), clean typography, syntax-highlighted
 * code blocks, tables, diagrams, key concepts, and frictionless prev/next flow.
 */
export function LearningLessonPage() {
  const { domainId, moduleId, lessonId } = useParams();
  const domain = getLearningDomain(domainId);
  const mod = getLearningModule(domainId, moduleId);
  const lesson = getLearningLesson(domainId, moduleId, lessonId);

  if (!domain || !mod || !lesson) {
    return (
      <div className="space-y-6">
        <LearningBreadcrumb
          items={[
            { label: "Learning", to: "/learning" },
            ...(domain
              ? [{ label: domain.name, to: `/learning/${domain.id}` }]
              : []),
            ...(domain && mod
              ? [{ label: mod.title, to: `/learning/${domain.id}/${mod.id}` }]
              : []),
            { label: "Lesson unavailable" },
          ]}
        />
        <LearningNotFound
          title="Lesson not found"
          description="This lesson URL does not match a published or illustrative lesson in the selected module."
          backLabel={mod && domain ? `Back to ${mod.title}` : "Return to Learning"}
          backTo={mod && domain ? `/learning/${domain.id}/${mod.id}` : "/learning"}
        />
      </div>
    );
  }

  const moduleLessons = getLessonsForModule(domain.id, mod.id);
  const navLinks = getLessonNavigationLinks(lesson);
  const sectionHeadings = lesson.sections.filter(
    (s): s is Extract<(typeof lesson.sections)[number], { type: "heading" }> =>
      s.type === "heading" && s.level === 2
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LearningBreadcrumb
          items={[
            { label: "Learning", to: "/learning" },
            { label: domain.shortName, to: `/learning/${domain.id}` },
            { label: mod.title, to: `/learning/${domain.id}/${mod.id}` },
            { label: lesson.title },
          ]}
        />
        <Link
          to={navLinks.moduleTo}
          className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-ink-primary transition-colors hover:text-ink-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <ArrowLeft size={13} aria-hidden="true" />
          <span>Return to module</span>
        </Link>
      </div>

      <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_248px]">
        {/* Focused reading column */}
        <article className="min-w-0 max-w-[72ch] space-y-8">
          <header className="border-b border-line pb-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.13em] text-ink-accent">
              <span>
                {domain.shortName} · Lesson {String(lesson.order).padStart(2, "0")}
              </span>
              {lesson.estimatedMinutes !== null && (
                <span className="inline-flex items-center gap-1 text-ink-muted">
                  <Clock size={11} aria-hidden="true" />
                  {lesson.estimatedMinutes} min read
                </span>
              )}
            </div>

            <h1 className="mt-2 font-display text-[1.75rem] font-bold leading-[1.2] tracking-[-0.024em] text-ink-primary sm:text-[2.1rem]">
              {lesson.title}
            </h1>
            <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">
              {lesson.summary}
            </p>

            {lesson.isIllustrative && (
              <p
                role="note"
                className="mt-4 flex items-start gap-2 rounded-md border border-line bg-subtle px-3 py-2 text-xs leading-relaxed text-ink-body"
              >
                <Info
                  size={14}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-ink-accent"
                />
                <span>
                  <strong>Illustrative layout sample:</strong> Authoritative
                  curriculum lessons will load from the backend service once
                  implemented.
                </span>
              </p>
            )}
          </header>

          {/* Compact mobile/tablet lesson outline */}
          <details className="rounded-lg border border-line bg-panel p-4 xl:hidden">
            <summary className="cursor-pointer font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring">
              Lessons in {mod.title} ({moduleLessons.length})
            </summary>
            <ol className="mt-3 space-y-1.5 border-t border-line pt-3 text-sm">
              {moduleLessons.map((item) => {
                const isCurrent = item.id === lesson.id;
                return (
                  <li key={item.id}>
                    <Link
                      to={`/learning/${domain.id}/${mod.id}/${item.id}`}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`block rounded px-2 py-1.5 ${
                        isCurrent
                          ? "bg-subtle font-medium text-ink-primary"
                          : "text-ink-muted hover:text-ink-primary"
                      }`}
                    >
                      {String(item.order).padStart(2, "0")}. {item.title}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </details>

          <LessonContent blocks={lesson.sections} />

          {/* Key concepts summary */}
          <section
            aria-labelledby="asc-key-concepts"
            className="border-t border-line pt-6"
          >
            <h2
              id="asc-key-concepts"
              className="font-display text-base font-semibold text-ink-primary"
            >
              Key concepts
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-body">
              {lesson.keyConcepts.map((concept) => (
                <li key={concept} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass"
                    aria-hidden="true"
                  />
                  <span>{concept}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Related topics */}
          {lesson.relatedTopics.length > 0 && (
            <section
              aria-labelledby="asc-related-topics"
              className="border-t border-line pt-6"
            >
              <h2
                id="asc-related-topics"
                className="font-display text-base font-semibold text-ink-primary"
              >
                Related topics
              </h2>
              <ul className="mt-3 divide-y divide-line overflow-hidden rounded-lg border border-line bg-panel">
                {lesson.relatedTopics.map((topic) => (
                  <li key={topic.to}>
                    <Link
                      to={topic.to}
                      className="flex flex-col gap-0.5 px-4 py-3 transition-colors hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus-ring"
                    >
                      <span className="text-sm font-medium text-ink-primary">
                        {topic.label}
                      </span>
                      <span className="text-xs text-ink-muted">{topic.detail}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <PracticeEntryPoint
            references={lesson.practiceRefs}
            heading="Practise this topic"
          />

          <LessonNavigation links={navLinks} moduleTitle={mod.title} />
        </article>

        {/* Calm sticky desktop rail (never cluttered, never overloaded) */}
        <aside
          aria-label="Lesson outline and module switcher"
          className="hidden xl:block"
        >
          <div className="sticky top-6 space-y-6">
            <LessonProgress status={null} label="Lesson status" />

            {sectionHeadings.length > 0 && (
              <div className="border-t border-line pt-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.13em] text-ink-muted">
                  On this page
                </p>
                <ul className="mt-2.5 space-y-1.5 text-xs">
                  {sectionHeadings.map((heading) => (
                    <li key={heading.id}>
                      <a
                        href={`#${heading.id}`}
                        className="block leading-relaxed text-ink-body transition-colors hover:text-ink-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="border-t border-line pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.13em] text-ink-muted">
                Lessons in module
              </p>
              <ol className="mt-2.5 space-y-1">
                {moduleLessons.map((item) => {
                  const isCurrent = item.id === lesson.id;
                  return (
                    <li key={item.id}>
                      <Link
                        to={`/learning/${domain.id}/${mod.id}/${item.id}`}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`block rounded-md border-l-2 px-2.5 py-1.5 text-xs leading-snug transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                          isCurrent
                            ? "border-brass bg-subtle font-medium text-ink-primary"
                            : "border-transparent text-ink-muted hover:bg-subtle hover:text-ink-primary"
                        }`}
                      >
                        {String(item.order).padStart(2, "0")}. {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
