import { ArrowLeft, Code2 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { PageHeader } from "../../../components/ui/workspace";
import {
  getAssessmentById,
  getCategoryById,
  getInitialAssessmentResults,
} from "../../../services/assessmentService";
import type { AssessmentResultSnapshot } from "../../../types/assessment";
import { AssessmentBreadcrumb } from "../components/AssessmentBreadcrumb";
import { AssessmentNotFound } from "../components/AssessmentNotFound";
import { AssessmentResults } from "../components/AssessmentResults";

export interface AssessmentResultsPageProps {
  /** Optional injection strictly for unit testing all 5 results states. */
  resultOverride?: AssessmentResultSnapshot;
}

/**
 * Assessment Results page mounted at /assessments/:assessmentId/results.
 * Default state strictly reflects real absence of backend evaluation records
 * (never invents scores, percentages, or gaps).
 */
export function AssessmentResultsPage({
  resultOverride,
}: AssessmentResultsPageProps) {
  const { assessmentId } = useParams<{ assessmentId: string }>();
  const assessment = getAssessmentById(assessmentId);

  if (!assessment) {
    return (
      <AssessmentNotFound
        title="Assessment results not found"
        description="The requested assessment identifier does not exist."
      />
    );
  }

  const category = getCategoryById(assessment.categoryId);
  const result = resultOverride ?? getInitialAssessmentResults(assessment);
  const canOpenWorkspace =
    assessment.availability === "available" && assessment.problems.length > 0;

  return (
    <div className="space-y-6">
      <AssessmentBreadcrumb
        items={[
          { label: "Assessments", to: "/assessments" },
          { label: assessment.title, to: `/assessments/${assessment.id}` },
          { label: "Results" },
        ]}
      />

      <PageHeader
        eyebrow={`${category?.label ?? assessment.categoryId} · Evaluation Results`}
        title={`${assessment.title} — Results`}
        description="Deterministic pass/fail outcomes, skill-wise evidence, and targeted Learning Workspace links appear here once evaluation completes."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={`/assessments/${assessment.id}`}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-panel px-3 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <ArrowLeft size={13} aria-hidden="true" />
              <span>Return to Assessment</span>
            </Link>
            {canOpenWorkspace && (
              <Link
                to={`/assessments/${assessment.id}/workspace`}
                className="inline-flex h-8 items-center gap-1.5 rounded-md bg-action-bg px-3 text-xs font-medium text-action-fg transition-colors hover:bg-action-bg-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                <Code2 size={13} aria-hidden="true" />
                <span>Open Workspace</span>
              </Link>
            )}
          </div>
        }
      />

      <AssessmentResults result={result} />

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs text-ink-muted">
        <Link
          to="/assessments"
          className="font-medium text-ink-primary underline decoration-line underline-offset-4 transition-colors hover:decoration-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          Browse all assessments
        </Link>
        <Link
          to="/learning"
          className="font-medium text-ink-primary underline decoration-line underline-offset-4 transition-colors hover:decoration-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          Open Learning Workspace
        </Link>
      </div>
    </div>
  );
}
