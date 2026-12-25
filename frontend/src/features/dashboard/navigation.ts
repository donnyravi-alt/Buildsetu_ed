import {
  Award,
  BookOpen,
  Code2,
  Compass,
  LayoutDashboard,
  Map,
  Settings,
  TrendingUp,
  User,
  type LucideIcon,
} from "lucide-react";

export type WorkspaceNavGroup = "primary" | "account";

export type WorkspaceRoutePath =
  | "/dashboard"
  | "/learning"
  | "/assessments"
  | "/intelligence"
  | "/roadmap"
  | "/progress"
  | "/achievements"
  | "/profile"
  | "/settings";

export interface WorkspaceNavItem {
  id: string;
  label: string;
  path: WorkspaceRoutePath;
  group: WorkspaceNavGroup;
  icon: LucideIcon;
  eyebrow: string;
  pageTitle: string;
  description: string;
  plannedMilestone: string;
  plannedCapabilities: readonly string[];
  emptyTitle: string;
  emptyDescription: string;
  emptyNote: string;
}

/**
 * Single source of truth for workspace navigation, protected routes, and foundation metadata.
 * App.tsx, Sidebar, MobileNavigation, Topbar, and foundation views all derive from this module.
 */
export const PRIMARY_NAV_ITEMS: readonly WorkspaceNavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/dashboard",
    group: "primary",
    icon: LayoutDashboard,
    eyebrow: "Discover · Develop · Demonstrate · Rise",
    pageTitle: "ASCENDARY Student Readiness Workspace",
    description:
      "The shared application shell is established here. Student readiness metrics, domain progress, and next steps will connect once Milestones 4 through 6 and backend APIs are complete.",
    plannedMilestone: "Milestone 4",
    plannedCapabilities: [
      "Readiness overview backed by verified assessments",
      "Per-domain progression across Python, DSA, DBMS, and SQL",
      "Active study goals and next recommended actions",
    ],
    emptyTitle: "No workspace activity yet",
    emptyDescription:
      "Diagnostic scores, practice history, and readiness indicators will appear here once assessment workflows are connected. No placeholder metrics are fabricated.",
    emptyNote: "Pending Milestone 4 and /api/v1/readiness",
  },
  {
    id: "learning",
    label: "Learning",
    path: "/learning",
    group: "primary",
    icon: BookOpen,
    eyebrow: "Develop · Learning Workspace",
    pageTitle: "Learning",
    description:
      "Structured learning paths, topic-level lessons, and targeted practice activities will live here inside the shared workspace shell.",
    plannedMilestone: "Milestone 5",
    plannedCapabilities: [
      "Topic-based microlearning modules mapped to diagnosed weak areas",
      "Curated study resources across Python, DSA, DBMS, and SQL",
      "Honest module status tracking aligned with backend completion records",
    ],
    emptyTitle: "Learning paths are not active yet",
    emptyDescription:
      "Targeted lessons and resource tracks will be introduced in Milestone 5 once recommendation API contracts are integrated.",
    emptyNote: "Pending Milestone 5 and /api/v1/learning/recommendations",
  },
  {
    id: "assessments",
    label: "Assessments",
    path: "/assessments",
    group: "primary",
    icon: Code2,
    eyebrow: "Demonstrate · Assessment Workspace",
    pageTitle: "Assessments",
    description:
      "This route is reserved for the dedicated diagnostic and practical verification workspace. No code editor or grading engine is mounted in the dashboard foundation.",
    plannedMilestone: "Milestone 6",
    plannedCapabilities: [
      "Diagnostic MCQ assessments with versioned snapshots",
      "Split-pane Python and SQL challenge workspace with public test output",
      "Asynchronous sandboxed submission status and deterministic evaluation",
    ],
    emptyTitle: "Assessment workspace reserved",
    emptyDescription:
      "Interactive problem descriptions, code editing, and sandboxed submission tracking will be built in Milestone 6 following the approved split-workspace architecture.",
    emptyNote: "Pending Milestone 6 and /api/v1/diagnostics + /api/v1/submissions",
  },
  {
    id: "intelligence",
    label: "Skill Intelligence",
    path: "/intelligence",
    group: "primary",
    icon: Compass,
    eyebrow: "Discover · Skill Intelligence",
    pageTitle: "Skill Intelligence",
    description:
      "Dedicated to ASCENDARY's original evidence-backed competency view, linking assessment outcomes to topic-level strengths, gaps, and clear next steps.",
    plannedMilestone: "Milestone 7",
    plannedCapabilities: [
      "Topic-level skill-gap diagnosis derived from deterministic rubrics",
      "Competency mapping explaining how assessments support each conclusion",
      "Prioritized learning recommendations separated clearly from official grades",
    ],
    emptyTitle: "Skill intelligence awaiting evidence",
    emptyDescription:
      "No skill ratings or gap analyses are generated yet. This module will surface deterministic competency evidence once diagnostic assessments are live.",
    emptyNote: "Pending Milestone 7 and /api/v1/gaps",
  },
  {
    id: "roadmap",
    label: "Roadmap",
    path: "/roadmap",
    group: "primary",
    icon: Map,
    eyebrow: "Develop · Structured Path",
    pageTitle: "Roadmap",
    description:
      "A sequenced preparation view connecting diagnosed subtopics, focused learning blocks, and re-verification checkpoints.",
    plannedMilestone: "Milestone 5 / 7",
    plannedCapabilities: [
      "Ordered milestones across Python, DSA, DBMS, and SQL fundamentals",
      "Dependencies between prerequisite concepts and verification tasks",
      "Clear next-step focus without overwhelming learners with unrelated topics",
    ],
    emptyTitle: "No personalized roadmap generated",
    emptyDescription:
      "Roadmaps will be constructed from actual diagnostic results rather than static dummy checklists.",
    emptyNote: "Pending diagnostic baseline integration",
  },
  {
    id: "progress",
    label: "Progress",
    path: "/progress",
    group: "primary",
    icon: TrendingUp,
    eyebrow: "Rise · Longitudinal View",
    pageTitle: "Progress",
    description:
      "Track verified attempts, topic improvements over time, and repeatable competency growth once assessments run against persistent storage.",
    plannedMilestone: "Milestone 8",
    plannedCapabilities: [
      "Attempt and submission history grounded in stored evaluation snapshots",
      "Before-and-after comparisons on previously weak subtopics",
      "Clear separation between completed attempts and pending evaluations",
    ],
    emptyTitle: "No recorded progress yet",
    emptyDescription:
      "Longitudinal trends and attempt logs will populate strictly from real completed submissions. No synthetic streaks or charts are displayed.",
    emptyNote: "Pending Milestone 8 and backend persistence",
  },
  {
    id: "achievements",
    label: "Achievements",
    path: "/achievements",
    group: "primary",
    icon: Award,
    eyebrow: "Demonstrate · Verified Milestones",
    pageTitle: "Achievements",
    description:
      "Future home for evidence-backed verification milestones earned strictly through passing deterministic practical checks.",
    plannedMilestone: "Milestone 8",
    plannedCapabilities: [
      "Verification records tied to reproducible assessment criteria",
      "Domain milestone summaries across Python, DSA, DBMS, and SQL",
      "No unverified completion badges or synthetic leaderboards",
    ],
    emptyTitle: "No verified achievements yet",
    emptyDescription:
      "Achievements are issued strictly from verified practical evaluations. Complete future assessments to earn verifiable records here.",
    emptyNote: "Pending deterministic verification backend",
  },
];

