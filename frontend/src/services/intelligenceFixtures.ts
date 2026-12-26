import type {
  DevelopmentRecommendationItem,
  IntelligenceSnapshot,
  ReadinessSnapshot,
  RecommendationsSnapshot,
  SkillCategoryMeta,
  SkillGapAnalysisSnapshot,
  SkillNode,
} from "../types/intelligence";

/**
 * ISOLATED SKILL INTELLIGENCE CATALOG & ILLUSTRATIVE DEMO FIXTURES.
 *
 * - Default exported state represents an honest unassessed student profile
 *   with ZERO fabricated competency ratings, gaps, readiness %, or recommendations.
 * - Demo fixtures below are isolated behind explicit `isIllustrative: true` labels
 *   strictly for opt-in layout previewing and automated component tests.
 */

export const SKILL_CATEGORIES: readonly SkillCategoryMeta[] = [
  {
    id: "programming",
    label: "Programming",
    shortLabel: "Programming",
    description: "Python functions, control flow, debugging, and structured implementation.",
    inMvpAssessmentScope: true,
  },
  {
    id: "dsa",
    label: "Data Structures and Algorithms",
    shortLabel: "DSA",
    description: "Arrays, hashing patterns, recursion, and time/space complexity.",
    inMvpAssessmentScope: true,
  },
  {
    id: "databases",
    label: "Databases",
    shortLabel: "Databases",
    description: "DBMS schema design, keys, normalization, SQL joins, and grouped aggregations.",
    inMvpAssessmentScope: true,
  },
  {
    id: "cs_fundamentals",
    label: "Computer Science Fundamentals",
    shortLabel: "CS Fundamentals",
    description: "Execution flow reasoning, complexity trade-offs, and deterministic debugging.",
    inMvpAssessmentScope: false,
  },
  {
    id: "problem_solving",
    label: "Problem Solving",
    shortLabel: "Problem Solving",
    description: "Decomposing specifications, validating constraints, and testing boundary inputs.",
    inMvpAssessmentScope: false,
  },
  {
    id: "communication_professional",
    label: "Communication and Professional Skills",
    shortLabel: "Communication",
    description: "Explaining technical trade-offs, readable code structure, and concise trace explanations.",
    inMvpAssessmentScope: false,
  },
];

const UNASSESSED_COMPETENCY = {
  status: "not_assessed",
  label: "Not assessed yet",
  score: null,
  maxScore: null,
  evidenceSource: null,
  isIllustrative: false,
} as const;

