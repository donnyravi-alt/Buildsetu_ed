import type {
  LearningDomainMeta,
  LearningLesson,
  LearningModuleMeta,
} from "../types/learning";

/**
 * ISOLATED ILLUSTRATIVE LEARNING FIXTURES (FRONTEND LAYOUT DEMO ONLY).
 *
 * - These records demonstrate the Learning Overview, Domain, Module, and Lesson
 *   reading layouts prior to backend curriculum storage.
 * - Every lesson is flagged with `isIllustrative: true` so the UI discloses it clearly.
 * - These fixtures are NOT student progress, NOT completed lessons, and NOT AI recommendations.
 */

export const ILLUSTRATIVE_DOMAINS: readonly LearningDomainMeta[] = [
  {
    id: "python",
    name: "Python",
    shortName: "Python",
    tagline: "Functions, control flow, debugging, and readable data handling.",
    description:
      "Build reliable fundamentals for writing clear Python functions, tracing control flow, and catching edge-case bugs before practical coding checks.",
    objectives: [
      "Structure reusable functions with explicit inputs and return values.",
      "Trace branching and iteration paths to prevent off-by-one and empty-input errors.",
      "Read tracebacks and isolate defects systematically instead of guessing fixes.",
    ],
    moduleIds: ["py-foundations", "py-data-handling"],
  },
  {
    id: "dsa",
    name: "Data Structures & Algorithms",
    shortName: "DSA",
    tagline: "Core structures, traversal patterns, and time-space complexity.",
    description:
      "Develop structured problem-solving habits using arrays, hashing, recursion, and asymptotic trade-offs suited to entry-level engineering assessments.",
    objectives: [
      "Estimate time and space complexity for iterative and recursive approaches.",
      "Select appropriate linear or hash-based data structures for common constraints.",
      "Validate edge cases including duplicates, empty inputs, and boundary indices.",
    ],
    moduleIds: ["dsa-arrays-and-complexity"],
  },
  {
    id: "dbms",
    name: "DBMS",
    shortName: "DBMS",
    tagline: "Schema design, keys, normalization, indexing, and transactions.",
    description:
      "Understand how relational databases organize tables safely, avoid update anomalies, and maintain consistency under concurrent access.",
    objectives: [
      "Explain primary keys, foreign keys, and referential integrity constraints.",
      "Identify redundancy anomalies and apply 1NF, 2NF, and 3NF reasoning.",
      "Relate transaction ACID properties and indexes to practical query behaviour.",
    ],
    moduleIds: ["dbms-normalization-basics"],
  },
  {
    id: "sql",
    name: "SQL",
    shortName: "SQL",
    tagline: "Joins, aggregations, filtering, and result-set accuracy.",
    description:
      "Practise reading and writing relational queries that preserve correct row counts, handle NULLs accurately, and satisfy deterministic result-set checks.",
    objectives: [
      "Combine normalized tables accurately using INNER and LEFT JOIN semantics.",
      "Aggregate grouped records using GROUP BY, WHERE, and HAVING correctly.",
      "Account for NULL handling and duplicate rows when verifying query output.",
    ],
    moduleIds: ["sql-joins-and-grouping"],
  },
];