export const ACCOUNT_NAV_ITEMS: readonly WorkspaceNavItem[] = [
  {
    id: "profile",
    label: "Profile",
    path: "/profile",
    group: "account",
    icon: User,
    eyebrow: "Account · Identity",
    pageTitle: "Profile",
    description:
      "View the verified session identity returned by authentication. Editable CSE/IT profile fields will connect in Milestone 8 once backend persistence is available.",
    plannedMilestone: "Milestone 8",
    plannedCapabilities: [
      "Academic stream, graduation cohort, and target technical focus fields",
      "Linked OAuth sign-in methods managed by the backend",
      "Consistent profile updates via PUT /api/v1/profile",
    ],
    emptyTitle: "Extended profile fields pending",
    emptyDescription:
      "Additional student profile details and editing controls will connect once the backend profile contract is live.",
    emptyNote: "Pending Milestone 8 and /api/v1/profile",
  },
  {
    id: "settings",
    label: "Settings",
    path: "/settings",
    group: "account",
    icon: Settings,
    eyebrow: "Account · Preferences",
    pageTitle: "Settings",
    description:
      "Account preferences, notification controls, and session management will live here. Theme switching remains deferred until after the core frontend milestones.",
    plannedMilestone: "Milestone 8",
    plannedCapabilities: [
      "Notification preferences backed by server-side delivery rules",
      "Session security overview and linked account visibility",
      "Accessibility and motion preferences",
    ],
    emptyTitle: "Workspace preferences pending",
    emptyDescription:
      "Configurable settings will appear here once backend preference storage is implemented. Light/dark theme toggling is intentionally deferred past Milestone 9.",
    emptyNote: "Theme mode deferred · Pending Milestone 8",
  },
];

