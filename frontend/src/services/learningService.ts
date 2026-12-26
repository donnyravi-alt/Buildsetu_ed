import type {
  LearningDomainId,
  LearningDomainMeta,
  LearningLesson,
  LearningModuleMeta,
  LearningStateSnapshot,
  LessonNavigationLinks,
} from "../types/learning";
import {
  ILLUSTRATIVE_DOMAINS,
  ILLUSTRATIVE_LESSONS,
  ILLUSTRATIVE_MODULES,
} from "./learningFixtures";

/**
 * Clean Learning Workspace service boundary.
 *
 * Currently backed by isolated illustrative fixtures for layout & flow inspection.
 * Future backend integration maps to approved contracts in docs/architecture/api-contracts.md:
 * - GET /api/v1/learning/recommendations
 * - PATCH /api/v1/learning/recommendations/{id}
 *
 * Zero fabricated completion records, zero fake AI recommendations, and zero localStorage writes.
 */

export function getLearningDomains(): readonly LearningDomainMeta[] {
  return ILLUSTRATIVE_DOMAINS;
}

export function getLearningDomain(
  domainId: string | undefined
): LearningDomainMeta | null {
  if (!domainId) return null;
  return ILLUSTRATIVE_DOMAINS.find((d) => d.id === domainId) ?? null;
}

export function getAllLearningModules(): readonly LearningModuleMeta[] {
  return [...ILLUSTRATIVE_MODULES].sort((a, b) => a.order - b.order);
}

export function getModulesForDomain(
  domainId: LearningDomainId
): readonly LearningModuleMeta[] {
  return ILLUSTRATIVE_MODULES.filter((m) => m.domainId === domainId).sort(
    (a, b) => a.order - b.order
  );
}

export function getLearningModule(
  domainId: string | undefined,
  moduleId: string | undefined
): LearningModuleMeta | null {
  if (!domainId || !moduleId) return null;
  return (
    ILLUSTRATIVE_MODULES.find(
      (m) => m.domainId === domainId && m.id === moduleId
    ) ?? null
  );
}

export function getLessonsForModule(
  domainId: LearningDomainId,
  moduleId: string
): readonly LearningLesson[] {
  return ILLUSTRATIVE_LESSONS.filter(
    (l) => l.domainId === domainId && l.moduleId === moduleId
  ).sort((a, b) => a.order - b.order);
}

export function getLearningLesson(
  domainId: string | undefined,
  moduleId: string | undefined,
  lessonId: string | undefined
): LearningLesson | null {
  if (!domainId || !moduleId || !lessonId) return null;
  return (
    ILLUSTRATIVE_LESSONS.find(
      (l) =>
        l.domainId === domainId &&
        l.moduleId === moduleId &&
        l.id === lessonId
    ) ?? null
  );
}

export function getLessonNavigationLinks(
  lesson: LearningLesson
): LessonNavigationLinks {
  const orderedLessons = getLessonsForModule(lesson.domainId, lesson.moduleId);
  const index = orderedLessons.findIndex((l) => l.id === lesson.id);
  const prev = index > 0 ? orderedLessons[index - 1] : null;
  const next =
    index >= 0 && index < orderedLessons.length - 1
      ? orderedLessons[index + 1]
      : null;

  return {
    previous: prev
      ? {
          id: prev.id,
          title: prev.title,
          order: prev.order,
          to: `/learning/${lesson.domainId}/${lesson.moduleId}/${prev.id}`,
        }
      : null,
    next: next
      ? {
          id: next.id,
          title: next.title,
          order: next.order,
          to: `/learning/${lesson.domainId}/${lesson.moduleId}/${next.id}`,
        }
      : null,
    moduleTo: `/learning/${lesson.domainId}/${lesson.moduleId}`,
    domainTo: `/learning/${lesson.domainId}`,
  };
}

/**
 * Honest unpopulated student learning state.
 * Never fabricates completion percentages, streaks, or AI recommendations.
 */
export function getInitialLearningState(): LearningStateSnapshot {
  return {
    status: "empty",
    completionByLessonId: {},
    recommendedNextRef: null,
  };
}