export const ILLUSTRATIVE_MODULES: readonly LearningModuleMeta[] = [
  {
    id: "py-foundations",
    domainId: "python",
    order: 1,
    title: "Control Flow & Functions",
    summary:
      "Design clean Python functions, guard empty or boundary inputs, and verify behaviour step by step.",
    objectives: [
      "Write pure helper functions with predictable return types.",
      "Prevent silent bugs caused by unhandled empty lists or implicit None returns.",
      "Trace failing inputs methodically using small test cases.",
    ],
    prerequisites: ["Basic Python syntax (variables, lists, conditionals)"],
    lessonIds: ["control-flow-and-functions", "debugging-edge-cases"],
    estimatedMinutes: 20,
    availability: "available",
    topicPreview: [
      "Pure functions & explicit returns",
      "Early returns & guard clauses",
      "Tracing boundary inputs",
    ],
  },
  {
    id: "py-data-handling",
    domainId: "python",
    order: 2,
    title: "Collections & Comprehensions",
    summary:
      "Work confidently with dictionaries, sets, sorting keys, and readable transformations.",
    objectives: [
      "Choose between list, set, and dict operations based on lookup needs.",
      "Keep comprehensions concise and readable when filtering or mapping data.",
    ],
    prerequisites: ["Control Flow & Functions"],
    lessonIds: [],
    estimatedMinutes: null,
    availability: "planned",
    topicPreview: [
      "Dictionary lookups & defaults",
      "Set uniqueness & membership",
      "Sorting with custom keys",
    ],
  },
  {
    id: "dsa-arrays-and-complexity",
    domainId: "dsa",
    order: 1,
    title: "Arrays, Hashing & Complexity",
    summary:
      "Reason about linear scans, frequency maps, and asymptotic runtime before writing code.",
    objectives: [
      "Compare O(n²) nested loops with O(n) hash-map approaches.",
      "Trace two-pointer invariants cleanly on sorted arrays.",
    ],
    prerequisites: ["Python Control Flow & Functions (recommended)"],
    lessonIds: [],
    estimatedMinutes: null,
    availability: "planned",
    topicPreview: [
      "Big-O intuition",
      "Frequency counting with dicts",
      "Two-pointer scans",
    ],
  },
  {
    id: "dbms-normalization-basics",
    domainId: "dbms",
    order: 1,
    title: "Keys, Functional Dependencies & Normalization",
    summary:
      "Structure relational tables cleanly to reduce duplication and prevent inconsistent updates.",
    objectives: [
      "Distinguish candidate, primary, and foreign keys.",
      "Walk through 1NF, 2NF, and 3NF decomposition trade-offs.",
    ],
    prerequisites: ["Basic familiarity with tabular data"],
    lessonIds: [],
    estimatedMinutes: null,
    availability: "planned",
    topicPreview: [
      "Update, insert & delete anomalies",
      "Primary & foreign key integrity",
      "1NF → 2NF → 3NF progression",
    ],
  },
  {
    id: "sql-joins-and-grouping",
    domainId: "sql",
    order: 1,
    title: "Joins & Grouped Aggregations",
    summary:
      "Combine related tables reliably and summarize rows without losing unmatched records.",
    objectives: [
      "Predict row counts across INNER JOIN and LEFT JOIN outputs.",
      "Separate pre-aggregation filters (WHERE) from post-aggregation filters (HAVING).",
    ],
    prerequisites: ["Basic SELECT, FROM, and WHERE syntax"],
    lessonIds: ["understanding-joins", "grouping-and-having"],
    estimatedMinutes: 22,
    availability: "available",
    topicPreview: [
      "INNER vs LEFT JOIN row preservation",
      "ON condition vs WHERE filtering",
      "GROUP BY & HAVING execution order",
    ],
  },
];

