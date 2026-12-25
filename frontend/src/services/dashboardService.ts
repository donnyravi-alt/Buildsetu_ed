import { INITIAL_SKILL_DOMAINS } from "../features/dashboard/navigation";
import type {
  JourneyStageSnapshot,
  StudentDashboardData,
  StudentDashboardState,
} from "../types/dashboard";

const DEFAULT_JOURNEY_STAGES: readonly JourneyStageSnapshot[] = [
  {
    id: "discover",
    order: "01",
    label: "Discover",
    purpose: "Identify specific topic gaps across Python, DSA, DBMS, and SQL.",
    status: "not_started",
    to: "/intelligence",
    ctaLabel: "Skill Intelligence",
  },
  {
    id: "develop",
    order: "02",
    label: "Develop",
    purpose: "Build understanding through structured lessons and focused practice.",
    status: "not_started",
    to: "/learning",
    ctaLabel: "Learning",
  },
  {
    id: "demonstrate",
    order: "03",
    label: "Demonstrate",
    purpose: "Verify practical coding and SQL ability through deterministic checks.",
    status: "not_started",
    to: "/assessments",
    ctaLabel: "Assessments",
  },
  {
    id: "rise",
    order: "04",
    label: "Rise",
    purpose: "Follow structured milestones and understand your readiness next steps.",
    status: "not_started",
    to: "/roadmap",
    ctaLabel: "Roadmap",
  },
];

/**
 * Returns the honest unpopulated dashboard shape while backend APIs remain unimplemented.
 * Future integration targets ONLY approved contracts in docs/architecture/api-contracts.md:
 * - GET /api/v1/readiness (assessmentSummary + per-domain scores)
 * - GET /api/v1/gaps (Skill Intelligence signals)
 * - GET /api/v1/learning/recommendations (nextStep)
 * - GET /api/v1/diagnostics/attempts/{id} & /api/v1/submissions/{id} (activity snapshots)
 *
 * No network calls, fake records, or browser storage writes occur here.
 */
export function createEmptyStudentDashboardData(): StudentDashboardData {
  return {
    journeyStages: DEFAULT_JOURNEY_STAGES,
    nextStep: null,
    assessmentSummary: null,
    skillDomains: INITIAL_SKILL_DOMAINS.map((domain) => ({
      id: domain.id,
      name: domain.name,
      focus: domain.focus,
      status: "not_assessed",
      latestScore: null,
      bestScore: null,
    })),
    recentActivity: [],
    milestones: [],
  };
}

export function getInitialStudentDashboardState(): StudentDashboardState {
  return {
    status: "empty",
    data: createEmptyStudentDashboardData(),
  };
}
