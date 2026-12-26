import type {
  AssessmentCategoryId,
  AssessmentCategoryMeta,
  AssessmentDefinition,
  AssessmentLanguageId,
  AssessmentOverviewState,
  AssessmentProblem,
  AssessmentResultSnapshot,
  ExecutionFeedbackState,
  SubmissionState,
} from "../types/assessment";
import {
  ASSESSMENT_CATEGORIES,
  ILLUSTRATIVE_ASSESSMENTS,
} from "./assessmentFixtures";

/**
 * Approved backend API contracts from docs/architecture/api-contracts.md (ADR-0002).
 * Listed here strictly as documented integration boundaries — NOT invented endpoints.
 */
export const ASSESSMENT_API_CONTRACTS = {
  questions: "GET /api/v1/questions",
  startAttempt: "POST /api/v1/diagnostics/attempts",
  getAttempt: "GET /api/v1/diagnostics/attempts/{id}",
  submitAttempt: "POST /api/v1/diagnostics/attempts/{id}/submit",
  createSubmission: "POST /api/v1/submissions",
  getSubmission: "GET /api/v1/submissions/{id}",
  pollJob: "GET /api/v1/jobs/{id}",
  readiness: "GET /api/v1/readiness",
  gaps: "GET /api/v1/gaps",
} as const;

export const ASSESSMENT_LANGUAGE_LABELS: Record<AssessmentLanguageId, string> = {
  python: "Python 3",
  sql: "SQL (PostgreSQL)",
};

/**
 * Feature flag representing whether a real server-side execution/submission backend
 * is connected. Always `false` until FastAPI + sandbox worker integration lands.
 */
export const IS_EXECUTION_BACKEND_CONNECTED = false;

export function getAssessmentCategories(): readonly AssessmentCategoryMeta[] {
  return ASSESSMENT_CATEGORIES;
}

export function getCategoryById(
  categoryId: AssessmentCategoryId
): AssessmentCategoryMeta | undefined {
  return ASSESSMENT_CATEGORIES.find((cat) => cat.id === categoryId);
}

export function getAssessmentLanguageLabel(language: AssessmentLanguageId): string {
  return ASSESSMENT_LANGUAGE_LABELS[language];
}

export function getInitialAssessmentOverviewState(): AssessmentOverviewState {
  if (ILLUSTRATIVE_ASSESSMENTS.length === 0) {
    return { status: "empty", assessments: [] };
  }
  return {
    status: "ready",
    assessments: ILLUSTRATIVE_ASSESSMENTS,
  };
}

export function getAllAssessments(): readonly AssessmentDefinition[] {
  return ILLUSTRATIVE_ASSESSMENTS;
}

export function getAssessmentById(
  assessmentId: string | undefined
): AssessmentDefinition | undefined {
  if (!assessmentId) return undefined;
  return ILLUSTRATIVE_ASSESSMENTS.find((item) => item.id === assessmentId);
}

export function getAssessmentProblem(
  assessmentId: string | undefined,
  problemId: string | undefined
): AssessmentProblem | undefined {
  const assessment = getAssessmentById(assessmentId);
  if (!assessment || !problemId) return undefined;
  return assessment.problems.find((problem) => problem.id === problemId);
}

export function getDefaultExecutionFeedback(): ExecutionFeedbackState {
  return {
    status: "execution_unavailable",
    title: "Execution backend not connected",
    summary: `Running code requires the isolated sandbox worker (${ASSESSMENT_API_CONTRACTS.createSubmission} → ${ASSESSMENT_API_CONTRACTS.pollJob}). No arbitrary code is executed in your browser.`,
    isIllustrative: false,
  };
}

export function getDefaultSubmissionState(): SubmissionState {
  return {
    status: "unavailable",
    message: `Final submission is unavailable until ${ASSESSMENT_API_CONTRACTS.submitAttempt} and ${ASSESSMENT_API_CONTRACTS.createSubmission} are connected. Nothing is saved to browser storage.`,
  };
}

/**
 * Contract boundary for future async sandbox execution.
 * Returns an honest unavailable state without running code or inventing pass/fail outcomes.
 */
export async function requestCodeExecution(
  _assessmentId: string,
  _problemId: string,
  _language: AssessmentLanguageId,
  _code: string
): Promise<ExecutionFeedbackState> {
  void _assessmentId;
  void _problemId;
  void _language;
  void _code;
  return getDefaultExecutionFeedback();
}

/**
 * Contract boundary for future idempotent assessment submission (`Idempotency-Key` UUID).
 * Never persists fake submissions to localStorage/sessionStorage.
 */
export async function submitAssessmentAttempt(
  _assessmentId: string,
  _answers: Record<string, { language: AssessmentLanguageId; code: string }>
): Promise<SubmissionState> {
  void _assessmentId;
  void _answers;
  return getDefaultSubmissionState();
}

/**
 * Honest default results lookup.
 * Returns `no_results` for available assessments (zero attempts submitted yet)
 * and `results_unavailable` for upcoming/unavailable assessments. Never fabricates scores.
 */
export function getInitialAssessmentResults(
  assessment: AssessmentDefinition
): AssessmentResultSnapshot {
  if (
    assessment.availability === "upcoming" ||
    assessment.availability === "unavailable"
  ) {
    return {
      assessmentId: assessment.id,
      assessmentTitle: assessment.title,
      state: "results_unavailable",
      submissionDate: null,
      evaluationStatusLabel: "Results unavailable",
      isIllustrative: false,
      message:
        assessment.unavailableReason ??
        assessment.releaseNote ??
        "Evaluation results are not available for this assessment yet.",
      learningLinks: assessment.learningLinks,
    };
  }

  return {
    assessmentId: assessment.id,
    assessmentTitle: assessment.title,
    state: "no_results",
    submissionDate: null,
    evaluationStatusLabel: "No results yet",
    isIllustrative: false,
    message: `No graded attempt exists for this assessment. Once ${ASSESSMENT_API_CONTRACTS.submitAttempt} and ${ASSESSMENT_API_CONTRACTS.getSubmission} are connected, deterministic results will appear here.`,
    learningLinks: assessment.learningLinks,
  };
}