export const SKILL_CATALOG: readonly SkillNode[] = [
  {
    id: "py-control-flow",
    name: "Python Functions & Control Flow",
    shortName: "Functions & Guards",
    categoryId: "programming",
    mvpDomainTag: "Python",
    description:
      "Design readable pure Python functions using early guard clauses, explicit returns, and clear branching.",
    competencies: [
      "Explicit return paths across every branch",
      "Early validation for empty or invalid collections",
      "Avoiding unintended side effects and input mutation",
    ],
    learningObjectives: [
      "Keep helpers concise with shallow conditional nesting.",
      "Prevent implicit None or ZeroDivisionError failures on boundary inputs.",
    ],
    prerequisiteSkillIds: ["spec-decomposition"],
    relatedSkillIds: ["py-edge-debugging", "dsa-arrays-hashing"],
    learningLinks: [
      {
        label: "Develop this skill: Control Flow & Functions",
        description: "Microlearning module in Python foundations.",
        to: "/learning/python/py-foundations/control-flow-and-functions",
      },
      {
        label: "Browse Python domain",
        description: "All available and planned Python modules.",
        to: "/learning/python",
      },
    ],
    assessmentLinks: [
      {
        label: "Practice this skill: Python Functions Check",
        description: "Hands-on coding verification in Assessment Workspace.",
        to: "/assessments/py-functions-check",
      },
    ],
    competency: UNASSESSED_COMPETENCY,
  },
  {
    id: "py-edge-debugging",
    name: "Python Edge-Case Tracing & Debugging",
    shortName: "Edge-Case Debugging",
    categoryId: "programming",
    mvpDomainTag: "Python",
    description:
      "Systematically verify empty sequences, duplicates, negative values, and initialization invariants.",
    competencies: [
      "Constructing minimal boundary test cases",
      "Isolating loop-bound and initialization defects",
      "Reading tracebacks without trial-and-error guessing",
    ],
    learningObjectives: [
      "Initialize accumulator state safely from input sequences.",
      "Verify behaviour across empty, single-element, tie, and negative inputs.",
    ],
    prerequisiteSkillIds: ["py-control-flow"],
    relatedSkillIds: ["spec-decomposition", "dsa-arrays-hashing"],
    learningLinks: [
      {
        label: "Develop this skill: Debugging Edge Cases",
        description: "Structured boundary checklist and tracing examples.",
        to: "/learning/python/py-foundations/debugging-edge-cases",
      },
    ],
    assessmentLinks: [
      {
        label: "View related assessment: Python Functions Check",
        description: "Includes Safe Arithmetic Mean & First Unique Topic.",
        to: "/assessments/py-functions-check",
      },
    ],
    competency: UNASSESSED_COMPETENCY,
  },
  {
    id: "dsa-arrays-hashing",
    name: "Arrays, Hashing & Lookup Structures",
    shortName: "Arrays & Hashing",
    categoryId: "dsa",
    mvpDomainTag: "DSA",
    description:
      "Replace nested quadratic scans with frequency maps, sets, and pointer-based traversals cleanly.",
    competencies: [
      "Choosing dictionaries vs sets for O(1) average lookup",
      "Preserving sequence order during first-unique or pair scans",
      "Reasoning about hash-map memory overhead",
    ],
    learningObjectives: [
      "Identify when O(n^2) loops violate input constraints.",
      "Apply two-pass and single-pass dictionary patterns safely.",
    ],
    prerequisiteSkillIds: ["py-control-flow", "complexity-reasoning"],
    relatedSkillIds: ["py-edge-debugging", "complexity-reasoning"],
    learningLinks: [
      {
        label: "Explore DSA Learning Domain",
        description: "Planned module: Arrays, Hashing & Complexity.",
        to: "/learning/dsa/dsa-arrays-and-complexity",
      },
    ],
    assessmentLinks: [
      {
        label: "View upcoming DSA Diagnostic",
        description: "Scheduled complexity & array verification assessment.",
        to: "/assessments/dsa-arrays-diagnostic",
      },
      {
        label: "Practice unique lookup in Python Check",
        description: "Problem 2 applies frequency counting in Python.",
        to: "/assessments/py-functions-check/workspace",
      },
    ],
    competency: UNASSESSED_COMPETENCY,
  },
  {
    id: "sql-joins",
    name: "SQL Joins & Zero-Row Preservation",
    shortName: "SQL Joins",
    categoryId: "databases",
    mvpDomainTag: "SQL",
    description:
      "Combine normalized relational tables with INNER and LEFT JOIN while preserving unmatched records accurately.",
    competencies: [
      "Distinguishing INNER JOIN from LEFT JOIN output cardinality",
      "Placing right-table predicates in ON vs WHERE correctly",
      "Counting nullable join columns accurately via COUNT(col)",
    ],
    learningObjectives: [
      "Avoid turning LEFT JOIN into an accidental INNER JOIN via WHERE filters.",
      "Preserve zero-count entities in reporting queries.",
    ],
    prerequisiteSkillIds: ["dbms-keys-normalization"],
    relatedSkillIds: ["sql-grouping-having", "dbms-keys-normalization"],
    learningLinks: [
      {
        label: "Develop this skill: Understanding Joins",
        description: "SQL joins lesson with comparative row-preservation table.",
        to: "/learning/sql/sql-joins-and-grouping/understanding-joins",
      },
    ],
    assessmentLinks: [
      {
        label: "Practice this skill: SQL Joins & Grouping",
        description: "Hands-on relational query preview in Assessment Workspace.",
        to: "/assessments/sql-joins-practical",
      },
    ],
    competency: UNASSESSED_COMPETENCY,
  },
  {
    id: "sql-grouping-having",
    name: "SQL Grouping, Filtering & HAVING Order",
    shortName: "GROUP BY & HAVING",
    categoryId: "databases",
    mvpDomainTag: "SQL",
    description:
      "Separate row-level filtering from post-aggregation predicates to guarantee deterministic result sets.",
    competencies: [
      "Applying logical SQL evaluation order (FROM → WHERE → GROUP BY → HAVING)",
      "Matching non-aggregated SELECT expressions to GROUP BY",
      "Applying deterministic ORDER BY tie-breakers",
    ],
    learningObjectives: [
      "Keep pre-group filters inside WHERE and aggregate thresholds inside HAVING.",
    ],
    prerequisiteSkillIds: ["sql-joins"],
    relatedSkillIds: ["sql-joins", "dbms-keys-normalization"],
    learningLinks: [
      {
        label: "Develop this skill: Grouping & HAVING",
        description: "Step-by-step SQL execution order diagram and examples.",
        to: "/learning/sql/sql-joins-and-grouping/grouping-and-having",
      },
    ],
    assessmentLinks: [
      {
        label: "View related assessment: SQL Joins Practical",
        description: "Includes Student Submission Counts & Topic Attempts queries.",
        to: "/assessments/sql-joins-practical",
      },
    ],
    competency: UNASSESSED_COMPETENCY,
  },
  {
    id: "dbms-keys-normalization",
    name: "DBMS Keys, Integrity & Normalization",
    shortName: "Keys & 1NF–3NF",
    categoryId: "databases",
    mvpDomainTag: "DBMS",
    description:
      "Model relational schemas with primary/foreign keys and normalize tables across 1NF, 2NF, and 3NF.",
    competencies: [
      "Distinguishing candidate, primary, and foreign keys",
      "Spotting insert, update, and delete redundancy anomalies",
      "Decomposing partial and transitive dependencies",
    ],
    learningObjectives: [
      "Preserve lossless decomposition and referential integrity across entities.",
    ],
    prerequisiteSkillIds: [],
    relatedSkillIds: ["sql-joins", "sql-grouping-having"],
    learningLinks: [
      {
        label: "Explore DBMS Domain Outline",
        description: "Planned normalization module syllabus.",
        to: "/learning/dbms/dbms-normalization-basics",
      },
    ],
    assessmentLinks: [
      {
        label: "View DBMS Normalization Review",
        description: "Diagnostic details (currently awaiting backend snapshots).",
        to: "/assessments/dbms-normalization-review",
      },
    ],
    competency: UNASSESSED_COMPETENCY,
  },
  {
    id: "complexity-reasoning",
    name: "Asymptotic Time & Space Reasoning",
    shortName: "Big-O Reasoning",
    categoryId: "cs_fundamentals",
    description:
      "Evaluate growth rates against input size constraints before committing to an implementation strategy.",
    competencies: [
      "Mapping 10^4–10^5 constraints to linear or O(n log n) ceilings",
      "Accounting for auxiliary memory in hash maps vs in-place scans",
    ],
    learningObjectives: [
      "Reject quadratic algorithms cleanly when constraint ceilings require linear passes.",
    ],
    prerequisiteSkillIds: ["spec-decomposition"],
    relatedSkillIds: ["dsa-arrays-hashing", "py-edge-debugging"],
    learningLinks: [
      {
        label: "Explore DSA & Complexity Domain",
        description: "Planned module linking complexity intuition to arrays.",
        to: "/learning/dsa",
      },
    ],
    assessmentLinks: [
      {
        label: "View DSA Diagnostic",
        description: "Evaluates complexity-aware implementations once published.",
        to: "/assessments/dsa-arrays-diagnostic",
      },
    ],
    competency: UNASSESSED_COMPETENCY,
  },
  {
    id: "spec-decomposition",
    name: "Constraint Analysis & Problem Decomposition",
    shortName: "Decomposition",
    categoryId: "problem_solving",
    description:
      "Break ambiguous prompts into explicit input contracts, output invariants, and smaller verifiable helpers.",
    competencies: [
      "Translating constraint bounds into defensive guards",
      "Verifying sample examples by hand before writing code",
    ],
    learningObjectives: [
      "Separate core transformation logic from input validation.",
    ],
    prerequisiteSkillIds: [],
    relatedSkillIds: ["py-control-flow", "py-edge-debugging", "complexity-reasoning"],
    learningLinks: [
      {
        label: "Review Function Structuring Lesson",
        description: "Demonstrates separating validation from core logic.",
        to: "/learning/python/py-foundations/control-flow-and-functions",
      },
    ],
    assessmentLinks: [
      {
        label: "Browse Assessments Overview",
        description: "Inspect problem statements, constraints, and sample inputs.",
        to: "/assessments",
      },
    ],
    competency: UNASSESSED_COMPETENCY,
  },
  {
    id: "technical-rationale",
    name: "Clear Code Structure & Technical Explanation",
    shortName: "Technical Clarity",
    categoryId: "communication_professional",
    description:
      "Document assumptions cleanly, write self-explanatory identifiers, and articulate query or algorithm choices clearly.",
    competencies: [
      "Writing concise docstrings and clear variable names",
      "Explaining why a specific join or data structure matches constraints",
    ],
    learningObjectives: [
      "Communicate edge-case trade-offs clearly during technical review.",
    ],
    prerequisiteSkillIds: ["spec-decomposition"],
    relatedSkillIds: ["py-control-flow", "sql-joins"],
    learningLinks: [
      {
        label: "Open Learning Overview",
        description: "Study idiomatic Python and SQL examples.",
        to: "/learning",
      },
    ],
    assessmentLinks: [
      {
        label: "View Assessments",
        description: "Practice structured solutions cleanly.",
        to: "/assessments",
      },
    ],
    competency: UNASSESSED_COMPETENCY,
  },
];