export const ILLUSTRATIVE_LESSONS: readonly LearningLesson[] = [
  {
    id: "control-flow-and-functions",
    moduleId: "py-foundations",
    domainId: "python",
    order: 1,
    title: "Structuring Functions & Guard Clauses",
    summary:
      "Keep functions short, return values explicitly, and handle invalid or empty inputs at the top.",
    estimatedMinutes: 10,
    isIllustrative: true,
    sections: [
      {
        type: "paragraph",
        text: "When solving technical assessment tasks in Python, defects rarely come from exotic syntax. They come from deeply nested branches and missing return paths that quietly produce None on an unexpected input.",
      },
      {
        type: "heading",
        level: 2,
        id: "guard-clauses",
        text: "Prefer guard clauses over deep nesting",
      },
      {
        type: "paragraph",
        text: "A guard clause validates preconditions early and exits immediately. Keeping the main calculation unindented makes it much easier to read and trace under time pressure.",
      },
      {
        type: "code",
        language: "python",
        filename: "average_scores.py",
        caption: "Illustrative example comparing explicit early return for empty collections.",
        code: `# Handle empty input before computing an average
def safe_average(values: list[float]) -> float | None:
    if not values:
        return None

    total = 0.0
    for value in values:
        total += value

    return round(total / len(values), 2)`,
      },
      {
        type: "callout",
        label: "Why this matters",
        body: "Returning None explicitly on an empty list signals missing data instead of raising ZeroDivisionError or fabricating a misleading 0.0 score.",
      },
      {
        type: "heading",
        level: 2,
        id: "return-path-flow",
        text: "Execution flow checklist",
      },
      {
        type: "diagram",
        caption: "Linear function flow recommended for small assessment helpers.",
        steps: [
          {
            title: "1. Validate input",
            detail: "Check empty sequences, negative limits, or missing keys first.",
          },
          {
            title: "2. Transform or accumulate",
            detail: "Keep the core loop focused on one clear responsibility.",
          },
          {
            title: "3. Return explicitly",
            detail: "Ensure every branch returns a consistent, documented type.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "common-pitfalls",
        text: "Common pitfalls to avoid",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Printing a result inside a helper function instead of returning it to the caller or test harness.",
          "Mutating an input list in place when callers expect the original sequence to remain unchanged.",
          "Mixing unrelated parsing, calculation, and formatting steps inside one large function.",
        ],
      },
    ],
    keyConcepts: [
      "Guard clauses eliminate deep nesting and expose edge-case assumptions immediately.",
      "Always ensure every code path returns an intentional value rather than implicit None.",
      "Pure helpers (input → output, no hidden side effects) are far easier to test deterministically.",
    ],
    relatedTopics: [
      {
        label: "Debugging Edge Cases",
        detail: "Next lesson in Control Flow & Functions",
        to: "/learning/python/py-foundations/debugging-edge-cases",
      },
      {
        label: "Arrays, Hashing & Complexity",
        detail: "Planned DSA module building on clean Python helpers",
        to: "/learning/dsa/dsa-arrays-and-complexity",
      },
    ],
    practiceRefs: [
      {
        id: "prac-py-guards",
        kind: "topic_practice",
        label: "Practise this topic",
        description:
          "Apply guard clauses and explicit return paths in future Python exercises.",
        to: "/assessments",
        boundaryNote: "Coding workspace arrives in Milestone 6.",
      },
      {
        id: "prac-py-review",
        kind: "related_review",
        label: "Review related gaps",
        description: "Check where Python fundamentals connect to your skill profile.",
        to: "/intelligence",
        boundaryNote: "Diagnostic gap mapping arrives in Milestone 7.",
      },
    ],
  },
  {
    id: "debugging-edge-cases",
    moduleId: "py-foundations",
    domainId: "python",
    order: 2,
    title: "Tracing Edge Cases Methodically",
    summary:
      "Isolate failing test cases across empty, single-element, duplicate, and boundary inputs.",
    estimatedMinutes: 10,
    isIllustrative: true,
    sections: [
      {
        type: "paragraph",
        text: "Passing one sample input does not verify a function. Structured debugging checks a small, repeatable matrix of boundary inputs before submitting a solution.",
      },
      {
        type: "heading",
        level: 2,
        id: "edge-case-matrix",
        text: "Core boundary categories",
      },
      {
        type: "table",
        caption: "Illustrative edge-case checklist for sequence-processing functions.",
        headers: ["Category", "Example Input", "What Often Breaks"],
        rows: [
          ["Empty", "[]", "IndexError or ZeroDivisionError"],
          ["Single element", "[42]", "Loop range(len(xs) - 1) never runs"],
          ["Duplicates", "[3, 3, 3]", "Strict < comparisons skip valid ties"],
          ["Negative values", "[-10, -2]", "Initializing best = 0 instead of first item"],
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "fixing-initialization",
        text: "Tracing an initialization defect",
      },
      {
        type: "code",
        language: "python",
        filename: "max_value.py",
        caption: "Initializing best from the first element avoids failing on all-negative inputs.",
        code: `def find_max(values: list[int]) -> int | None:
    if not values:
        return None

    best = values[0]
    for item in values[1:]:
        if item > best:
            best = item

    return best`,
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Reproduce the failure using the smallest input that triggers the wrong output.",
          "Inspect state right before the branch or loop iteration where values diverge.",
          "Fix the underlying assumption, then re-check every row of your boundary table.",
        ],
      },
    ],
    keyConcepts: [
      "Always test empty, single-element, duplicate, and negative inputs when applicable.",
      "Initialize tracking variables from actual data (values[0]) instead of arbitrary zeros.",
      "Shrink failing cases down to the minimum input before changing code.",
    ],
    relatedTopics: [
      {
        label: "Structuring Functions & Guard Clauses",
        detail: "Previous lesson in Control Flow & Functions",
        to: "/learning/python/py-foundations/control-flow-and-functions",
      },
      {
        label: "Grouping & HAVING in SQL",
        detail: "Compare edge-case NULL handling in relational aggregations",
        to: "/learning/sql/sql-joins-and-grouping/grouping-and-having",
      },
    ],
    practiceRefs: [
      {
        id: "prac-py-debug",
        kind: "related_assessment",
        label: "Open Assessments",
        description:
          "Deterministic test suites verify hidden edge cases once the Assessment Workspace launches.",
        to: "/assessments",
        boundaryNote: "Sandboxed execution arrives in Milestone 6.",
      },
    ],
  },
  {
    id: "understanding-joins",
    moduleId: "sql-joins-and-grouping",
    domainId: "sql",
    order: 1,
    title: "INNER vs. LEFT JOIN Semantics",
    summary:
      "Predict which rows remain matched, padded with NULLs, or excluded when joining normalized tables.",
    estimatedMinutes: 12,
    isIllustrative: true,
    sections: [
      {
        type: "paragraph",
        text: "Relational schemas split entities across tables to prevent duplication. Choosing the wrong join type silently drops records—one of the most frequent causes of SQL mismatch errors in practical tests.",
      },
      {
        type: "heading",
        level: 2,
        id: "join-comparison",
        text: "Comparing common join types",
      },
      {
        type: "table",
        caption: "Illustrative summary of row preservation across join operations.",
        headers: ["Join Type", "Unmatched Left Rows", "Unmatched Right Rows"],
        rows: [
          ["INNER JOIN", "Excluded", "Excluded"],
          ["LEFT JOIN", "Kept (NULLs on right)", "Excluded"],
          ["RIGHT JOIN", "Excluded", "Kept (NULLs on left)"],
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "left-join-example",
        text: "Preserving students without attempts",
      },
      {
        type: "code",
        language: "sql",
        filename: "student_attempts.sql",
        caption: "LEFT JOIN preserves every student even when no attempt row exists yet.",
        code: `-- Count attempts per student without dropping students who have zero rows
SELECT
    s.student_id,
    s.full_name,
    COUNT(a.attempt_id) AS attempt_count
FROM students AS s
LEFT JOIN diagnostic_attempts AS a
    ON a.student_id = s.student_id
GROUP BY s.student_id, s.full_name
ORDER BY s.student_id;`,
      },
      {
        type: "callout",
        label: "COUNT(*) vs COUNT(column)",
        body: "Use COUNT(a.attempt_id) rather than COUNT(*) after a LEFT JOIN: COUNT(*) counts the NULL-padded row as 1, while COUNT(a.attempt_id) correctly returns 0.",
      },
    ],
    keyConcepts: [
      "LEFT JOIN keeps every row from the left table and fills missing right columns with NULL.",
      "Putting a right-table filter inside WHERE turns a LEFT JOIN into an effective INNER JOIN unless NULLs are preserved.",
      "COUNT(right_table.id) avoids counting unmatched NULL-padded rows as 1.",
    ],
    relatedTopics: [
      {
        label: "WHERE, GROUP BY & HAVING",
        detail: "Next lesson in Joins & Grouped Aggregations",
        to: "/learning/sql/sql-joins-and-grouping/grouping-and-having",
      },
      {
        label: "DBMS Normalization Basics",
        detail: "Planned module explaining why tables are split in the first place",
        to: "/learning/dbms/dbms-normalization-basics",
      },
    ],
    practiceRefs: [
      {
        id: "prac-sql-joins",
        kind: "topic_practice",
        label: "Practise this topic",
        description:
          "Write and test SQL queries against isolated PostgreSQL schemas in Milestone 6.",
        to: "/assessments",
        boundaryNote: "SQL assessment workspace arrives in Milestone 6.",
      },
    ],
  },
  {
    id: "grouping-and-having",
    moduleId: "sql-joins-and-grouping",
    domainId: "sql",
    order: 2,
    title: "WHERE, GROUP BY & HAVING Execution Order",
    summary:
      "Separate row-level filtering from group-level filtering to avoid subtle aggregation mistakes.",
    estimatedMinutes: 10,
    isIllustrative: true,
    sections: [
      {
        type: "paragraph",
        text: "SQL clauses are written in one order (SELECT … FROM … WHERE … GROUP BY … HAVING), yet logically evaluated in another. Understanding logical evaluation order makes aggregate debugging straightforward.",
      },
      {
        type: "diagram",
        caption: "Logical evaluation order for grouped queries.",
        steps: [
          {
            title: "1. FROM & JOIN",
            detail: "Combine source tables into the candidate row set.",
          },
          {
            title: "2. WHERE",
            detail: "Filter individual rows before groups are formed.",
          },
          {
            title: "3. GROUP BY",
            detail: "Partition remaining rows by the grouping keys.",
          },
          {
            title: "4. HAVING",
            detail: "Keep only groups satisfying aggregate predicates.",
          },
        ],
      },
      {
        type: "code",
        language: "sql",
        filename: "active_topics.sql",
        caption: "Filter invalid records in WHERE, then filter group counts in HAVING.",
        code: `SELECT
    topic_id,
    COUNT(*) AS completed_checks
FROM attempt_answers
WHERE status = 'completed'
GROUP BY topic_id
HAVING COUNT(*) >= 3
ORDER BY completed_checks DESC;`,
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Aggregate functions like COUNT() or AVG() belong in HAVING, never in WHERE.",
          "Filtering rows in WHERE before grouping reduces work and keeps group summaries accurate.",
          "Include every non-aggregated SELECT column in GROUP BY for portable, standard SQL.",
        ],
      },
    ],
    keyConcepts: [
      "WHERE filters individual rows before grouping; HAVING filters summarized groups afterward.",
      "Every non-aggregated expression in SELECT should appear in GROUP BY.",
      "Check logical evaluation order whenever an aggregate returns unexpected counts.",
    ],
    relatedTopics: [
      {
        label: "INNER vs. LEFT JOIN Semantics",
        detail: "Previous lesson in Joins & Grouped Aggregations",
        to: "/learning/sql/sql-joins-and-grouping/understanding-joins",
      },
      {
        label: "Skill Intelligence",
        detail: "See where SQL topic gaps will surface after diagnostics",
        to: "/intelligence",
      },
    ],
    practiceRefs: [
      {
        id: "prac-sql-having",
        kind: "related_assessment",
        label: "Open Assessments",
        description:
          "Practical SQL grading compares result sets deterministically once Milestone 6 is built.",
        to: "/assessments",
        boundaryNote: "SQL runner arrives in Milestone 6.",
      },
    ],
  },
];
