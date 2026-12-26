import type { ProgressSnapshot } from "../types/progress";

/**
 * Approved backend contracts from docs/architecture/api-contracts.md:
 * - GET /api/v1/readiness
 * - GET /api/v1/gaps
 * - GET /api/v1/learning/recommendations
 * - GET /api/v1/diagnostics/attempts/{id}
 * - GET /api/v1/submissions/{id}
 */
export const PROGRESS_API_CONTRACTS = {
  readiness: "GET /api/v1/readiness",
  gaps: "GET /api/v1/gaps",
  recommendations: "GET /api/v1/learning/recommendations",
  attemptDetail: "GET /api/v1/diagnostics/attempts/{id}",
  submissionDetail: "GET /api/v1/submissions/{id}",
} as const;

/**
 * Honest default state: zero fabricated activity, completion percentages, or assessment scores.
 */
export function getInitialProgressSnapshot(): ProgressSnapshot {
  return {
    status: "no_activity",
    summary:
      "No learning completions, verified assessment scores, or skill milestones are recorded yet. Activity populates strictly once backend persistence is connected.",
    isIllustrative: false,
    overallSummaryLabel: null,
    learningProgress: [
      {
        domain: "Python",
        modulesCompleted: null,
        modulesTotal: 2,
        lessonsCompleted: null,
        lessonsTotal: 2,
        statusLabel: "Tracking pending backend",
        continueTo: "/learning/python",
      },
      {
        domain: "DSA",
        modulesCompleted: null,
        modulesTotal: 1,
        lessonsCompleted: null,
        lessonsTotal: 0,
        statusLabel: "Syllabus planned",
        continueTo: "/learning/dsa",
      },
      {
        domain: "DBMS",
        modulesCompleted: null,
        modulesTotal: 1,
        lessonsCompleted: null,
        lessonsTotal: 0,
        statusLabel: "Syllabus planned",
        continueTo: "/learning/dbms",
      },
      {
        domain: "SQL",
        modulesCompleted: null,
        modulesTotal: 1,
        lessonsCompleted: null,
        lessonsTotal: 2,
        statusLabel: "Tracking pending backend",
        continueTo: "/learning/sql",
      },
    ],
    skillProgress: {
      verifiedCount: null,
      summaryLabel: "No verified skill updates recorded yet.",
      recentChanges: [],
    },
    assessmentHistory: [],
    milestonesCompletedLabel: "0 verified milestones",
    timelineEvents: [],
  };
}

/**
 * Isolated opt-in illustrative demonstration fixture. Never returned by default.
 */
export const ILLUSTRATIVE_DEMO_PROGRESS: ProgressSnapshot = {
  status: "available",
  summary:
    "Illustrative progress demonstration previewing how completed lessons, assessment attempts, and skill updates appear once persisted.",
  isIllustrative: true,
  overallSummaryLabel: "Illustrative example · 2 sample topics active",
  learningProgress: [
    {
      domain: "Python",
      modulesCompleted: 1,
      modulesTotal: 2,
      lessonsCompleted: 2,
      lessonsTotal: 2,
      statusLabel: "Demo active",
      continueTo: "/learning/python",
    },
    {
      domain: "SQL",
      modulesCompleted: 0,
      modulesTotal: 1,
      lessonsCompleted: 1,
      lessonsTotal: 2,
      statusLabel: "In progress (demo)",
      continueTo: "/learning/sql",
    },
    {
      domain: "DSA",
      modulesCompleted: null,
      modulesTotal: 1,
      lessonsCompleted: null,
      lessonsTotal: 0,
      statusLabel: "Not started",
      continueTo: "/learning/dsa",
    },
    {
      domain: "DBMS",
      modulesCompleted: null,
      modulesTotal: 1,
      lessonsCompleted: null,
      lessonsTotal: 0,
      statusLabel: "Not started",
      continueTo: "/learning/dbms",
    },
  ],
  skillProgress: {
    verifiedCount: 1,
    summaryLabel: "1 skill evidenced in illustrative demo (Python guard clauses).",
    recentChanges: [
      "Python Functions & Control Flow moved to Proficient (illustrative demo).",
      "SQL Joins flagged for review after sample check (illustrative demo).",
    ],
  },
  assessmentHistory: [
    {
      id: "hist-demo-1",
      assessmentId: "py-functions-check",
      assessmentTitle: "Python Functions & Edge-Case Verification",
      attemptDate: "Illustrative sample entry",
      evaluationStatus: "Evaluated",
      score: 75,
      maxScore: 100,
      resultsTo: "/assessments/py-functions-check/results",
    },
    {
      id: "hist-demo-2",
      assessmentId: "sql-joins-practical",
      assessmentTitle: "SQL Joins & Grouping Practical",
      attemptDate: "Illustrative sample entry",
      evaluationStatus: "Pending",
      score: null,
      maxScore: 100,
      resultsTo: "/assessments/sql-joins-practical/results",
    },
  ],
  milestonesCompletedLabel: "1 / 6 sample milestones (illustrative)",
  timelineEvents: [
    {
      id: "evt-1",
      type: "lesson_completed",
      category: "Python",
      title: "Completed Structuring Functions & Guard Clauses",
      detail: "Illustrative learning event in Python Foundations.",
      occurredAt: "Sample · Recent (7 days)",
      dateBucket: "7d",
      to: "/learning/python/py-foundations/control-flow-and-functions",
      isIllustrative: true,
    },
    {
      id: "evt-2",
      type: "assessment_evaluated",
      category: "Python",
      title: "Python Functions & Edge-Case Verification graded (75/100)",
      detail: "Illustrative deterministic check outcome.",
      occurredAt: "Sample · Recent (7 days)",
      dateBucket: "7d",
      to: "/assessments/py-functions-check/results",
      isIllustrative: true,
    },
    {
      id: "evt-3",
      type: "skill_verified",
      category: "Python",
      title: "Python Functions & Control Flow updated",
      detail: "Illustrative competency evidence synced from evaluation.",
      occurredAt: "Sample · Last 30 days",
      dateBucket: "30d",
      to: "/intelligence/skills/py-control-flow",
      isIllustrative: true,
    },
    {
      id: "evt-4",
      type: "assessment_submitted",
      category: "SQL",
      title: "Submitted SQL Joins & Grouping Practical",
      detail: "Illustrative queued job awaiting sandbox evaluation.",
      occurredAt: "Sample · Last 30 days",
      dateBucket: "30d",
      to: "/assessments/sql-joins-practical/results",
      isIllustrative: true,
    },
  ],
};
