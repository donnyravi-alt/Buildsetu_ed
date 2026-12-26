import type {
  RoadmapMilestone,
  RoadmapSnapshot,
  RoadmapStageSummary,
} from "../types/roadmap";

/**
 * Roadmap relies on GET /api/v1/gaps, GET /api/v1/learning/recommendations,
 * and GET /api/v1/readiness (docs/architecture/api-contracts.md); dedicated
 * milestone-persistence endpoints are not yet defined in api-contracts.md.
 */
export const IS_ROADMAP_BACKEND_CONNECTED = false;

export const BASELINE_STAGES: readonly RoadmapStageSummary[] = [
  {
    id: "discover",
    order: 1,
    title: "Discover",
    description:
      "Establish an evidence-backed skill baseline across Python, DSA, DBMS, and SQL.",
    objectives: [
      "Inspect core curriculum skills in Skill Intelligence.",
      "Review diagnostic prerequisites before writing solutions.",
    ],
    relevantModules: [
      { label: "Skill Intelligence Overview", to: "/intelligence" },
      { label: "Skills Directory", to: "/intelligence/skills" },
    ],
    milestoneIds: ["ms-discover-baseline"],
    completionLabel: null,
    isCurrent: false,
  },
  {
    id: "develop",
    order: 2,
    title: "Develop",
    description:
      "Study focused microlearning lessons aligned to foundational concepts and gaps.",
    objectives: [
      "Master Python guard clauses and systematic boundary debugging.",
      "Understand relational join semantics and SQL grouping order.",
    ],
    relevantModules: [
      { label: "Learning Workspace", to: "/learning" },
      { label: "Python Foundations", to: "/learning/python/py-foundations" },
      { label: "SQL Joins & Grouping", to: "/learning/sql/sql-joins-and-grouping" },
    ],
    milestoneIds: ["ms-develop-python", "ms-develop-sql"],
    completionLabel: null,
    isCurrent: false,
  },
  {
    id: "demonstrate",
    order: 3,
    title: "Demonstrate",
    description:
      "Verify practical coding and SQL accuracy inside structured assessment tasks.",
    objectives: [
      "Write deterministic Python functions handling edge inputs safely.",
      "Verify LEFT JOIN and HAVING queries against hidden server tests.",
    ],
    relevantModules: [
      { label: "Assessments Overview", to: "/assessments" },
      { label: "Python Functions Check", to: "/assessments/py-functions-check" },
      { label: "SQL Joins Practical", to: "/assessments/sql-joins-practical" },
    ],
    milestoneIds: ["ms-demonstrate-verify", "ms-demonstrate-dsa"],
    completionLabel: null,
    isCurrent: false,
  },
  {
    id: "rise",
    order: 4,
    title: "Rise",
    description:
      "Track longitudinal improvement across re-verified skills and readiness history.",
    objectives: [
      "Close priority gaps flagged in deterministic rubric reports.",
      "Build reproducible attempt history inside Progress.",
    ],
    relevantModules: [
      { label: "Progress Centre", to: "/progress" },
      { label: "Readiness Overview", to: "/intelligence/readiness" },
    ],
    milestoneIds: ["ms-rise-readiness"],
    completionLabel: null,
    isCurrent: false,
  },
];

