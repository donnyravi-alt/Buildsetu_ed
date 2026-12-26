import { ArrowRight, Clock, Code2, ListChecks } from "lucide-react";
import { Link } from "react-router-dom";
import { getAssessmentLanguageLabel } from "../../../services/assessmentService";
import type {
  AssessmentCategoryMeta,
  AssessmentDefinition,
} from "../../../types/assessment";
import { AssessmentStatus } from "./AssessmentStatus";

export interface AssessmentCardProps {
  assessment: AssessmentDefinition;
  category?: AssessmentCategoryMeta;
}

/**
 * Concise card representing an individual assessment on the overview grid.
 */
export function AssessmentCard({ assessment, category }: AssessmentCardProps) {
  const canOpenWorkspace =
    assessment.availability === "available" && assessment.problems.length > 0;

  return (
    <article className="flex flex-col justify-between rounded-lg border border-line bg-panel p-5 transition-colors hover:border-line-strong">
      <div className="space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            {category?.label ?? assessment.categoryId}
          </p>
          <AssessmentStatus
            availability={assessment.availability}
            status={assessment.status}
            difficulty={assessment.difficulty}
            isIllustrative={assessment.isIllustrative}
          />
        </div>

        <div>
          <h3 className="font-display text-base font-semibold leading-snug text-ink-primary">
            <Link
              to={`/assessments/${assessment.id}`}
              className="transition-colors hover:text-ink-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              {assessment.title}
            </Link>
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-body">
            {assessment.shortDescription}
          </p>
        </div>

        <dl className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-3 text-xs text-ink-muted">
          <div className="inline-flex items-center gap-1.5">
            <Clock size={13} aria-hidden="true" className="text-ink-muted" />
            <dt className="sr-only">Duration</dt>
            <dd>
              {assessment.estimatedMinutes !== null
                ? `${assessment.estimatedMinutes} min`
                : "Duration TBD"}
            </dd>
          </div>
          <div className="inline-flex items-center gap-1.5">
            <ListChecks size={13} aria-hidden="true" className="text-ink-muted" />
            <dt className="sr-only">Questions or tasks</dt>
            <dd>
              {assessment.questionCount}{" "}
              {assessment.questionCount === 1 ? "task" : "tasks"}
            </dd>
          </div>
          {assessment.supportedLanguages.length > 0 && (
            <div className="inline-flex items-center gap-1.5">
              <Code2 size={13} aria-hidden="true" className="text-ink-muted" />
              <dt className="sr-only">Supported languages</dt>
              <dd>
                {assessment.supportedLanguages
                  .map(getAssessmentLanguageLabel)
                  .join(" · ")}
              </dd>
            </div>
          )}
        </dl>

        {assessment.unavailableReason && (
          <p className="rounded border border-line bg-canvas px-3 py-2 text-xs text-ink-muted">
            {assessment.unavailableReason}
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
        <Link
          to={`/assessments/${assessment.id}`}
          className="inline-flex h-8 items-center gap-1.5 rounded-md bg-action-bg px-3 text-xs font-medium text-action-fg transition-colors hover:bg-action-bg-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <span>View details</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>

        {canOpenWorkspace && (
          <Link
            to={`/assessments/${assessment.id}/workspace`}
            className="inline-flex h-8 items-center rounded-md border border-line bg-canvas px-3 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            Preview workspace
          </Link>
        )}

        <Link
          to={`/assessments/${assessment.id}/results`}
          className="ml-auto inline-flex h-8 items-center text-xs font-medium text-ink-muted transition-colors hover:text-ink-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          Results
        </Link>
      </div>
    </article>
  );
}
