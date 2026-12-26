import type {
  AssessmentCategoryMeta,
  AssessmentDefinition,
  AssessmentResultSnapshot,
  ExecutionFeedbackState,
} from "../types/assessment";

/**
 * ISOLATED ILLUSTRATIVE ASSESSMENT FIXTURES (FRONTEND WORKSPACE DEMO ONLY).
 *
 * - Every record here is explicitly flagged `isIllustrative: true`.
 * - No real student attempts, scores, grades, or submission records are stored here.
 * - Hidden test case inputs and expected outputs are NEVER included client-side;
 *   only `hiddenTestCount` metadata is provided to demonstrate panel separation.
 */

export const ASSESSMENT_CATEGORIES: readonly AssessmentCategoryMeta[] = [
  {
    id: "programming",
    label: "Programming",
    shortLabel: "Programming",
    description: "Core Python functions, edge-case guarding, and defensive logic.",
  },
  {
    id: "dsa",
    label: "Data Structures and Algorithms",
    shortLabel: "DSA",
    description: "Complexity-aware problem solving, hashing, and linear scans.",
  },
  {
    id: "dbms",
    label: "Database Management",
    shortLabel: "DBMS",
    description: "Keys, relational schemas, normalization, and transaction guarantees.",
  },
  {
    id: "sql",
    label: "SQL",
    shortLabel: "SQL",
    description: "Joins, aggregations, NULL handling, and deterministic query results.",
  },
  {
    id: "general_technical",
    label: "General Technical Knowledge",
    shortLabel: "General Tech",
    description: "Cross-domain engineering fundamentals across the initial CSE/IT scope.",
  },
];

