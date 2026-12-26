/**
 * Strict TypeScript models for Milestone 8 Module 4 — Profile (/profile).
 */

export interface StudentProfileData {
  fullName: string;
  email: string;
  emailVerified: boolean;
  phone: string;
  location: string;
  avatarUrl: string;
  bio: string;
  institution: string;
  degree: string;
  branch: string;
  graduationYear: string;
  currentAcademicYear: string;
  careerInterests: string;
  areasOfInterest: string;
  preferredDomains: readonly ("Python" | "DSA" | "DBMS" | "SQL")[];
  portfolioUrl: string;
  githubUrl: string;
  linkedinUrl: string;
}

export type ProfileLoadStatus = "ready" | "loading" | "error" | "unavailable";

export type ProfileSaveStatus =
  | "idle"
  | "saving"
  | "saved"
  | "unavailable"
  | "error";

export interface ProfileSnapshot {
  status: ProfileLoadStatus;
  profile: StudentProfileData | null;
  completionLabel: string | null;
  errorMessage?: string;
}

export interface ProfileSaveResult {
  status: ProfileSaveStatus;
  message: string;
  profile?: StudentProfileData;
}
