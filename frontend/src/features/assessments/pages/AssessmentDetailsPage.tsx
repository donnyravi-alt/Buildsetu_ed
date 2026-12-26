import { ArrowLeft, ArrowRight, BarChart3 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { PageHeader } from "../../../components/ui/workspace";
import {
  getAssessmentById,
  getAssessmentLanguageLabel,
  getCategoryById,
} from "../../../services/assessmentService";
import { AssessmentBreadcrumb } from "../components/AssessmentBreadcrumb";
import { AssessmentInstructions } from "../components/AssessmentInstructions";
import { AssessmentNotFound } from "../components/AssessmentNotFound";
import { AssessmentStatus } from "../components/AssessmentStatus";

/**
 * Assessment Details & Instructions page mounted at /assessments/:assessmentId.
 * Clearly distinguishes available, upcoming, completed, and unavailable assessments
 * and never fabricates a backend attempt when opening preview workspace.
 */
export function AssessmentDetailsPage() {
  const { assessmentId } = useParams<{ assessmentId: string }>();
  const assessment = getAssessmentById(assessmentId);

  if (!assessment) {
    return (
      <AssessmentNotFound
        title="Assessment not found"
        description="The requested assessment identifier does not match any entry in the catalog."
      />
    );
  }

  const category = getCategoryById(assessment.categoryId);
  const canOpenWorkspace =
    assessment.availability === "available" && assessment.problems.length > 0;

  return (
    <div className="space-y-6">
      <AssessmentBreadcrumb
        items={[
          { label: "Assessments", to: "/assessments" },
          { label: assessment.title },
        ]}
      />

      <PageHeader
        eyebrow={category?.label ?? assessment.categoryId}
        title={assessment.title}
        description={assessment.fullDescription}
        badge={
          <AssessmentStatus
            availability={assessment.availability}
            status={assessment.status}
            difficulty={assessment.difficulty}
            isIllustrative={assessment.isIllustrative}
          />
        }
        actions={
          <Link
            to="/assessments"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-panel px-3 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Back to Assessments</span>
          </Link>
        }
      />

      {/* State-specific notice + primary start/preview action */}
      <section
        aria-label="Assessment availability and launch action"
        className={`flex flex-col justify-between gap-4 rounded-lg border p-5 sm:flex-row sm:items-center ${
          assessment.availability === "available"
            ? "border-status-info-border bg-status-info-bg"
            : assessment.availability === "completed"
              ? "border-status-info-border bg-status-info-bg"
              : "border-line bg-canvas"
        }`}
      >
        <div className="max-w-2xl space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-primary">
            {assessment.availability === "available"
              ? "Preview flow available · no backend attempt created"
              : assessment.availability === "upcoming"
                ? "Upcoming assessment"
                : assessment.availability === "completed"
                  ? "Completed assessment"
                  : "Currently unavailable"}
          </p>
          <p className="text-xs leading-relaxed text-ink-body">
            {assessment.availability === "available"
              ? "Opening the workspace previews the problem statements, code editor buffer, and sample test cases. It does not start a backend attempt or persist any submission."
              : assessment.availability === "upcoming"
                ? assessment.releaseNote ??
                  "This assessment is scheduled for a future content release and cannot be launched yet."
                : assessment.availability === "completed"
                  ? "Review your recorded evaluation results below."
                  : assessment.unavailableReason ??
                    "Required backend assessment services are not connected yet."}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {canOpenWorkspace && (
            <Link
              to={`/assessments/${assessment.id}/workspace`}
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-action-bg px-4 text-xs font-medium text-action-fg transition-colors hover:bg-action-bg-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <span>Open Workspace (Preview)</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          )}
          <Link
            to={`/assessments/${assessment.id}/results`}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-line bg-panel px-4 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <BarChart3 size={14} aria-hidden="true" />
            <span>View Results</span>
          </Link>
        </div>
      </section>

      {/* Key metadata strip */}
      <dl className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-panel p-4">
          <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Estimated duration
          </dt>
          <dd className="mt-1 font-display text-base font-semibold text-ink-primary">
            {assessment.estimatedMinutes !== null
              ? `${assessment.estimatedMinutes} min`
              : "TBD"}
          </dd>
        </div>
        <div className="bg-panel p-4">
          <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Tasks / questions
          </dt>
          <dd className="mt-1 font-display text-base font-semibold text-ink-primary">
            {assessment.questionCount}
          </dd>
        </div>
        <div className="bg-panel p-4">
          <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Supported languages
          </dt>
          <dd className="mt-1 text-sm font-medium text-ink-body">
            {assessment.supportedLanguages.length > 0
              ? assessment.supportedLanguages
                  .map(getAssessmentLanguageLabel)
                  .join(", ")
              : "Conceptual (no code)"}
          </dd>
        </div>
        <div className="bg-panel p-4">
          <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Difficulty
          </dt>
          <dd className="mt-1 text-sm font-medium capitalize text-ink-body">
            {assessment.difficulty}
          </dd>
        </div>
      </dl>

      {/* Instructions, objectives, rules, resources */}
      <div className="rounded-lg border border-line bg-panel p-6">
        <AssessmentInstructions assessment={assessment} />
      </div>

      {/* Documented backend dependency disclosure */}
      <section
        aria-label="Backend integration dependencies"
        className="rounded-lg border border-line bg-canvas p-4 text-xs text-ink-muted"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-primary">
          Documented backend contracts (not yet connected)
        </p>
        <ul className="mt-2 flex flex-wrap gap-2 font-mono text-[11px]">
          {assessment.backendDependencies.map((endpoint) => (
            <li
              key={endpoint}
              className="rounded border border-line bg-panel px-2 py-0.5 text-ink-body"
            >
              {endpoint}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
