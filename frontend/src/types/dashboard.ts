import type { WorkspaceRoutePath } from "../features/dashboard/navigation";

export type JourneyStageId = "discover" | "develop" | "demonstrate" | "rise";
export type JourneyStageStatus = "not_started" | "in_progress" | "completed";
export type DomainSkillStatus = "not_assessed" | "in_progress" | "assessed";

export interface JourneyStageSnapshot {
  id: JourneyStageId;
  order: "01" | "02" | "03" | "04";
  label: string;
  purpose: string;
  status: JourneyStageStatus;
  to: WorkspaceRoutePath;
  ctaLabel: string;
}

export interface DashboardNextStep {
  id: string;
  kind:
    | "continue_module"
    | "resume_practice"
    | "review_gap"
    | "start_assessment";
  title: string;
  description: string;
  actionLabel: string;
  to: WorkspaceRoutePath;
}

export interface DashboardAssessmentSummary {
  /** Populated from GET /api/v1/readiness once backend APIs exist. */
  latestScore: number | null;
  bestScore: number | null;
  attemptsCount: number | null;
  lastAttemptLabel: string | null;
}

export interface DomainSkillSnapshot {
  id: "python" | "dsa" | "dbms" | "sql";
  name: string;
  focus: string;
  status: DomainSkillStatus;
  /** Mirrors GET /api/v1/readiness per-skill slots; null until assessed. */
  latestScore: number | null;
  bestScore: number | null;
}

export interface RecentActivityItem {
  id: string;
  type:
    | "module_opened"
    | "topic_practiced"
    | "lesson_completed"
    | "assessment_attempt";
  title: string;
  context: string;
  timestampLabel: string;
  to?: WorkspaceRoutePath;
}

export interface ProgressMilestoneItem {
  id: string;
  title: string;
  detail: string;
  status: "locked" | "in_progress" | "verified";
}

export interface StudentDashboardData {
  journeyStages: readonly JourneyStageSnapshot[];
  nextStep: DashboardNextStep | null;
  assessmentSummary: DashboardAssessmentSummary | null;
  skillDomains: readonly DomainSkillSnapshot[];
  recentActivity: readonly RecentActivityItem[];
  milestones: readonly ProgressMilestoneItem[];
}

export type StudentDashboardStatus = "loading" | "empty" | "ready" | "error";

export interface StudentDashboardState {
  status: StudentDashboardStatus;
  data: StudentDashboardData;
  errorMessage?: string;
}
