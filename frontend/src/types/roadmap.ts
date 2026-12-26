/**
 * Strict TypeScript models for Milestone 8 Module 1 — Roadmap (/roadmap).
 */

export type JourneyStageId = "discover" | "develop" | "demonstrate" | "rise";

export type RoadmapMilestoneStatus =
  | "not_started"
  | "in_progress"
  | "completed"
  | "blocked"
  | "upcoming";

export interface RoadmapStageSummary {
  id: JourneyStageId;
  order: number;
  title: string;
  description: string;
  objectives: readonly string[];
  relevantModules: readonly { label: string; to: string }[];
  milestoneIds: readonly string[];
  completionLabel: string | null;
  isCurrent: boolean;
}

export interface RoadmapMilestone {
  id: string;
  stageId: JourneyStageId;
  order: number;
  title: string;
  description: string;
  domainLabel: string;
  prerequisites: readonly string[];
  requirements: readonly string[];
  expectedOutcome: string;
  associatedSkills: readonly { label: string; to: string }[];
  status: RoadmapMilestoneStatus;
  learningLink: { label: string; to: string };
  assessmentLink: { label: string; to: string };
  blockedReason?: string;
  isIllustrative: boolean;
}

export type RoadmapLoadStatus =
  | "unavailable"
  | "loading"
  | "error"
  | "available"
  | "no_milestones";

export interface RoadmapSnapshot {
  status: RoadmapLoadStatus;
  summary: string;
  currentStageId: JourneyStageId | null;
  stages: readonly RoadmapStageSummary[];
  milestones: readonly RoadmapMilestone[];
  isIllustrative: boolean;
  errorMessage?: string;
}