/**
 * Isolated illustrative demonstration fixtures for Gap Analysis, Readiness,
 * and Development Recommendations. NEVER returned by default from intelligenceService.
 */
export const ILLUSTRATIVE_DEMO_GAPS: SkillGapAnalysisSnapshot = {
  status: "analysis_available",
  scoringVersion: "rubric-v1 (illustrative demo)",
  summary:
    "Illustrative sample output matching POST /v1/diagnose + GET /api/v1/gaps. Demonstrates how verified topic deficits map to severity tiers and next actions.",
  isIllustrative: true,
  gaps: [
    {
      id: "gap-demo-sql-joins",
      topicId: "top_sql_joins",
      skillId: "sql-joins",
      skillName: "SQL Joins & Zero-Row Preservation",
      categoryLabel: "Databases",
      severity: "high",
      priorityRank: 1,
      currentScore: 35,
      targetScore: 70,
      deficit: 35,
      rationale:
        "Illustrative sample: placing right-table filters in WHERE dropped students with zero submissions.",
      learningLinks: [
        {
          label: "Develop: Understanding Joins",
          description: "Review LEFT JOIN ON vs WHERE row preservation.",
          to: "/learning/sql/sql-joins-and-grouping/understanding-joins",
        },
      ],
      assessmentLinks: [
        {
          label: "Verify: SQL Joins Practical",
          description: "Re-test join cardinality on sample & hidden schemas.",
          to: "/assessments/sql-joins-practical",
        },
      ],
      nextSteps: [
        "Complete INNER vs LEFT JOIN Semantics lesson.",
        "Re-attempt Student Submission Counts query cleanly.",
      ],
      isIllustrative: true,
    },
    {
      id: "gap-demo-py-edge",
      topicId: "top_py_edge_cases",
      skillId: "py-edge-debugging",
      skillName: "Python Edge-Case Tracing & Debugging",
      categoryLabel: "Programming",
      severity: "medium",
      priorityRank: 2,
      currentScore: 55,
      targetScore: 75,
      deficit: 20,
      rationale:
        "Illustrative sample: empty-list guard handled cleanly, but tie handling needed review.",
      learningLinks: [
        {
          label: "Develop: Debugging Edge Cases",
          description: "Trace empty, duplicate, and negative boundary inputs.",
          to: "/learning/python/py-foundations/debugging-edge-cases",
        },
      ],
      assessmentLinks: [
        {
          label: "Verify: Python Functions Check",
          description: "Review sample checks for Safe Arithmetic Mean.",
          to: "/assessments/py-functions-check",
        },
      ],
      nextSteps: [
        "Walk through the 4-row boundary checklist before submitting.",
      ],
      isIllustrative: true,
    },
  ],
};

