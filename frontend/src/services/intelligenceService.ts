import type {
  IntelligenceSnapshot,
  ReadinessSnapshot,
  RecommendationsSnapshot,
  SkillCategoryId,
  SkillCategoryMeta,
  SkillGapAnalysisSnapshot,
  SkillNode,
} from "../types/intelligence";
import {
  SKILL_CATALOG,
  SKILL_CATEGORIES,
} from "./intelligenceFixtures";

/**
 * Approved backend & internal AI/ML contracts from docs/architecture/api-contracts.md (ADR-0002).
 * Strictly documented integration targets — never invent unapproved endpoints.
 */
export const INTELLIGENCE_API_CONTRACTS = {
  readiness: "GET /api/v1/readiness",
  gaps: "GET /api/v1/gaps",
  recommendations: "GET /api/v1/learning/recommendations",
  updateRecommendation: "PATCH /api/v1/learning/recommendations/{id}",
  questions: "GET /api/v1/questions",
  diagnostics: "POST /api/v1/diagnostics/attempts",
  internalDiagnoseNote: "Backend deterministic rubric (AI service internal POST /v1/diagnose, override_grade: false)",
} as const;

export const IS_INTELLIGENCE_BACKEND_CONNECTED = false;

export function getSkillCategories(): readonly SkillCategoryMeta[] {
  return SKILL_CATEGORIES;
}

export function getSkillCategoryById(
  categoryId: SkillCategoryId
): SkillCategoryMeta | undefined {
  return SKILL_CATEGORIES.find((cat) => cat.id === categoryId);
}

export function getAllSkills(): readonly SkillNode[] {
  return SKILL_CATALOG;
}

export function getSkillById(skillId: string | undefined): SkillNode | undefined {
  if (!skillId) return undefined;
  return SKILL_CATALOG.find((skill) => skill.id === skillId);
}

export function getInitialGapsState(): SkillGapAnalysisSnapshot {
  return {
    status: "no_profile",
    scoringVersion: null,
    summary: `No skill gap profile exists yet. Complete a future diagnostic via ${INTELLIGENCE_API_CONTRACTS.diagnostics} so ${INTELLIGENCE_API_CONTRACTS.gaps} can compute deterministic topic deficits.`,
    isIllustrative: false,
    gaps: [],
  };
}

export function getInitialReadinessState(): ReadinessSnapshot {
  return {
    status: "unavailable",
    summary: `Overall and skill-wise readiness require verified backend evaluation data (${INTELLIGENCE_API_CONTRACTS.readiness}). No placement probabilities or scores are fabricated.`,
    isIllustrative: false,
    overallLatestScore: null,
    overallBestScore: null,
    domainBreakdown: [
      {
        domain: "Python",
        latestScore: null,
        bestScore: null,
        statusLabel: "Not assessed",
        coverageLabel: "No submitted attempts",
      },
      {
        domain: "DSA",
        latestScore: null,
        bestScore: null,
        statusLabel: "Not assessed",
        coverageLabel: "No submitted attempts",
      },
      {
        domain: "DBMS",
        latestScore: null,
        bestScore: null,
        statusLabel: "Not assessed",
        coverageLabel: "No submitted attempts",
      },
      {
        domain: "SQL",
        latestScore: null,
        bestScore: null,
        statusLabel: "Not assessed",
        coverageLabel: "No submitted attempts",
      },
    ],
    competencyCoverage: {
      assessedSkills: 0,
      totalMvpSkills: SKILL_CATALOG.filter((s) => Boolean(s.mvpDomainTag)).length,
    },
    strengthAreas: [],
    developmentAreas: [],
    supportingEvidence: [],
    unassessedAreas: [
      "Python — no diagnostic or practical submission recorded.",
      "Data Structures & Algorithms — no submission recorded.",
      "DBMS — no diagnostic MCQ snapshot recorded.",
      "SQL — no deterministic query evaluation recorded.",
    ],
    recommendedNextActions: [
      {
        label: "Browse Assessments Catalog",
        to: "/assessments",
        note: "Inspect upcoming diagnostics and preview practical challenges.",
      },
      {
        label: "Study in Learning Workspace",
        to: "/learning",
        note: "Read structured Python and SQL lessons while backend tracking connects.",
      },
    ],
  };
}

export function getInitialRecommendationsState(): RecommendationsSnapshot {
  return {
    status: "unavailable",
    summary: `Personalized development recommendations are not active yet (${INTELLIGENCE_API_CONTRACTS.recommendations}). No AI model or heuristic ranking is running in the browser.`,
    isIllustrative: false,
    items: [],
  };
}

/**
 * Honest default snapshot for /intelligence overview.
 * Catalog taxonomy is browsable; student scores, readiness, gaps, and recommendations
 * remain empty / unassessed until real backend evaluation exists.
 */
export function getInitialIntelligenceSnapshot(): IntelligenceSnapshot {
  return {
    status: "ready",
    categories: SKILL_CATEGORIES,
    skills: SKILL_CATALOG,
    profile: {
      hasDiagnosticEvidence: false,
      statusLabel: "No assessment profile recorded yet",
      summary:
        "Skill taxonomy is ready to browse across 6 configurable areas. Student competency ratings will populate strictly after deterministic diagnostic and coding evaluations finish on the backend.",
      assessedSkillCount: 0,
      catalogSkillCount: SKILL_CATALOG.length,
      strengths: [],
      improvementAreas: [],
      isIllustrative: false,
    },
    gaps: getInitialGapsState(),
    readiness: getInitialReadinessState(),
    recommendations: getInitialRecommendationsState(),
  };
}
