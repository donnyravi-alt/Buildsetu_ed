import type { WorkspaceRoutePath } from "../features/dashboard/navigation";

export type LearningDomainId = "python" | "dsa" | "dbms" | "sql";

export type ModuleAvailability = "available" | "planned";

export type LessonCompletionStatus = "not_started" | "in_progress" | "completed";

export interface LearningDomainMeta {
  id: LearningDomainId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  objectives: readonly string[];
  moduleIds: readonly string[];
}

export interface LearningModuleMeta {
  id: string;
  domainId: LearningDomainId;
  order: number;
  title: string;
  summary: string;
  objectives: readonly string[];
  prerequisites: readonly string[];
  lessonIds: readonly string[];
  /** Optional reading time in minutes; null when no published lesson duration exists. */
  estimatedMinutes: number | null;
  availability: ModuleAvailability;
  topicPreview: readonly string[];
}

export type LessonContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; id: string; text: string }
  | { type: "list"; ordered: boolean; items: readonly string[] }
  | {
      type: "code";
      language: "python" | "sql";
      filename?: string;
      caption?: string;
      code: string;
    }
  | { type: "callout"; label: string; body: string }
  | {
      type: "table";
      caption?: string;
      headers: readonly string[];
      rows: readonly (readonly string[])[];
    }
  | {
      type: "diagram";
      caption: string;
      steps: readonly { title: string; detail: string }[];
    };

export interface RelatedTopicRef {
  label: string;
  detail: string;
  to: string;
}

export interface PracticeReference {
  id: string;
  kind: "topic_practice" | "related_review" | "related_assessment";
  label: string;
  description: string;
  to: WorkspaceRoutePath | string;
  boundaryNote: string;
}

export interface LearningLesson {
  id: string;
  moduleId: string;
  domainId: LearningDomainId;
  order: number;
  title: string;
  summary: string;
  /** Reading estimate shown strictly when authored content supports it. */
  estimatedMinutes: number | null;
  /** True for isolated illustrative layout samples prior to backend curriculum APIs. */
  isIllustrative: boolean;
  sections: readonly LessonContentBlock[];
  keyConcepts: readonly string[];
  relatedTopics: readonly RelatedTopicRef[];
  practiceRefs: readonly PracticeReference[];
}

export interface RecommendedLearningRef {
  domainId: LearningDomainId;
  moduleId: string;
  lessonId?: string;
  title: string;
  reason: string;
}

export interface LearningStateSnapshot {
  status: "loading" | "empty" | "ready" | "error";
  completionByLessonId: Readonly<Record<string, LessonCompletionStatus>>;
  recommendedNextRef: RecommendedLearningRef | null;
  errorMessage?: string;
}

export interface LessonLinkTarget {
  id: string;
  title: string;
  order: number;
  to: string;
}

export interface LessonNavigationLinks {
  previous: LessonLinkTarget | null;
  next: LessonLinkTarget | null;
  moduleTo: string;
  domainTo: string;
}