export const ILLUSTRATIVE_DEMO_READINESS: ReadinessSnapshot = {
  status: "available",
  summary:
    "Illustrative sample layout matching GET /api/v1/readiness. Reflects deterministic assessment coverage only — never placement guarantees or salary estimates.",
  isIllustrative: true,
  overallLatestScore: 62,
  overallBestScore: 68,
  domainBreakdown: [
    {
      domain: "Python",
      latestScore: 75,
      bestScore: 80,
      statusLabel: "Practising (demo)",
      coverageLabel: "2/2 sample tasks reviewed",
    },
    {
      domain: "SQL",
      latestScore: 48,
      bestScore: 55,
      statusLabel: "Gap flagged (demo)",
      coverageLabel: "1/2 queries verified",
    },
    {
      domain: "DSA",
      latestScore: null,
      bestScore: null,
      statusLabel: "Not yet assessed",
      coverageLabel: "Awaiting published check",
    },
    {
      domain: "DBMS",
      latestScore: null,
      bestScore: null,
      statusLabel: "Not yet assessed",
      coverageLabel: "Awaiting MCQ snapshot API",
    },
  ],
  competencyCoverage: {
    assessedSkills: 2,
    totalMvpSkills: 6,
  },
  strengthAreas: [
    "Python Functions & Control Flow — consistent guard clauses on empty inputs (illustrative).",
  ],
  developmentAreas: [
    "SQL Joins & Zero-Row Preservation — high priority deficit in illustrative sample.",
  ],
  supportingEvidence: [
    "Sample diagnostic rubric-v1 snapshot paired with deterministic coding checks (illustrative).",
  ],
  unassessedAreas: [
    "Data Structures & Algorithms (upcoming check not yet attempted).",
    "DBMS Normalization & Keys (backend snapshot pending).",
  ],
  recommendedNextActions: [
    {
      label: "Open Gap Analysis recommendations",
      to: "/intelligence/recommendations",
      note: "Prioritized from deterministic topic deficits.",
    },
    {
      label: "Practice SQL Joins",
      to: "/learning/sql/sql-joins-and-grouping/understanding-joins",
      note: "Targets the highest sample deficit first.",
    },
  ],
};

