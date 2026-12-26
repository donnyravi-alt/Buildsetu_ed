/**
 * Strict TypeScript models for Milestone 8 Module 3 — Achievements (/achievements).
 */

export type AchievementCategoryId =
  | "learning"
  | "assessments"
  | "skills"
  | "milestones"
  | "consistency"
  | "projects";

export interface AchievementCategoryMeta {
  id: AchievementCategoryId;
  label: string;
}

export type AchievementStatusKind =
  | "earned"
  | "in_progress"
  | "locked"
  | "unavailable";

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  categoryId: AchievementCategoryId;
  status: AchievementStatusKind;
  requirement: string;
  recognitionDetail: string;
  awardDate: string | null;
  isIllustrative: boolean;
}

export interface CertificateRecord {
  id: string;
  title: string;
  description: string;
  issuedDate: string | null;
  certificateIdentifier: string | null;
  /** Strictly null until an actual backend-generated certificate file exists. */
  fileUrl: string | null;
  status: "issued" | "unavailable";
  isIllustrative: boolean;
}

export type AchievementsLoadStatus =
  | "ready"
  | "loading"
  | "error"
  | "empty"
  | "unavailable";

export interface AchievementsSnapshot {
  status: AchievementsLoadStatus;
  summary: string;
  isIllustrative: boolean;
  categories: readonly AchievementCategoryMeta[];
  achievements: readonly AchievementItem[];
  certificates: readonly CertificateRecord[];
  errorMessage?: string;
}
