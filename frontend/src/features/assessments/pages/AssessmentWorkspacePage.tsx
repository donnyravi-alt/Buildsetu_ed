import { ArrowLeft, BarChart3, ChevronDown, ChevronUp, Clock } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  IS_EXECUTION_BACKEND_CONNECTED,
  getAssessmentById,
  getDefaultExecutionFeedback,
  getDefaultSubmissionState,
  requestCodeExecution,
  submitAssessmentAttempt,
} from "../../../services/assessmentService";
import type {
  AssessmentLanguageId,
  ExecutionFeedbackState,
  SubmissionState,
} from "../../../types/assessment";
import { AssessmentBreadcrumb } from "../components/AssessmentBreadcrumb";
import { AssessmentInstructions } from "../components/AssessmentInstructions";
import { AssessmentNotFound } from "../components/AssessmentNotFound";
import { AssessmentStatus } from "../components/AssessmentStatus";
import { CodeEditor } from "../components/CodeEditor";
import { ExecutionFeedback } from "../components/ExecutionFeedback";
import { ProblemNavigation } from "../components/ProblemNavigation";
import { ProblemStatement } from "../components/ProblemStatement";
import { SubmissionControls } from "../components/SubmissionControls";
import { TestCasePanel } from "../components/TestCasePanel";

export interface AssessmentWorkspacePageProps {
  /** Optional dependency injection strictly for testing connected/error/demo execution flows. */
  executionConnected?: boolean;
  initialFeedback?: ExecutionFeedbackState;
  initialSubmissionState?: SubmissionState;
  onRunCodeOverride?: (payload: {
    assessmentId: string;
    problemId: string;
    language: AssessmentLanguageId;
    code: string;
  }) => Promise<ExecutionFeedbackState>;
  onSubmitOverride?: (payload: {
    assessmentId: string;
    answers: Record<string, { language: AssessmentLanguageId; code: string }>;
  }) => Promise<SubmissionState>;
}

/**
 * Split-pane interactive Assessment Workspace mounted at /assessments/:assessmentId/workspace.
 * Memory-only editor buffer (never persisted to localStorage/sessionStorage).
 * Never executes arbitrary submitted code in the browser.
 */
