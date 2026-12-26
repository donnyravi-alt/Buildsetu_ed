/**
 * Strict TypeScript domain models for ASCENDARY Milestone 6 — Assessment Workspace.
 *
 * Security & Honesty Invariants:
 * - Hidden test case inputs and expected outputs are structurally absent from these types;
 *   only `hiddenTestCount` metadata may exist client-side.
 * - Real student scores, pass/fail outcomes, and submission timestamps are never fabricated.
 */

export type AssessmentCategoryId =
  | "programming"
  | "dsa"
  | "dbms"
  | "sql"
  | "general_technical";

export interface AssessmentCategoryMeta {
  id: AssessmentCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export type AssessmentDifficulty = "foundational" | "intermediate" | "advanced";

export type AssessmentAvailability =
  | "available"
  | "upcoming"
  | "completed"
  | "unavailable";

export type AssessmentStatusKind =
  | "not_started"
  | "preview_only"
  | "in_progress"
  | "completed"
  | "upcoming"
  | "unavailable";

export type AssessmentLanguageId = "python" | "sql";

export interface AssessmentResourceLink {
  label: string;
  description: string;
  to: string;
}

export type ProblemContentBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "code";
      language: "python" | "sql";
      filename?: string;
      caption?: string;
      code: string;
    }
  | {
      type: "table";
      caption?: string;
      headers: readonly string[];
      rows: readonly (readonly string[])[];
    };

export interface ProblemExample {
  id: string;
  label: string;
  input: string;
  output: string;
  explanation?: string;
}

/**
 * Sample (public) test case only. Hidden test cases must never exist in client fixtures.
 */
export interface SampleTestCase {
  id: string;
  label: string;
  input: string;
  expectedOutput: string;
  explanation?: string;
}

export type AssessmentProblemType = "coding" | "sql" | "mcq";

export interface AssessmentProblem {
  id: string;
  order: number;
  title: string;
  type: AssessmentProblemType;
  prompt: string;
  contentBlocks?: readonly ProblemContentBlock[];
  inputFormat: string;
  outputFormat: string;
  constraints: readonly string[];
  examples: readonly ProblemExample[];
  supportedLanguages: readonly AssessmentLanguageId[];
  starterCode: Partial<Record<AssessmentLanguageId, string>>;
  sampleTestCases: readonly SampleTestCase[];
  /** Count metadata only — actual hidden inputs/expected outputs are never sent to the browser. */
  hiddenTestCount: number;
  learningLinks: readonly { label: string; to: string }[];
}

export interface AssessmentDefinition {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  categoryId: AssessmentCategoryId;
  difficulty: AssessmentDifficulty;
  estimatedMinutes: number | null;
  questionCount: number;
  supportedLanguages: readonly AssessmentLanguageId[];
  availability: AssessmentAvailability;
  status: AssessmentStatusKind;
  /** True for client-side layout demo records until backend APIs populate assessments. */
  isIllustrative: boolean;
  objectives: readonly string[];
  evaluatedSkills: readonly string[];
  instructions: readonly string[];
  resources: readonly AssessmentResourceLink[];
  submissionRequirements: readonly string[];
  rules: readonly string[];
  releaseNote?: string;
  unavailableReason?: string;
  problems: readonly AssessmentProblem[];
  learningLinks: readonly { label: string; to: string }[];
  backendDependencies: readonly string[];
}

export type ExecutionFeedbackStatus =
  | "passed"
  | "failed"
  | "compilation_error"
  | "runtime_error"
  | "time_limit_exceeded"
  | "memory_limit_exceeded"
  | "execution_unavailable"
  | "pending_execution";

export interface ExecutionFeedbackState {
  status: ExecutionFeedbackStatus;
  title: string;
  summary: string;
  isIllustrative?: boolean;
  passedCount?: number;
  totalCount?: number;
  stdout?: string;
  stderr?: string;
  durationMs?: number;
  jobId?: string;
  /** Optional non-authoritative AI hint; never overrides deterministic grading. */
  hint?: string;
  overrideGrade?: false;
}

export type SubmissionStatusKind =
  | "idle"
  | "confirming"
  | "submitting"
  | "unavailable"
  | "error"
  | "submitted_pending";

export interface SubmissionState {
  status: SubmissionStatusKind;
  message: string;
  jobId?: string;
}

export type AssessmentResultsStateKind =
  | "available"
  | "evaluation_pending"
  | "evaluation_failed"
  | "no_results"
  | "results_unavailable";

export interface SkillPerformanceItem {
  skill: string;
  statusLabel: string;
  score?: number;
  maxScore?: number;
  note?: string;
}

export interface AssessmentResultSnapshot {
  assessmentId: string;
  assessmentTitle: string;
  state: AssessmentResultsStateKind;
  submissionDate: string | null;
  evaluationStatusLabel: string;
  isIllustrative: boolean;
  /** Populated strictly when real backend evaluation (or an explicit demo test fixture) provides it. */
  overallScore?: number;
  maxScore?: number;
  passedTests?: number;
  totalTests?: number;
  skillBreakdown?: readonly SkillPerformanceItem[];
  feedback?: readonly string[];
  improvementAreas?: readonly string[];
  learningLinks?: readonly { label: string; to: string }[];
  message?: string;
  errorDetail?: string;
}

export type AssessmentOverviewLoadStatus = "ready" | "loading" | "error" | "empty";

export interface AssessmentOverviewState {
  status: AssessmentOverviewLoadStatus;
  assessments: readonly AssessmentDefinition[];
  errorMessage?: string;
}