export const ILLUSTRATIVE_DEMO_RECOMMENDATIONS_LIST: readonly DevelopmentRecommendationItem[] =
  [
    {
      id: "rec-demo-1",
      skillId: "sql-joins",
      skillName: "SQL Joins & Zero-Row Preservation",
      title: "Master LEFT JOIN ON predicates before re-attempting SQL Practical",
      reason:
        "Illustrative recommendation derived from priority rank #1 deficit (35 vs target 70) in rubric-v1 gap analysis.",
      priorityRank: 1,
      priorityLabel: "High priority",
      learningRoute: {
        label: "Develop: Understanding Joins",
        description: "Opens lesson inside Learning Workspace.",
        to: "/learning/sql/sql-joins-and-grouping/understanding-joins",
      },
      assessmentRoute: {
        label: "Verify: SQL Joins Practical",
        description: "Opens SQL verification assessment.",
        to: "/assessments/sql-joins-practical",
      },
      isIllustrative: true,
    },
    {
      id: "rec-demo-2",
      skillId: "py-edge-debugging",
      skillName: "Python Edge-Case Tracing & Debugging",
      title: "Apply systematic boundary-input checklist on Python functions",
      reason:
        "Illustrative recommendation derived from priority rank #2 deficit (55 vs target 75).",
      priorityRank: 2,
      priorityLabel: "Medium priority",
      learningRoute: {
        label: "Develop: Tracing Edge Cases",
        description: "Opens boundary checklist lesson.",
        to: "/learning/python/py-foundations/debugging-edge-cases",
      },
      assessmentRoute: {
        label: "Verify: Python Functions Check",
        description: "Opens Python verification workspace.",
        to: "/assessments/py-functions-check",
      },
      isIllustrative: true,
    },
  ];

export const ILLUSTRATIVE_DEMO_RECOMMENDATIONS: RecommendationsSnapshot = {
  status: "available",
  summary:
    "Illustrative sample recommendations matching GET /api/v1/learning/recommendations. Derived strictly from deterministic topic gaps when live data is connected.",
  isIllustrative: true,
  items: ILLUSTRATIVE_DEMO_RECOMMENDATIONS_LIST,
};

export const ILLUSTRATIVE_DEMO_OVERVIEW_SNAPSHOT: IntelligenceSnapshot = {
  status: "ready",
  categories: SKILL_CATEGORIES,
  skills: SKILL_CATALOG.map((skill) => {
    if (skill.id === "py-control-flow") {
      return {
        ...skill,
        competency: {
          status: "proficient",
          label: "Proficient (demo)",
          score: 75,
          maxScore: 100,
          evidenceSource: "Illustrative Python check",
          isIllustrative: true,
        },
      };
    }
    if (skill.id === "sql-joins") {
      return {
        ...skill,
        competency: {
          status: "developing",
          label: "Developing (demo)",
          score: 35,
          maxScore: 100,
          evidenceSource: "Illustrative SQL rubric",
          isIllustrative: true,
        },
      };
    }
    return skill;
  }),
  profile: {
    hasDiagnosticEvidence: true,
    statusLabel: "Illustrative profile active",
    summary:
      "Demonstrates how verified Python & SQL evidence surfaces strengths, gaps, and next steps.",
    assessedSkillCount: 2,
    catalogSkillCount: SKILL_CATALOG.length,
    strengths: ILLUSTRATIVE_DEMO_READINESS.strengthAreas,
    improvementAreas: ILLUSTRATIVE_DEMO_READINESS.developmentAreas,
    isIllustrative: true,
  },
  gaps: ILLUSTRATIVE_DEMO_GAPS,
  readiness: ILLUSTRATIVE_DEMO_READINESS,
  recommendations: ILLUSTRATIVE_DEMO_RECOMMENDATIONS,
};
