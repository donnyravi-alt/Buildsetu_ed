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
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-white/85 px-3 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-sand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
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
            ? "border-forest/25 bg-sand/30"
            : assessment.availability === "completed"
              ? "border-sage/50 bg-sage/15"
              : "border-border bg-ivory"
        }`}
      >
        <div className="max-w-2xl space-y-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-forest-deep">
            {assessment.availability === "available"
              ? "Preview flow available · no backend attempt created"
              : assessment.availability === "upcoming"
                ? "Upcoming assessment"
                : assessment.availability === "completed"
                  ? "Completed assessment"
                  : "Currently unavailable"}
          </p>
          <p className="text-xs leading-relaxed text-graphite/90">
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
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-forest px-4 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              <span>Open Workspace (Preview)</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          )}
          <Link
            to={`/assessments/${assessment.id}/results`}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-white/85 px-4 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-sand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            <BarChart3 size={14} aria-hidden="true" />
            <span>View Results</span>
          </Link>
        </div>
      </section>

      {/* Key metadata strip */}
      <dl className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white/85 p-4">
          <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Estimated duration
          </dt>
          <dd className="mt-1 font-display text-base font-semibold text-forest">
            {assessment.estimatedMinutes !== null
              ? `${assessment.estimatedMinutes} min`
              : "TBD"}
          </dd>
        </div>
        <div className="bg-white/85 p-4">
          <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Tasks / questions
          </dt>
          <dd className="mt-1 font-display text-base font-semibold text-forest">
            {assessment.questionCount}
          </dd>
        </div>
        <div className="bg-white/85 p-4">
          <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Supported languages
          </dt>
          <dd className="mt-1 text-sm font-medium text-graphite">
            {assessment.supportedLanguages.length > 0
              ? assessment.supportedLanguages
                  .map(getAssessmentLanguageLabel)
                  .join(", ")
              : "Conceptual (no code)"}
          </dd>
        </div>
        <div className="bg-white/85 p-4">
          <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Difficulty
          </dt>
          <dd className="mt-1 text-sm font-medium capitalize text-graphite">
            {assessment.difficulty}
          </dd>
        </div>
      </dl>

      {/* Instructions, objectives, rules, resources */}
      <div className="rounded-lg border border-border bg-white/85 p-6">
        <AssessmentInstructions assessment={assessment} />
      </div>

      {/* Documented backend dependency disclosure */}
      <section
        aria-label="Backend integration dependencies"
        className="rounded-lg border border-border bg-ivory/80 p-4 text-xs text-muted"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-forest-deep">
          Documented backend contracts (not yet connected)
        </p>
        <ul className="mt-2 flex flex-wrap gap-2 font-mono text-[11px]">
          {assessment.backendDependencies.map((endpoint) => (
            <li
              key={endpoint}
              className="rounded border border-border bg-white/80 px-2 py-0.5 text-graphite/85"
            >
              {endpoint}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