export const BASELINE_MILESTONES: readonly RoadmapMilestone[] = [
  {
    id: "ms-discover-baseline",
    stageId: "discover",
    order: 1,
    title: "Establish Core Skill Inventory",
    description:
      "Explore Python, DSA, DBMS, and SQL competency definitions and prerequisite links.",
    domainLabel: "Cross-domain · Discover",
    prerequisites: ["None — entry milestone"],
    requirements: [
      "Inspect the Skill Intelligence directory across Python, DSA, DBMS, and SQL.",
      "Establish an initial diagnostic attempt once backend snapshots connect.",
    ],
    expectedOutcome: "Clear visibility into evaluated competencies and initial gaps.",
    associatedSkills: [
      { label: "Constraint Analysis & Decomposition", to: "/intelligence/skills/spec-decomposition" },
    ],
    status: "not_started",
    learningLink: { label: "Browse Learning Overview", to: "/learning" },
    assessmentLink: { label: "Open Assessments Catalog", to: "/assessments" },
    isIllustrative: false,
  },
  {
    id: "ms-develop-python",
    stageId: "develop",
    order: 2,
    title: "Python Control Flow & Boundary Tracing",
    description:
      "Write pure helpers with explicit return paths and validate empty, duplicate, and negative inputs.",
    domainLabel: "Python",
    prerequisites: ["Establish Core Skill Inventory"],
    requirements: [
      "Study Structuring Functions & Guard Clauses lesson.",
      "Complete edge-case tracing checklist exercises.",
    ],
    expectedOutcome: "Consistent handling of edge-case inputs in Python coding checks.",
    associatedSkills: [
      { label: "Python Functions & Control Flow", to: "/intelligence/skills/py-control-flow" },
      { label: "Python Edge-Case Tracing", to: "/intelligence/skills/py-edge-debugging" },
    ],
    status: "not_started",
    learningLink: {
      label: "Open Python Foundations Module",
      to: "/learning/python/py-foundations",
    },
    assessmentLink: {
      label: "Python Functions & Edge-Case Verification",
      to: "/assessments/py-functions-check",
    },
    isIllustrative: false,
  },
  {
    id: "ms-develop-sql",
    stageId: "develop",
    order: 3,
    title: "Relational Joins & Aggregation Order",
    description:
      "Distinguish INNER vs LEFT JOIN row preservation and apply WHERE vs HAVING accurately.",
    domainLabel: "SQL & DBMS",
    prerequisites: ["DBMS Keys, Integrity & Normalization"],
    requirements: [
      "Read INNER vs. LEFT JOIN Semantics lesson.",
      "Review WHERE, GROUP BY & HAVING execution order.",
    ],
    expectedOutcome: "Zero-row preservation and accurate grouped aggregations.",
    associatedSkills: [
      { label: "SQL Joins & Zero-Row Preservation", to: "/intelligence/skills/sql-joins" },
      { label: "SQL Grouping & HAVING Order", to: "/intelligence/skills/sql-grouping-having" },
    ],
    status: "not_started",
    learningLink: {
      label: "Open SQL Joins & Grouping Module",
      to: "/learning/sql/sql-joins-and-grouping",
    },
    assessmentLink: {
      label: "SQL Joins & Grouping Practical",
      to: "/assessments/sql-joins-practical",
    },
    isIllustrative: false,
  },
  {
    id: "ms-demonstrate-verify",
    stageId: "demonstrate",
    order: 4,
    title: "Deterministic Practical Verification",
    description:
      "Pass public and hidden server-side test checks in isolated Python and SQL sandboxes.",
    domainLabel: "Python · SQL",
    prerequisites: [
      "Python Control Flow & Boundary Tracing",
      "Relational Joins & Aggregation Order",
    ],
    requirements: [
      "Submit clean solutions via POST /api/v1/submissions.",
      "Pass all deterministic hidden evaluation checks.",
    ],
    expectedOutcome: "Verified practical score recorded in Assessment Results and Progress.",
    associatedSkills: [
      { label: "Python Functions & Control Flow", to: "/intelligence/skills/py-control-flow" },
      { label: "SQL Joins & Zero-Row Preservation", to: "/intelligence/skills/sql-joins" },
    ],
    status: "blocked",
    blockedReason: "Requires connected backend sandbox worker (POST /api/v1/submissions).",
    learningLink: { label: "Review Guard Clauses", to: "/learning/python/py-foundations/control-flow-and-functions" },
    assessmentLink: { label: "Preview Python Assessment", to: "/assessments/py-functions-check" },
    isIllustrative: false,
  },
  {
    id: "ms-demonstrate-dsa",
    stageId: "demonstrate",
    order: 5,
    title: "Arrays, Hashing & Complexity Check",
    description:
      "Apply O(n) dictionary/set lookup patterns and reason about space/time limits.",
    domainLabel: "DSA",
    prerequisites: ["Python Control Flow & Boundary Tracing"],
    requirements: ["Scheduled behind initial Python and SQL verification bank release."],
    expectedOutcome: "Verified asymptotic reasoning and array/hash fluency.",
    associatedSkills: [
      { label: "Arrays, Hashing & Lookup Structures", to: "/intelligence/skills/dsa-arrays-hashing" },
      { label: "Asymptotic Time & Space Reasoning", to: "/intelligence/skills/complexity-reasoning" },
    ],
    status: "upcoming",
    learningLink: { label: "Open DSA Domain", to: "/learning/dsa" },
    assessmentLink: { label: "View DSA Diagnostic", to: "/assessments/dsa-arrays-diagnostic" },
    isIllustrative: false,
  },
  {
    id: "ms-rise-readiness",
    stageId: "rise",
    order: 6,
    title: "Longitudinal Readiness & Gap Closure",
    description:
      "Confirm deficit reduction in Skill Intelligence and track attempt history over time.",
    domainLabel: "Readiness",
    prerequisites: ["Deterministic Practical Verification"],
    requirements: [
      "Complete initial diagnostic and follow-up verification checks.",
      "Review updated readiness summary via GET /api/v1/readiness.",
    ],
    expectedOutcome: "Consistent, verifiable domain coverage across Python, DSA, DBMS, and SQL.",
    associatedSkills: [
      { label: "Technical Clarity & Rationale", to: "/intelligence/skills/technical-rationale" },
    ],
    status: "upcoming",
    learningLink: { label: "Open Skill Intelligence", to: "/intelligence" },
    assessmentLink: { label: "View Readiness Overview", to: "/intelligence/readiness" },
    isIllustrative: false,
  },
];

