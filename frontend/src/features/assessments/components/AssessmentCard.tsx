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
    <article className="flex flex-col justify-between rounded-lg border border-border bg-white/85 p-5 transition-colors hover:border-forest/40">
      <div className="space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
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
          <h3 className="font-display text-base font-semibold leading-snug text-forest">
            <Link
              to={`/assessments/${assessment.id}`}
              className="transition-colors hover:text-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              {assessment.title}
            </Link>
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-graphite/85">
            {assessment.shortDescription}
          </p>
        </div>

        <dl className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border/70 pt-3 text-xs text-muted">
          <div className="inline-flex items-center gap-1.5">
            <Clock size={13} aria-hidden="true" className="text-muted/80" />
            <dt className="sr-only">Duration</dt>
            <dd>
              {assessment.estimatedMinutes !== null
                ? `${assessment.estimatedMinutes} min`
                : "Duration TBD"}
            </dd>
          </div>
          <div className="inline-flex items-center gap-1.5">
            <ListChecks size={13} aria-hidden="true" className="text-muted/80" />
            <dt className="sr-only">Questions or tasks</dt>
            <dd>
              {assessment.questionCount}{" "}
              {assessment.questionCount === 1 ? "task" : "tasks"}
            </dd>
          </div>
          {assessment.supportedLanguages.length > 0 && (
            <div className="inline-flex items-center gap-1.5">
              <Code2 size={13} aria-hidden="true" className="text-muted/80" />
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
          <p className="rounded border border-border bg-ivory px-3 py-2 text-xs text-muted">
            {assessment.unavailableReason}
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border/70 pt-4">
        <Link
          to={`/assessments/${assessment.id}`}
          className="inline-flex h-8 items-center gap-1.5 rounded-md bg-forest px-3 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          <span>View details</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>

        {canOpenWorkspace && (
          <Link
            to={`/assessments/${assessment.id}/workspace`}
            className="inline-flex h-8 items-center rounded-md border border-border bg-ivory px-3 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-sand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            Preview workspace
          </Link>
        )}

        <Link
          to={`/assessments/${assessment.id}/results`}
          className="ml-auto inline-flex h-8 items-center text-xs font-medium text-muted transition-colors hover:text-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          Results
        </Link>
      </div>
    </article>
  );
}