export const ALL_NAV_ITEMS: readonly WorkspaceNavItem[] = [
  ...PRIMARY_NAV_ITEMS,
  ...ACCOUNT_NAV_ITEMS,
];

export const PROTECTED_APP_PATHS: readonly WorkspaceRoutePath[] = ALL_NAV_ITEMS.map(
  (item) => item.path
);

export const INITIAL_SKILL_DOMAINS = [
  {
    id: "python",
    name: "Python",
    focus: "Core syntax, functions, debugging, and data handling",
  },
  {
    id: "dsa",
    name: "Data Structures & Algorithms",
    focus: "Problem solving, complexity awareness, and core structures",
  },
  {
    id: "dbms",
    name: "DBMS",
    focus: "Normalization, indexing, transactions, and schema design",
  },
  {
    id: "sql",
    name: "SQL",
    focus: "Joins, aggregations, subqueries, and result-set accuracy",
  },
] as const;

export const CORE_JOURNEY_CARDS = [
  {
    stage: "Discover",
    title: "Diagnose topic gaps",
    description: "Pinpoint weak subtopics across Python, DSA, DBMS, and SQL before spending hours guessing what to study.",
    to: "/intelligence" as WorkspaceRoutePath,
    ctaLabel: "Open Skill Intelligence",
  },
  {
    stage: "Develop",
    title: "Target focused lessons",
    description: "Pair diagnosed gaps with structured microlearning modules and deliberate topic-level practice.",
    to: "/learning" as WorkspaceRoutePath,
    ctaLabel: "Open Learning",
  },
  {
    stage: "Demonstrate",
    title: "Verify practical ability",
    description: "Run Python and SQL solutions against deterministic test cases inside an isolated execution workflow.",
    to: "/assessments" as WorkspaceRoutePath,
    ctaLabel: "Open Assessments",
  },
  {
    stage: "Rise",
    title: "Track readiness calmly",
    description: "Follow structured preparation milestones and review longitudinal evidence as assessments are completed.",
    to: "/roadmap" as WorkspaceRoutePath,
    ctaLabel: "Open Roadmap",
  },
] as const;

export function getWorkspaceRouteMeta(pathname: string): WorkspaceNavItem {
  const matched = ALL_NAV_ITEMS.find(
    (item) => pathname === item.path || pathname.startsWith(`${item.path}/`)
  );
  return matched ?? PRIMARY_NAV_ITEMS[0];
}