export const ILLUSTRATIVE_ASSESSMENTS: readonly AssessmentDefinition[] = [
  {
    id: "py-functions-check",
    title: "Python Functions & Edge-Case Verification",
    shortDescription:
      "Demonstrate readable Python function design, guard clauses, and boundary-case correctness across two practical problems.",
    fullDescription:
      "This illustrative practical assessment previews the Python verification workflow. Solutions are designed to be evaluated later against deterministic public and hidden test cases inside an isolated server-side sandbox.",
    categoryId: "programming",
    difficulty: "foundational",
    estimatedMinutes: 35,
    questionCount: 2,
    supportedLanguages: ["python"],
    availability: "available",
    status: "preview_only",
    isIllustrative: true,
    objectives: [
      "Implement pure functions with explicit, type-consistent return values.",
      "Handle empty lists, duplicates, and boundary values without runtime exceptions.",
      "Keep code clear enough to debug systematically from test feedback.",
    ],
    evaluatedSkills: [
      "Python control flow & guard clauses",
      "Boundary-case reasoning",
      "Deterministic output formatting",
    ],
    instructions: [
      "Review the problem statement, input/output formats, and constraints before editing code.",
      "Keep the starter function signature unchanged so future automated test runners can invoke your solution.",
      "Inspect sample test cases to understand expected behavior; hidden test cases remain server-side.",
      "Code execution and submission are currently disabled until the sandbox worker API is connected.",
    ],
    resources: [
      {
        label: "Structuring Functions & Guard Clauses",
        description: "Illustrative Python lesson covering explicit returns and early guards.",
        to: "/learning/python/py-foundations/control-flow-and-functions",
      },
      {
        label: "Debugging Boundary & Edge Cases",
        description: "Trace failing inputs systematically before altering logic.",
        to: "/learning/python/py-foundations/debugging-edge-cases",
      },
    ],
    submissionRequirements: [
      "Define the required function name and parameters in Python 3.",
      "Return the result directly instead of printing debug statements.",
      "Avoid external network calls or filesystem access (blocked in sandbox).",
    ],
    rules: [
      "Final grading is strictly deterministic via server-side test cases.",
      "Any future AI hints are non-authoritative and cannot override test results.",
      "No code entered in this preview is executed in your browser or saved to storage.",
    ],
    problems: [
      {
        id: "safe-average",
        order: 1,
        title: "Safe Arithmetic Mean",
        type: "coding",
        prompt:
          "Given a list of numeric scores, return the arithmetic mean rounded to 2 decimal places. If the list is empty, return 0.0 instead of raising a ZeroDivisionError.",
        contentBlocks: [
          {
            type: "paragraph",
            text: "Treat valid inputs as finite integers or floating-point numbers. Ignore nothing when the list is non-empty, and return a float in every branch so callers always receive a consistent return type.",
          },
          {
            type: "code",
            language: "python",
            filename: "signature.py",
            caption: "Expected function signature for deterministic test execution.",
            code: "def compute_safe_average(values: list[float]) -> float:\n    # Return rounded mean (2 decimal places), or 0.0 for empty input.\n    ...",
          },
        ],
        inputFormat:
          "A single Python list `values` containing 0 to 10,000 integers or floats.",
        outputFormat:
          "A float rounded to 2 decimal places (using Python's built-in `round(result, 2)`). Returns `0.0` when `values` is empty.",
        constraints: [
          "0 <= len(values) <= 10,000",
          "-10^6 <= values[i] <= 10^6",
          "Do not mutate the input list `values`.",
          "Must run in O(n) time and O(1) auxiliary space.",
        ],
        examples: [
          {
            id: "ex-1",
            label: "Example 1",
            input: "values = [80, 90, 95]",
            output: "88.33",
            explanation: "(80 + 90 + 95) / 3 = 88.3333..., rounded to 2 decimals.",
          },
          {
            id: "ex-2",
            label: "Example 2",
            input: "values = []",
            output: "0.0",
            explanation: "Guard clause handles empty input cleanly without dividing by zero.",
          },
        ],
        supportedLanguages: ["python"],
        starterCode: {
          python:
            "def compute_safe_average(values: list[float]) -> float:\n    \"\"\"Return the mean rounded to 2 decimals, or 0.0 if empty.\"\"\"\n    # Write your solution here\n    return 0.0\n",
        },
        sampleTestCases: [
          {
            id: "tc-avg-1",
            label: "Sample 1",
            input: "[80, 90, 95]",
            expectedOutput: "88.33",
            explanation: "Standard non-empty list of integer scores.",
          },
          {
            id: "tc-avg-2",
            label: "Sample 2",
            input: "[]",
            expectedOutput: "0.0",
            explanation: "Empty list boundary condition.",
          },
          {
            id: "tc-avg-3",
            label: "Sample 3",
            input: "[-5, 5, 10]",
            expectedOutput: "3.33",
            explanation: "Mix of negative and positive numbers.",
          },
        ],
        hiddenTestCount: 3,
        learningLinks: [
          {
            label: "Review Guard Clauses lesson",
            to: "/learning/python/py-foundations/control-flow-and-functions",
          },
        ],
      },
      {
        id: "first-unique-topic",
        order: 2,
        title: "First Non-Repeating Topic Code",
        type: "coding",
        prompt:
          "Given a list of topic code strings representing student review events, return the first topic code that appears exactly once. If every topic repeats or the list is empty, return None.",
        contentBlocks: [
          {
            type: "paragraph",
            text: "Comparisons are case-sensitive (`\"SQL\"` and `\"sql\"` are distinct codes). Preserve the original event ordering when selecting the first unique code.",
          },
        ],
        inputFormat: "A Python list `codes` of strings.",
        outputFormat:
          "The first string appearing exactly once, or `None` if no unique string exists.",
        constraints: [
          "0 <= len(codes) <= 50,000",
          "1 <= len(codes[i]) <= 64",
          "Target O(n) average time using a frequency map.",
        ],
        examples: [
          {
            id: "ex-u1",
            label: "Example 1",
            input: 'codes = ["PY", "SQL", "PY", "DSA", "SQL"]',
            output: '"DSA"',
            explanation: '"PY" and "SQL" repeat twice; "DSA" is the first code with count 1.',
          },
          {
            id: "ex-u2",
            label: "Example 2",
            input: 'codes = ["DBMS", "DBMS"]',
            output: "None",
            explanation: "No topic code appears exactly once.",
          },
        ],
        supportedLanguages: ["python"],
        starterCode: {
          python:
            "def first_unique_topic(codes: list[str]) -> str | None:\n    \"\"\"Return the first topic code with frequency 1, or None.\"\"\"\n    # Write your solution here\n    return None\n",
        },
        sampleTestCases: [
          {
            id: "tc-uniq-1",
            label: "Sample 1",
            input: '["PY", "SQL", "PY", "DSA", "SQL"]',
            expectedOutput: '"DSA"',
            explanation: "Single unique topic in the middle of the sequence.",
          },
          {
            id: "tc-uniq-2",
            label: "Sample 2",
            input: '["DBMS", "DBMS"]',
            expectedOutput: "None",
            explanation: "All items repeated.",
          },
        ],
        hiddenTestCount: 4,
        learningLinks: [
          {
            label: "Review Debugging Edge Cases lesson",
            to: "/learning/python/py-foundations/debugging-edge-cases",
          },
        ],
      },
    ],
    learningLinks: [
      {
        label: "Open Python Learning Domain",
        to: "/learning/python",
      },
      {
        label: "Open Control Flow & Functions Module",
        to: "/learning/python/py-foundations",
      },
    ],
    backendDependencies: [
      "GET /api/v1/questions",
      "POST /api/v1/submissions",
      "GET /api/v1/jobs/{id}",
      "GET /api/v1/submissions/{id}",
    ],
  },
  {
    id: "sql-joins-practical",
    title: "SQL Joins & Grouping Practical",
    shortDescription:
      "Write relational queries that preserve unmatched rows, filter grouped aggregates correctly, and match deterministic result sets.",
    fullDescription:
      "This illustrative SQL assessment previews relational schema inspection, query editing, and sample result-set comparison. Production queries will run inside an isolated read-only PostgreSQL/SQLite evaluation environment.",
    categoryId: "sql",
    difficulty: "intermediate",
    estimatedMinutes: 30,
    questionCount: 2,
    supportedLanguages: ["sql"],
    availability: "available",
    status: "preview_only",
    isIllustrative: true,
    objectives: [
      "Preserve unmatched records using LEFT JOIN instead of filtering them out accidentally.",
      "Distinguish pre-aggregation filtering (WHERE) from post-aggregation filtering (HAVING).",
      "Produce exact column aliases and deterministic ORDER BY clauses.",
    ],
    evaluatedSkills: [
      "INNER vs LEFT JOIN semantics",
      "GROUP BY & HAVING execution order",
      "NULL handling in aggregations",
    ],
    instructions: [
      "Read each table schema carefully before drafting your query.",
      "Match the requested output column names and sort order exactly.",
      "Use standard ANSI SQL compatible with PostgreSQL.",
      "Query execution is currently disconnected pending sandbox worker integration.",
    ],
    resources: [
      {
        label: "Understanding INNER & LEFT JOIN",
        description: "Illustrative SQL lesson covering row preservation and ON vs WHERE.",
        to: "/learning/sql/sql-joins-and-grouping/understanding-joins",
      },
      {
        label: "GROUP BY & HAVING Order",
        description: "Avoid misplaced aggregate conditions and NULL count traps.",
        to: "/learning/sql/sql-joins-and-grouping/grouping-and-having",
      },
    ],
    submissionRequirements: [
      "Submit a single read-only SELECT statement per problem.",
      "No DDL/DML statements (`INSERT`, `UPDATE`, `DELETE`, `DROP`) are allowed.",
      "Include explicit column aliases specified in the output format.",
    ],
    rules: [
      "Result comparison is strictly deterministic (columns, values, and row order).",
      "Hidden evaluation datasets contain extra NULL and zero-match rows.",
      "Queries typed in this preview are not executed in the browser or persisted.",
    ],
    problems: [
      {
        id: "students-submission-counts",
        order: 1,
        title: "Student Submission Counts (Including Zero)",
        type: "sql",
        prompt:
          "Return every enrolled student along with their total number of graded submissions, including students with zero submissions. Order by submission_count descending, then student_name ascending.",
        contentBlocks: [
          {
            type: "table",
            caption: "Table: students",
            headers: ["Column", "Type", "Notes"],
            rows: [
              ["student_id", "INTEGER", "Primary key"],
              ["student_name", "TEXT", "Not null"],
            ],
          },
          {
            type: "table",
            caption: "Table: submissions",
            headers: ["Column", "Type", "Notes"],
            rows: [
              ["submission_id", "INTEGER", "Primary key"],
              ["student_id", "INTEGER", "Foreign key → students.student_id"],
              ["status", "TEXT", "Example values: 'graded', 'queued'"],
            ],
          },
        ],
        inputFormat:
          "Normalized `students` and `submissions` tables. Some students have no rows in `submissions`, and some submissions have status `'queued'`.",
        outputFormat:
          "Columns: `student_name`, `submission_count` (integer >= 0). Sorted by `submission_count DESC, student_name ASC`.",
        constraints: [
          "Count only rows where `submissions.status = 'graded'`.",
          "Do NOT exclude students with 0 graded submissions (filter status inside ON, not WHERE).",
          "Use `COUNT(sub.submission_id)` rather than `COUNT(*)` so NULL matches yield 0.",
        ],
        examples: [
          {
            id: "sql-ex-1",
            label: "Expected Output Shape",
            input: "students: [(1, 'Ananya'), (2, 'Rohan')]; submissions: [(10, 1, 'graded'), (11, 2, 'queued')]",
            output: "('Ananya', 1)\n('Rohan', 0)",
            explanation:
              "Rohan stays in the output with count 0 because the status filter lives in the LEFT JOIN ON clause.",
          },
        ],
        supportedLanguages: ["sql"],
        starterCode: {
          sql: "SELECT\n  s.student_name,\n  COUNT(sub.submission_id) AS submission_count\nFROM students s\nLEFT JOIN submissions sub\n  ON sub.student_id = s.student_id\n  AND sub.status = 'graded'\nGROUP BY s.student_id, s.student_name\nORDER BY submission_count DESC, s.student_name ASC;\n",
        },
        sampleTestCases: [
          {
            id: "tc-sql-1",
            label: "Sample 1",
            input: "2 students, 1 graded submission for Ananya, 1 queued for Rohan",
            expectedOutput: "Ananya | 1\nRohan  | 0",
            explanation: "Verifies zero-row preservation via LEFT JOIN.",
          },
        ],
        hiddenTestCount: 3,
        learningLinks: [
          {
            label: "Review INNER vs LEFT JOIN lesson",
            to: "/learning/sql/sql-joins-and-grouping/understanding-joins",
          },
        ],
      },
      {
        id: "active-topics-having",
        order: 2,
        title: "Topics With At Least Three Attempts",
        type: "sql",
        prompt:
          "List every `topic_code` that has at least 3 completed attempts along with the exact attempt count, sorted alphabetically by `topic_code`.",
        contentBlocks: [
          {
            type: "table",
            caption: "Table: topic_attempts",
            headers: ["Column", "Type", "Notes"],
            rows: [
              ["attempt_id", "INTEGER", "Primary key"],
              ["topic_code", "TEXT", "Not null (e.g., 'SQL_JOINS')"],
              ["completed", "BOOLEAN", "TRUE when attempt finished"],
            ],
          },
        ],
        inputFormat: "A single `topic_attempts` table containing completed and incomplete attempts.",
        outputFormat:
          "Columns: `topic_code`, `attempt_count`. Ordered by `topic_code ASC`.",
        constraints: [
          "Exclude incomplete rows (`completed = TRUE`) before grouping.",
          "Include only groups where `COUNT(*) >= 3`.",
        ],
        examples: [
          {
            id: "sql-ex-2",
            label: "Example Output Shape",
            input: "PY_FUNC: 4 completed; SQL_JOINS: 2 completed, 2 incomplete",
            output: "('PY_FUNC', 4)",
            explanation: "SQL_JOINS has only 2 completed attempts so HAVING excludes it.",
          },
        ],
        supportedLanguages: ["sql"],
        starterCode: {
          sql: "-- Write a single read-only SELECT query\nSELECT\n  topic_code,\n  COUNT(*) AS attempt_count\nFROM topic_attempts\nWHERE completed = TRUE\nGROUP BY topic_code\nHAVING COUNT(*) >= 3\nORDER BY topic_code ASC;\n",
        },
        sampleTestCases: [
          {
            id: "tc-sql-2",
            label: "Sample 1",
            input: "PY_FUNC (4 completed), SQL_JOINS (2 completed, 2 incomplete)",
            expectedOutput: "PY_FUNC | 4",
            explanation: "WHERE filters incomplete rows first; HAVING enforces threshold.",
          },
        ],
        hiddenTestCount: 3,
        learningLinks: [
          {
            label: "Review GROUP BY & HAVING lesson",
            to: "/learning/sql/sql-joins-and-grouping/grouping-and-having",
          },
        ],
      },
    ],
    learningLinks: [
      {
        label: "Open SQL Learning Domain",
        to: "/learning/sql",
      },
      {
        label: "Open Joins & Grouping Module",
        to: "/learning/sql/sql-joins-and-grouping",
      },
    ],
    backendDependencies: [
      "GET /api/v1/questions",
      "POST /api/v1/submissions",
      "GET /api/v1/jobs/{id}",
      "GET /api/v1/submissions/{id}",
    ],
  },
  {
    id: "dsa-arrays-diagnostic",
    title: "Arrays, Hashing & Complexity Check",
    shortDescription:
      "Evaluate linear scans, hash-map trade-offs, and Big-O reasoning once the DSA problem bank is published.",
    fullDescription:
      "This upcoming assessment will combine practical Python array/hashing exercises with complexity verification. Problem snapshots will populate from the backend question bank once authored.",
    categoryId: "dsa",
    difficulty: "intermediate",
    estimatedMinutes: 45,
    questionCount: 3,
    supportedLanguages: ["python"],
    availability: "upcoming",
    status: "upcoming",
    isIllustrative: true,
    objectives: [
      "Select O(n) hash-map or two-pointer patterns over O(n^2) brute force.",
      "Justify time and space trade-offs against input constraints.",
    ],
    evaluatedSkills: [
      "Array traversal & two pointers",
      "Frequency maps & duplicate detection",
      "Asymptotic complexity awareness",
    ],
    instructions: [
      "This assessment is not open yet. Preview the syllabus inside the DSA Learning domain while content is prepared.",
    ],
    resources: [
      {
        label: "DSA Learning Domain",
        description: "Review the planned module outline for Arrays, Hashing & Complexity.",
        to: "/learning/dsa",
      },
    ],
    submissionRequirements: [
      "Requirements will be published alongside the versioned question snapshot.",
    ],
    rules: [
      "Upcoming assessments cannot be started or submitted until marked available.",
    ],
    releaseNote:
      "Planned after the initial Python and SQL verification bank and sandbox runner are live.",
    problems: [],
    learningLinks: [{ label: "Open DSA Learning Domain", to: "/learning/dsa" }],
    backendDependencies: [
      "GET /api/v1/questions",
      "POST /api/v1/diagnostics/attempts",
      "POST /api/v1/submissions",
    ],
  },
  {
    id: "dbms-normalization-review",
    title: "DBMS Normalization & Keys Review",
    shortDescription:
      "Diagnostic review covering primary/foreign keys, redundancy anomalies, and 1NF–3NF schema decomposition.",
    fullDescription:
      "This conceptual diagnostic is currently unavailable because versioned MCQ snapshot storage and server-side scoring are not yet connected.",
    categoryId: "dbms",
    difficulty: "foundational",
    estimatedMinutes: 25,
    questionCount: 8,
    supportedLanguages: [],
    availability: "unavailable",
    status: "unavailable",
    isIllustrative: true,
    objectives: [
      "Identify insertion, update, and deletion anomalies in denormalized tables.",
      "Distinguish candidate, primary, and foreign keys accurately.",
      "Apply 1NF, 2NF, and 3NF reasoning to simple table schemas.",
    ],
    evaluatedSkills: [
      "Relational integrity constraints",
      "Functional dependencies",
      "Normalization trade-offs",
    ],
    instructions: [
      "Requires backend diagnostic attempt snapshots (`POST /api/v1/diagnostics/attempts`).",
    ],
    resources: [
      {
        label: "DBMS Learning Domain",
        description: "Browse the planned DBMS normalization syllabus.",
        to: "/learning/dbms",
      },
    ],
    submissionRequirements: [
      "All MCQ selections will be graded deterministically on the backend upon submission.",
    ],
    rules: [
      "Unavailable assessments cannot be launched until the diagnostic API is connected.",
    ],
    unavailableReason:
      "Backend diagnostic snapshot service (POST /api/v1/diagnostics/attempts) is not connected yet.",
    problems: [],
    learningLinks: [{ label: "Open DBMS Learning Domain", to: "/learning/dbms" }],
    backendDependencies: [
      "GET /api/v1/questions",
      "POST /api/v1/diagnostics/attempts",
      "POST /api/v1/diagnostics/attempts/{id}/submit",
    ],
  },
  {
    id: "general-technical-baseline",
    title: "Core Technical Readiness Baseline",
    shortDescription:
      "Cross-domain diagnostic combining Python, DSA, DBMS, and SQL fundamentals to establish an initial gap baseline.",
    fullDescription:
      "Represents ASCENDARY's initial multi-domain diagnostic flow once backend attempt snapshotting, deterministic rubric scoring, and gap generation are connected.",
    categoryId: "general_technical",
    difficulty: "foundational",
    estimatedMinutes: 40,
    questionCount: 12,
    supportedLanguages: ["python", "sql"],
    availability: "upcoming",
    status: "upcoming",
    isIllustrative: true,
    objectives: [
      "Establish an evidence-backed starting baseline across all four MVP domains.",
      "Feed verified topic scores into Skill Intelligence for targeted recommendations.",
    ],
    evaluatedSkills: ["Python", "DSA", "DBMS", "SQL"],
    instructions: [
      "Diagnostic baseline availability depends on backend attempt snapshotting and rubric scoring.",
    ],
    resources: [
      {
        label: "Open Learning Workspace",
        description: "Browse available Python and SQL illustrative lessons.",
        to: "/learning",
      },
    ],
    submissionRequirements: [
      "Completed attempts are graded atomically on the server using a versioned scoring rubric.",
    ],
    rules: [
      "Scores and gap reports are never fabricated before a real diagnostic submission finishes.",
    ],
    releaseNote:
      "Scheduled once diagnostic snapshots and deterministic scoring APIs are deployed.",
    problems: [],
    learningLinks: [{ label: "Open Learning Workspace", to: "/learning" }],
    backendDependencies: [
      "POST /api/v1/diagnostics/attempts",
      "POST /api/v1/diagnostics/attempts/{id}/submit",
      "GET /api/v1/gaps",
      "GET /api/v1/readiness",
    ],
  },
];

