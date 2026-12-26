/**
 * Strict TypeScript models for Milestone 8 Module 5 — Settings (/settings).
 */

export type SettingsSectionId =
  | "account"
  | "appearance"
  | "notifications"
  | "privacy"
  | "security";

export type ThemePreference = "light" | "dark" | "system";

export type ProfileVisibility = "private" | "institution_cohort";

export interface UserSettingsData {
  appearance: {
    theme: ThemePreference;
  };
  notifications: {
    learningReminders: boolean;
    assessmentNotifications: boolean;
    progressUpdates: boolean;
    achievementNotifications: boolean;
    productAnnouncements: boolean;
  };
  privacy: {
    profileVisibility: ProfileVisibility;
  };
}

export type SettingsLoadStatus = "ready" | "loading" | "error" | "unavailable";

export type SettingsSaveStatus =
  | "idle"
  | "saving"
  | "saved"
  | "unavailable"
  | "error";

export interface SettingsSnapshot {
  status: SettingsLoadStatus;
  data: UserSettingsData | null;
  errorMessage?: string;
}

export interface SettingsSaveResult {
  status: SettingsSaveStatus;
  message: string;
}