export function AssessmentWorkspacePage({
  executionConnected = IS_EXECUTION_BACKEND_CONNECTED,
  initialFeedback,
  initialSubmissionState,
  onRunCodeOverride,
  onSubmitOverride,
}: AssessmentWorkspacePageProps) {
  const { assessmentId } = useParams<{ assessmentId: string }>();
  const assessment = getAssessmentById(assessmentId);

  const [activeProblemId, setActiveProblemId] = useState<string>(
    assessment?.problems[0]?.id ?? ""
  );
  const [showInstructions, setShowInstructions] = useState(false);
  const [languageByProblem, setLanguageByProblem] = useState<
    Record<string, AssessmentLanguageId>
  >({});
  const [codeByKey, setCodeByKey] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<ExecutionFeedbackState>(
    initialFeedback ?? getDefaultExecutionFeedback()
  );
  const [submissionState, setSubmissionState] = useState<SubmissionState>(
    initialSubmissionState ?? getDefaultSubmissionState()
  );
  const [busy, setBusy] = useState(false);

  if (!assessment) {
    return (
      <AssessmentNotFound
        title="Assessment not found"
        description="Cannot open a workspace for an unknown assessment identifier."
      />
    );
  }

  if (assessment.problems.length === 0) {
    return (
      <div className="space-y-6">
        <AssessmentBreadcrumb
          items={[
            { label: "Assessments", to: "/assessments" },
            { label: assessment.title, to: `/assessments/${assessment.id}` },
            { label: "Workspace" },
          ]}
        />
        <AssessmentNotFound
          title="Workspace not yet available"
          description={
            assessment.unavailableReason ??
            assessment.releaseNote ??
            "No published interactive problems exist for this assessment yet."
          }
          backLabel="Back to Assessment Details"
          backTo={`/assessments/${assessment.id}`}
        />
      </div>
    );
  }

  const activeProblem =
    assessment.problems.find((p) => p.id === activeProblemId) ??
    assessment.problems[0];

  const defaultLang: AssessmentLanguageId =
    activeProblem.supportedLanguages[0] ?? "python";
  const selectedLanguage =
    languageByProblem[activeProblem.id] ?? defaultLang;
  const bufferKey = `${activeProblem.id}:${selectedLanguage}`;
  const starterCode = activeProblem.starterCode[selectedLanguage] ?? "";
  const currentCode =
    codeByKey[bufferKey] !== undefined ? codeByKey[bufferKey] : starterCode;

  const handleCodeChange = (nextValue: string) => {
    setCodeByKey((prev) => ({ ...prev, [bufferKey]: nextValue }));
  };

  const handleLanguageChange = (nextLanguage: AssessmentLanguageId) => {
    setLanguageByProblem((prev) => ({
      ...prev,
      [activeProblem.id]: nextLanguage,
    }));
  };

  const handleRunCode = async () => {
    setBusy(true);
    try {
      const result = onRunCodeOverride
        ? await onRunCodeOverride({
            assessmentId: assessment.id,
            problemId: activeProblem.id,
            language: selectedLanguage,
            code: currentCode,
          })
        : await requestCodeExecution(
            assessment.id,
            activeProblem.id,
            selectedLanguage,
            currentCode
          );
      setFeedback(result);
    } catch {
      setFeedback({
        status: "execution_unavailable",
        title: "Execution request failed",
        summary: "Could not reach the execution backend. Please try again later.",
        isIllustrative: false,
      });
    } finally {
      setBusy(false);
    }
  };

  const handleConfirmSubmit = async () => {
    setBusy(true);
    try {
      const answers: Record<
        string,
        { language: AssessmentLanguageId; code: string }
      > = {};
      for (const prob of assessment.problems) {
        const lang =
          languageByProblem[prob.id] ?? prob.supportedLanguages[0] ?? "python";
        const key = `${prob.id}:${lang}`;
        answers[prob.id] = {
          language: lang,
          code:
            codeByKey[key] !== undefined
              ? codeByKey[key]
              : prob.starterCode[lang] ?? "",
        };
      }

      const result = onSubmitOverride
        ? await onSubmitOverride({ assessmentId: assessment.id, answers })
        : await submitAssessmentAttempt(assessment.id, answers);
      setSubmissionState(result);
    } catch {
      setSubmissionState({
        status: "error",
        message: "Submission request failed before reaching the backend.",
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <AssessmentBreadcrumb
        items={[
          { label: "Assessments", to: "/assessments" },
          { label: assessment.title, to: `/assessments/${assessment.id}` },
          { label: "Workspace" },
        ]}
      />

      {/* Assessment Workspace Header */}
      <header className="flex flex-col gap-3 rounded-lg border border-border bg-white/85 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-xl font-semibold tracking-tight text-forest sm:text-2xl">
              {assessment.title}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <AssessmentStatus
              availability={assessment.availability}
              status={assessment.status}
              difficulty={assessment.difficulty}
              isIllustrative={assessment.isIllustrative}
            />
            {assessment.estimatedMinutes !== null && (
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted">
                <Clock size={12} aria-hidden="true" />
                <span>{assessment.estimatedMinutes} min target</span>
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-expanded={showInstructions}
            onClick={() => setShowInstructions((prev) => !prev)}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-border bg-ivory px-3 text-xs font-medium text-forest transition-colors hover:border-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            <span>Instructions</span>
            {showInstructions ? (
              <ChevronUp size={13} aria-hidden="true" />
            ) : (
              <ChevronDown size={13} aria-hidden="true" />
            )}
          </button>
          <Link
            to={`/assessments/${assessment.id}`}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-border bg-ivory px-3 text-xs font-medium text-forest transition-colors hover:border-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Details</span>
          </Link>
          <Link
            to={`/assessments/${assessment.id}/results`}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-border bg-ivory px-3 text-xs font-medium text-forest transition-colors hover:border-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            <BarChart3 size={13} aria-hidden="true" />
            <span>Results</span>
          </Link>
        </div>
      </header>

      {showInstructions && (
        <section
          aria-label="Assessment instructions"
          className="rounded-lg border border-border bg-sand/25 p-5"
        >
          <AssessmentInstructions assessment={assessment} compact />
        </section>
      )}

      <ProblemNavigation
        problems={assessment.problems}
        activeProblemId={activeProblem.id}
        onSelectProblem={setActiveProblemId}
      />

      {/* Responsive split pane: problem statement | editor + test cases + feedback + submit */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-6">
          <ProblemStatement problem={activeProblem} />
        </div>

        <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
          <CodeEditor
            value={currentCode}
            onChange={handleCodeChange}
            language={selectedLanguage}
            supportedLanguages={activeProblem.supportedLanguages}
            onLanguageChange={handleLanguageChange}
            starterCode={starterCode}
            unavailableMessage={
              activeProblem.supportedLanguages.length === 0
                ? "This problem does not require code editing."
                : undefined
            }
          />

          <SubmissionControls
            executionConnected={executionConnected}
            submissionState={submissionState}
            onRunCode={() => void handleRunCode()}
            onConfirmSubmit={() => void handleConfirmSubmit()}
            isBusy={busy}
          />

          <ExecutionFeedback feedback={feedback} />

          <TestCasePanel
            sampleTestCases={activeProblem.sampleTestCases}
            hiddenTestCount={activeProblem.hiddenTestCount}
          />
        </div>
      </div>
    </div>
  );
}