/**
 * Honest default state: no personalized roadmap progress or fake current stage.
 */
export function getInitialRoadmapSnapshot(): RoadmapSnapshot {
  return {
    status: "unavailable",
    summary:
      "No personalized student roadmap has been generated yet. Once backend diagnostics (POST /api/v1/diagnostics/attempts) and readiness history connect, stages and milestones will reflect your actual progression.",
    currentStageId: null,
    stages: BASELINE_STAGES,
    milestones: BASELINE_MILESTONES,
    isIllustrative: false,
  };
}

export function getRoadmapMilestoneById(
  milestoneId: string | undefined,
  milestones: readonly RoadmapMilestone[] = BASELINE_MILESTONES
): RoadmapMilestone | undefined {
  if (!milestoneId) return undefined;
  return milestones.find((m) => m.id === milestoneId);
}

/**
 * Isolated opt-in illustrative demonstration snapshot. Never returned by default.
 */
export const ILLUSTRATIVE_DEMO_ROADMAP: RoadmapSnapshot = {
  status: "available",
  summary:
    "Illustrative roadmap demonstration showing how Discover → Develop → Demonstrate → Rise populates once diagnostic gaps and verification milestones are active.",
  currentStageId: "develop",
  isIllustrative: true,
  stages: BASELINE_STAGES.map((stage) => {
    if (stage.id === "discover") {
      return { ...stage, completionLabel: "Completed (demo)", isCurrent: false };
    }
    if (stage.id === "develop") {
      return { ...stage, completionLabel: "In progress (demo)", isCurrent: true };
    }
    return { ...stage, completionLabel: "Pending (demo)", isCurrent: false };
  }),
  milestones: BASELINE_MILESTONES.map((ms) => {
    if (ms.id === "ms-discover-baseline") {
      return { ...ms, status: "completed", isIllustrative: true };
    }
    if (ms.id === "ms-develop-python") {
      return { ...ms, status: "in_progress", isIllustrative: true };
    }
    return { ...ms, isIllustrative: true };
  }),
};
