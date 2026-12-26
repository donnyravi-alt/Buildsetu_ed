/**
 * Strict TypeScript models for Milestone 8 Module 2 — Progress (/progress).
 */

export type ProgressLoadStatus =
  | "no_activity"
  | "no_learning_progress"
  | "no_assessment_history"
  | "unavailable"
  | "loading"
  | "error"
  | "available";

export type ActivityEventType =
  | "lesson_completed"
  | "assessment_submitted"
  | "assessment_evaluated"
  | "skill_verified"
  | "milestone_completed";

export type ActivityCategoryFilter = "Python" | "DSA" | "DBMS" | "SQL" | "General";

export interface LearningDomainProgressItem {
  domain: "Python" | "DSA" | "DBMS" | "SQL";
  modulesCompleted: number | null;
  modulesTotal: number;
  lessonsCompleted: number | null;
  lessonsTotal: number;
  statusLabel: string;
  continueTo: string;
}

export interface AssessmentHistoryItem {
  id: string;
  assessmentId: string;
  assessmentTitle: string;
  attemptDate: string;
  evaluationStatus: "Pending" | "Evaluated" | "Failed";
  score: number | null;
  maxScore: number | null;
  resultsTo: string;
}

export interface ActivityTimelineEvent {
  id: string;
  type: ActivityEventType;
  category: ActivityCategoryFilter;
  title: string;
  detail: string;
  occurredAt: string;
  dateBucket: "7d" | "30d" | "all";
  to?: string;
  isIllustrative: boolean;
}

export interface ProgressSnapshot {
  status: ProgressLoadStatus;
  summary: string;
  isIllustrative: boolean;
  overallSummaryLabel: string | null;
  learningProgress: readonly LearningDomainProgressItem[];
  skillProgress: {
    verifiedCount: number | null;
    summaryLabel: string;
    recentChanges: readonly string[];
  };
  assessmentHistory: readonly AssessmentHistoryItem[];
  milestonesCompletedLabel: string;
  timelineEvents: readonly ActivityTimelineEvent[];
  errorMessage?: string;
}
