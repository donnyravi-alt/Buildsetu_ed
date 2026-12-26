/**
 * Strict TypeScript domain models for ASCENDARY Milestone 7 — Skill Intelligence Centre.
 *
 * Honesty & Backend Boundary Invariants:
 * - Student competency levels, gap severities, readiness percentages, and recommendations
 *   are nullable / union-gated and default to unassessed / unavailable until backend
 *   apis (/api/v1/readiness, /api/v1/gaps, /api/v1/learning/recommendations) return data.
 * - Client-side demonstration fixtures carry explicit `isIllustrative: true` flags and
 *   never fabricate placement probabilities, salary claims, or rankings.
 */

export type SkillCategoryId =
  | "programming"
  | "dsa"
  | "databases"
  | "cs_fundamentals"
  | "problem_solving"
  | "communication_professional";

export interface SkillCategoryMeta {
  id: SkillCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  /** True for core MVP assessed domains (Python, DSA, DBMS, SQL). */
  inMvpAssessmentScope: boolean;
}

export type SkillCompetencyStatus =
  | "not_assessed"
  | "developing"
  | "proficient"
  | "strong";

export interface SkillCompetencySnapshot {
  status: SkillCompetencyStatus;
  label: string;
  score: number | null;
  maxScore: number | null;
  evidenceSource: string | null;
  isIllustrative: boolean;
}

export interface SkillResourceLink {
  label: string;
  description: string;
  to: string;
}

export interface SkillNode {
  id: string;
  name: string;
  shortName: string;
  categoryId: SkillCategoryId;
  description: string;
  mvpDomainTag?: "Python" | "DSA" | "DBMS" | "SQL";
  competencies: readonly string[];
  learningObjectives: readonly string[];
  prerequisiteSkillIds: readonly string[];
  relatedSkillIds: readonly string[];
  learningLinks: readonly SkillResourceLink[];
  assessmentLinks: readonly SkillResourceLink[];
  /** Null or "not_assessed" unless supplied by verified backend readiness/gap APIs. */
  competency: SkillCompetencySnapshot;
}

export type SkillGapSeverity = "high" | "medium" | "low";

export interface SkillGapItem {
  id: string;
  topicId: string;
  skillId: string;
  skillName: string;
  categoryLabel: string;
  severity: SkillGapSeverity;
  priorityRank: number;
  currentScore: number;
  targetScore: number;
  deficit: number;
  rationale: string;
  learningLinks: readonly SkillResourceLink[];
  assessmentLinks: readonly SkillResourceLink[];
  nextSteps: readonly string[];
  isIllustrative: boolean;
}

export type GapAnalysisStatus =
  | "no_profile"
  | "analysis_pending"
  | "analysis_available"
  | "analysis_failed"
  | "no_gaps"
  | "insufficient_info";

export interface SkillGapAnalysisSnapshot {
  status: GapAnalysisStatus;
  scoringVersion: string | null;
  summary: string;
  isIllustrative: boolean;
  gaps: readonly SkillGapItem[];
  insufficientDetails?: readonly string[];
  errorDetail?: string;
}

export type ReadinessStatus =
  | "unavailable"
  | "pending"
  | "available"
  | "error";

export interface DomainReadinessItem {
  domain: "Python" | "DSA" | "DBMS" | "SQL";
  latestScore: number | null;
  bestScore: number | null;
  statusLabel: string;
  coverageLabel: string;
}

export interface ReadinessSnapshot {
  status: ReadinessStatus;
  summary: string;
  isIllustrative: boolean;
  overallLatestScore: number | null;
  overallBestScore: number | null;
  domainBreakdown: readonly DomainReadinessItem[];
  competencyCoverage: {
    assessedSkills: number;
    totalMvpSkills: number;
  } | null;
  strengthAreas: readonly string[];
  developmentAreas: readonly string[];
  supportingEvidence: readonly string[];
  unassessedAreas: readonly string[];
  recommendedNextActions: readonly { label: string; to: string; note: string }[];
  errorDetail?: string;
}

export type RecommendationsStatus =
  | "unavailable"
  | "pending"
  | "available"
  | "error";

export interface DevelopmentRecommendationItem {
  id: string;
  skillId: string;
  skillName: string;
  title: string;
  reason: string;
  priorityRank: number;
  priorityLabel: "High priority" | "Medium priority" | "Foundational";
  learningRoute: SkillResourceLink;
  assessmentRoute: SkillResourceLink;
  isIllustrative: boolean;
}

export interface RecommendationsSnapshot {
  status: RecommendationsStatus;
  summary: string;
  isIllustrative: boolean;
  items: readonly DevelopmentRecommendationItem[];
  errorDetail?: string;
}

export type IntelligenceOverviewLoadStatus = "ready" | "loading" | "error";

export interface IntelligenceProfileSummary {
  hasDiagnosticEvidence: boolean;
  statusLabel: string;
  summary: string;
  assessedSkillCount: number;
  catalogSkillCount: number;
  strengths: readonly string[];
  improvementAreas: readonly string[];
  isIllustrative: boolean;
}

export interface IntelligenceSnapshot {
  status: IntelligenceOverviewLoadStatus;
  errorMessage?: string;
  categories: readonly SkillCategoryMeta[];
  skills: readonly SkillNode[];
  profile: IntelligenceProfileSummary;
  gaps: SkillGapAnalysisSnapshot;
  readiness: ReadinessSnapshot;
  recommendations: RecommendationsSnapshot;
}
