import type {
  SettingsSaveResult,
  SettingsSnapshot,
  UserSettingsData,
} from "../types/settings";

/**
 * Persistent settings endpoints are not yet defined in docs/architecture/api-contracts.md.
 * Authentication sign-out and password reset reuse existing authService routes.
 */
export const IS_SETTINGS_BACKEND_CONNECTED = false;

export const DEFAULT_USER_SETTINGS: UserSettingsData = {
  appearance: {
    theme: "light",
  },
  notifications: {
    learningReminders: false,
    assessmentNotifications: true,
    progressUpdates: true,
    achievementNotifications: true,
    productAnnouncements: false,
  },
  privacy: {
    profileVisibility: "private",
  },
};

export function getInitialSettingsSnapshot(): SettingsSnapshot {
  return {
    status: "ready",
    data: {
      appearance: { ...DEFAULT_USER_SETTINGS.appearance },
      notifications: { ...DEFAULT_USER_SETTINGS.notifications },
      privacy: { ...DEFAULT_USER_SETTINGS.privacy },
    },
  };
}

/**
 * Contract boundary for persisting user settings.
 * Returns honest unavailable feedback without writing fake persistence to localStorage/sessionStorage.
 */
export async function saveUserSettings(
  _settings: UserSettingsData
): Promise<SettingsSaveResult> {
  void _settings;
  return {
    status: "unavailable",
    message:
      "Preference persistence is unavailable until a backend settings endpoint is connected. Form selections remain active only in current React memory.",
  };
}