/**
 * Isolated demonstration fixture STRICTLY for component/unit testing of the "results available"
 * layout. Never returned by default from assessmentService.
 */
export const ILLUSTRATIVE_DEMO_RESULT_FIXTURE: AssessmentResultSnapshot = {
  assessmentId: "py-functions-check",
  assessmentTitle: "Python Functions & Edge-Case Verification",
  state: "available",
  submissionDate: "Illustrative example (not a real submission)",
  evaluationStatusLabel: "Illustrative demo",
  isIllustrative: true,
  overallScore: 75,
  maxScore: 100,
  passedTests: 3,
  totalTests: 4,
  skillBreakdown: [
    {
      skill: "Python control flow & guard clauses",
      statusLabel: "Strong (demo)",
      score: 100,
      maxScore: 100,
      note: "All empty-input checks demonstrated.",
    },
    {
      skill: "Boundary-case reasoning",
      statusLabel: "Needs review (demo)",
      score: 50,
      maxScore: 100,
      note: "Illustrative sample demonstrating how a partial score renders.",
    },
  ],
  feedback: [
    "Sample feedback item: deterministic output matched expected rounding on non-empty numeric lists.",
    "Sample non-authoritative hint (override_grade: false): verify case sensitivity when counting duplicate tokens.",
  ],
  improvementAreas: [
    "Edge-case tracing for repeated tokens and empty sequences (illustrative).",
  ],
  learningLinks: [
    {
      label: "Review Debugging Boundary & Edge Cases",
      to: "/learning/python/py-foundations/debugging-edge-cases",
    },
  ],
};

