import type {
  AchievementCategoryMeta,
  AchievementItem,
  AchievementsSnapshot,
} from "../types/achievement";

/**
 * Dedicated achievement & certificate issuance endpoints are not yet defined
 * in docs/architecture/api-contracts.md. Future verification ties strictly to
 * deterministic assessment outcomes and milestone completion records.
 */
export const IS_ACHIEVEMENTS_BACKEND_CONNECTED = false;

export const ACHIEVEMENT_CATEGORIES: readonly AchievementCategoryMeta[] = [
  { id: "learning", label: "Learning" },
  { id: "assessments", label: "Assessments" },
  { id: "skills", label: "Skills" },
  { id: "milestones", label: "Milestones" },
  { id: "consistency", label: "Consistency" },
  { id: "projects", label: "Project Accomplishments" },
];

export const LOCKED_ACHIEVEMENT_CATALOG: readonly AchievementItem[] = [
  {
    id: "ach-py-verified",
    title: "Python Edge-Case Precision",
    description:
      "Demonstrate defensive Python helpers that handle empty sequences, ties, and negative limits reliably.",
    categoryId: "assessments",
    status: "locked",
    requirement:
      "Pass all deterministic sample and hidden test cases in Python Functions & Edge-Case Verification.",
    recognitionDetail: "Pending backend sandboxed assessment grading.",
    awardDate: null,
    isIllustrative: false,
  },
  {
    id: "ach-sql-joins",
    title: "Relational Join Accuracy",
    description:
      "Preserve unmatched records and grouped aggregates accurately under ANSI SQL checks.",
    categoryId: "skills",
    status: "locked",
    requirement:
      "Demonstrate verified competency across SQL Joins and GROUP BY / HAVING checks.",
    recognitionDetail: "Pending verified SQL evaluation.",
    awardDate: null,
    isIllustrative: false,
  },
  {
    id: "ach-foundation-track",
    title: "Core Foundation Track Complete",
    description:
      "Complete foundational Python and SQL study modules in sequence.",
    categoryId: "learning",
    status: "locked",
    requirement:
      "Complete Python Foundations and SQL Joins & Grouping modules cleanly.",
    recognitionDetail: "Learning completion tracking awaits backend integration.",
    awardDate: null,
    isIllustrative: false,
  },
  {
    id: "ach-discover-milestone",
    title: "Baseline Diagnostic Established",
    description:
      "Establish an evidence-backed starting competency baseline across initial MVP skills.",
    categoryId: "milestones",
    status: "locked",
    requirement:
      "Submit an initial diagnostic attempt across Python, DSA, DBMS, and SQL.",
    recognitionDetail: "Requires POST /api/v1/diagnostics/attempts.",
    awardDate: null,
    isIllustrative: false,
  },
  {
    id: "ach-study-cadence",
    title: "Deliberate Re-Verification",
    description:
      "Close at least one flagged topic deficit and confirm improvement through re-assessment.",
    categoryId: "consistency",
    status: "locked",
    requirement:
      "Reduce a medium or high priority gap to zero across consecutive verified attempts.",
    recognitionDetail: "Zero synthetic streaks or unverified activity badges.",
    awardDate: null,
    isIllustrative: false,
  },
  {
    id: "ach-applied-cap",
    title: "Applied Technical Synthesis",
    description:
      "Reserved recognition category for future verified end-to-end applied project checks.",
    categoryId: "projects",
    status: "unavailable",
    requirement:
      "Project verification criteria are scheduled after core Phase A MVP checks are live.",
    recognitionDetail: "Currently unavailable (backend criteria pending).",
    awardDate: null,
    isIllustrative: false,
  },
];

/**
 * Honest default state: zero earned achievements, zero fake award dates, and zero fake certificates.
 */
export function getInitialAchievementsSnapshot(): AchievementsSnapshot {
  return {
    status: "ready",
    summary:
      "Achievements are issued strictly from deterministic evaluation and verified learning records. None are currently unlocked because backend verification is not connected yet.",
    isIllustrative: false,
    categories: ACHIEVEMENT_CATEGORIES,
    achievements: LOCKED_ACHIEVEMENT_CATALOG,
    certificates: [],
  };
}

/**
 * Isolated opt-in illustrative demonstration fixture.
 * Note: Certificate preview deliberately keeps `fileUrl: null` and `certificateIdentifier: null`
 * so download links and fake verification codes are never fabricated.
 */
export const ILLUSTRATIVE_DEMO_ACHIEVEMENTS: AchievementsSnapshot = {
  status: "ready",
  summary:
    "Illustrative demonstration showing how earned, in-progress, locked, and unavailable achievements appear once verification persistence is connected.",
  isIllustrative: true,
  categories: ACHIEVEMENT_CATEGORIES,
  achievements: LOCKED_ACHIEVEMENT_CATALOG.map((item) => {
    if (item.id === "ach-foundation-track") {
      return {
        ...item,
        status: "earned",
        awardDate: "Illustrative example (not awarded)",
        recognitionDetail: "Demo earned state — not backed by a database record.",
        isIllustrative: true,
      };
    }
    if (item.id === "ach-py-verified") {
      return {
        ...item,
        status: "in_progress",
        recognitionDetail: "Illustrative progress preview (1 of 2 checks reviewed).",
        isIllustrative: true,
      };
    }
    return { ...item, isIllustrative: true };
  }),
  certificates: [
    {
      id: "cert-demo-1",
      title: "Python & SQL Verification Summary (Illustrative Preview)",
      description:
        "Preview layout only. Official downloadable certificates and verification identifiers are generated strictly by backend services once implemented.",
      issuedDate: "Illustrative demo date",
      certificateIdentifier: null,
      fileUrl: null,
      status: "unavailable",
      isIllustrative: true,
    },
  ],
};