/**
 * Isolated execution feedback samples strictly for unit testing all 8 feedback states.
 */
export const ILLUSTRATIVE_EXECUTION_FEEDBACK_SAMPLES: Record<
  ExecutionFeedbackState["status"],
  ExecutionFeedbackState
> = {
  passed: {
    status: "passed",
    title: "All sample checks passed (demo)",
    summary: "Illustrative fixture showing a passing deterministic check.",
    isIllustrative: true,
    passedCount: 3,
    totalCount: 3,
    durationMs: 42,
    stdout: "3/3 sample cases matched expected output.",
  },
  failed: {
    status: "failed",
    title: "Some checks failed (demo)",
    summary: "Illustrative fixture showing mismatched output on a sample case.",
    isIllustrative: true,
    passedCount: 2,
    totalCount: 3,
    stdout: "Expected: 0.0\nReceived: None",
    hint: "Confirm every branch returns an explicit float value.",
    overrideGrade: false,
  },
  compilation_error: {
    status: "compilation_error",
    title: "Syntax / compilation error (demo)",
    summary: "Illustrative fixture showing a syntax failure before tests execute.",
    isIllustrative: true,
    stderr: "SyntaxError: expected ':' (line 2)",
  },
  runtime_error: {
    status: "runtime_error",
    title: "Runtime error (demo)",
    summary: "Illustrative fixture showing an unhandled exception during execution.",
    isIllustrative: true,
    stderr: "ZeroDivisionError: division by zero",
  },
  time_limit_exceeded: {
    status: "time_limit_exceeded",
    title: "Time limit exceeded (demo)",
    summary: "Illustrative fixture showing execution halted after exceeding the sandbox timeout.",
    isIllustrative: true,
    durationMs: 2000,
  },
  memory_limit_exceeded: {
    status: "memory_limit_exceeded",
    title: "Memory limit exceeded (demo)",
    summary: "Illustrative fixture showing execution stopped at the sandbox memory ceiling.",
    isIllustrative: true,
  },
  execution_unavailable: {
    status: "execution_unavailable",
    title: "Execution backend not connected",
    summary:
      "Code execution requires the isolated server-side sandbox worker (POST /api/v1/submissions). No code is executed in the browser.",
    isIllustrative: false,
  },
  pending_execution: {
    status: "pending_execution",
    title: "Evaluation queued (demo)",
    summary: "Illustrative fixture showing asynchronous polling of GET /api/v1/jobs/{id}.",
    isIllustrative: true,
    jobId: "job_demo_pending",
  },
};
