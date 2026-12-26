import {
  ArrowLeft,
  KeyRound,
  LogOut,
  Monitor,
  Moon,
  Shield,
  SlidersHorizontal,
  Sun,
} from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useOptionalTheme } from "../../../app/theme/useTheme";
import {
  EmptyState,
  ErrorState,
  LoadingState,
  PageHeader,
} from "../../../components/ui/workspace";
import {
  DEFAULT_USER_SETTINGS,
  getInitialSettingsSnapshot,
  saveUserSettings,
} from "../../../services/settingsService";
import type {
  ProfileVisibility,
  SettingsSaveResult,
  SettingsSectionId,
  SettingsSnapshot,
  ThemePreference,
  UserSettingsData,
} from "../../../types/settings";
import { useOptionalAuth } from "../../auth/context/useAuth";

export interface SettingsPageProps {
  /** Optional snapshot/save overrides strictly for testing loading/error/save/unavailable states. */
  snapshotOverride?: SettingsSnapshot;
  onSaveOverride?: (data: UserSettingsData) => Promise<SettingsSaveResult>;
  onRetry?: () => void;
}

const SECTIONS: readonly { id: SettingsSectionId; label: string }[] = [
  { id: "account", label: "Account" },
  { id: "appearance", label: "Appearance" },
  { id: "notifications", label: "Notifications" },
  { id: "privacy", label: "Privacy" },
  { id: "security", label: "Security" },
];

const THEME_CHOICES = [
  {
    id: "light" as ThemePreference,
    title: "Light",
    note: "Warm ivory canvas with forest navigation and bronze accents.",
    icon: Sun,
  },
  {
    id: "dark" as ThemePreference,
    title: "Dark",
    note: "Deep forest workspace palette calibrated for low-glare reading.",
    icon: Moon,
  },
  {
    id: "system" as ThemePreference,
    title: "System",
    note: "Follows your operating system light or dark preference live.",
    icon: Monitor,
  },
] as const;

/**
 * Account Settings & Preferences Centre mounted at /settings.
 * Appearance controls are wired directly to the live global ThemeProvider.
 * Backend-dependent notifications, privacy, and server sync remain honest.
 */
export function SettingsPage({
  snapshotOverride,
  onSaveOverride,
  onRetry,
}: SettingsPageProps) {
  const auth = useOptionalAuth();
  const globalTheme = useOptionalTheme();
  const navigate = useNavigate();

  const snapshot = snapshotOverride ?? getInitialSettingsSnapshot();
  const initialData = snapshot.data ?? DEFAULT_USER_SETTINGS;

  const [activeSection, setActiveSection] =
    useState<SettingsSectionId>("account");
  const [savedBaseline, setSavedBaseline] =
    useState<UserSettingsData>(initialData);
  const [draft, setDraft] = useState<UserSettingsData>(initialData);
  const [saveResult, setSaveResult] = useState<SettingsSaveResult | null>(null);
  const [saving, setSaving] = useState(false);

  const selectedTheme: ThemePreference =
    globalTheme?.preference ?? draft.appearance.theme;

  const hasUnsavedChanges =
    JSON.stringify({ ...draft, appearance: { theme: draft.appearance.theme } }) !==
    JSON.stringify(savedBaseline);

  const handleThemeSelect = (next: ThemePreference) => {
    setDraft((prev) => ({ ...prev, appearance: { theme: next } }));
    globalTheme?.setPreference(next);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload: UserSettingsData = {
        ...draft,
        appearance: { theme: selectedTheme },
      };
      const res = onSaveOverride
        ? await onSaveOverride(payload)
        : await saveUserSettings(payload);
      setSaveResult(res);
      if (res.status === "saved") {
        setSavedBaseline(payload);
      }
    } catch {
      setSaveResult({
        status: "error",
        message: "Settings update failed before reaching the backend.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setDraft(savedBaseline);
    setSaveResult(null);
  };

  const handleSignOut = async () => {
    if (!auth) return;
    await auth.signOut();
    navigate("/login", { replace: true });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Account · Preferences"
        title="Settings"
        description="Manage account details, live theme appearance, notifications, privacy visibility, and authentication security."
        actions={
          <Link
            to="/dashboard"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-panel px-3 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Dashboard</span>
          </Link>
        }
      />

      {snapshot.status === "loading" ? (
        <LoadingState label="Loading settings…" rows={4} />
      ) : snapshot.status === "error" ? (
        <ErrorState
          title="Unable to load settings"
          description={
            snapshot.errorMessage ??
            "Could not load preferences right now. Please try again."
          }
          onRetry={onRetry}
        />
      ) : snapshot.status === "unavailable" || !snapshot.data ? (
        <EmptyState
          icon={SlidersHorizontal}
          title="Settings unavailable"
          description="Preference storage is currently offline until backend endpoints connect."
        />
      ) : (
        <div className="space-y-5">
          {/* Section tabs */}
          <div
            role="tablist"
            aria-label="Settings sections"
            className="flex flex-wrap gap-1.5 border-b border-line pb-3"
          >
            {SECTIONS.map((sec) => {
              const selected = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveSection(sec.id)}
                  className={`inline-flex h-9 items-center rounded-md border px-3.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                    selected
                      ? "border-action-bg bg-action-bg text-action-fg"
                      : "border-line bg-panel text-ink-body hover:border-line-strong hover:text-ink-primary"
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
          </div>

          {hasUnsavedChanges && (
            <div
              role="status"
              className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-status-warning-border bg-status-warning-bg px-4 py-2.5 text-xs text-ink-body"
            >
              <span>
                You have unsaved preference changes in the current session.
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={saving}
                  className="inline-flex h-8 items-center rounded-md border border-line bg-panel px-3 font-medium text-ink-body hover:border-line-strong"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => void handleSave()}
                  disabled={saving}
                  className="inline-flex h-8 items-center rounded-md bg-action-bg px-3 font-medium text-action-fg hover:bg-action-hover disabled:bg-action-disabled-bg disabled:text-action-disabled-fg"
                >
                  {saving ? "Saving…" : "Save preferences"}
                </button>
              </div>
            </div>
          )}

          {saveResult && (
            <div
              role={saveResult.status === "error" ? "alert" : "status"}
              className={`rounded-md border px-4 py-3 text-xs leading-relaxed ${
                saveResult.status === "saved"
                  ? "border-status-success-border bg-status-success-bg text-status-success-fg"
                  : saveResult.status === "error"
                    ? "border-status-error-border bg-status-error-bg text-status-error-fg"
                    : "border-line bg-subtle text-ink-muted"
              }`}
            >
              {saveResult.message}
            </div>
          )}

          {/* Section Content Panel */}
          <div
            role="tabpanel"
            className="rounded-lg border border-line bg-panel p-6 shadow-ws-sm"
          >
            {activeSection === "account" && (
              <section aria-label="Account settings" className="space-y-4">
                <h2 className="font-display text-base font-semibold text-ink-primary">
                  Account settings
                </h2>
                <dl className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-3">
                  <div className="bg-canvas p-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                      Signed-in email
                    </dt>
                    <dd className="mt-1 break-all text-sm font-medium text-ink-primary">
                      {auth?.user?.email ?? "No active session (Preview mode)"}
                    </dd>
                  </div>
                  <div className="bg-canvas p-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                      Account status
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-ink-body">
                      {auth?.user
                        ? auth.user.emailVerified
                          ? "Active · Verified"
                          : "Active · Verification pending"
                        : "Unauthenticated preview"}
                    </dd>
                  </div>
                  <div className="bg-canvas p-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                      Student profile
                    </dt>
                    <dd className="mt-1">
                      <Link
                        to="/profile"
                        className="text-xs font-medium text-ink-primary underline decoration-line underline-offset-4 hover:decoration-focus-ring"
                      >
                        Open Profile page
                      </Link>
                    </dd>
                  </div>
                </dl>
              </section>
            )}

            {activeSection === "appearance" && (
              <section aria-label="Appearance preferences" className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-base font-semibold text-ink-primary">
                    Appearance preferences
                  </h2>
                  {globalTheme && (
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                      Active theme: {globalTheme.resolvedTheme}
                    </span>
                  )}
                </div>
                <p className="text-xs leading-relaxed text-ink-muted">
                  Choose Light, Dark, or System mode. Changes apply immediately
                  across the workspace and persist locally in this browser.
                  Authentication pages preserve ASCENDARY’s deep-forest
                  backdrop in both modes.
                </p>

                <div
                  role="radiogroup"
                  aria-label="Theme preference"
                  className="grid gap-3 sm:grid-cols-3"
                >
                  {THEME_CHOICES.map((option) => {
                    const selected = selectedTheme === option.id;
                    const Icon = option.icon;
                    return (
                      <label
                        key={option.id}
                        className={`cursor-pointer rounded-md border p-4 transition-colors ${
                          selected
                            ? "border-action-bg bg-subtle"
                            : "border-line bg-canvas hover:border-line-strong"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <input
                            type="radio"
                            name="theme-preference"
                            value={option.id}
                            checked={selected}
                            onChange={() => handleThemeSelect(option.id)}
                            style={{ accentColor: "rgb(var(--asc-rgb-action-primary-bg))" }}
                            className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-ring"
                          />
                          <Icon
                            size={15}
                            aria-hidden="true"
                            className={
                              selected ? "text-ink-primary" : "text-ink-muted"
                            }
                          />
                          <span className="text-xs font-semibold text-ink-primary">
                            {option.title}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                          {option.note}
                        </p>
                      </label>
                    );
                  })}
                </div>
              </section>
            )}

            {activeSection === "notifications" && (
              <section
                aria-label="Notification preferences"
                className="space-y-4"
              >
                <h2 className="font-display text-base font-semibold text-ink-primary">
                  Notification preferences
                </h2>
                <p className="text-xs text-ink-muted">
                  Notification delivery rules require server-side scheduling
                  endpoints not yet connected.
                </p>

                <div className="divide-y divide-line overflow-hidden rounded-md border border-line">
                  {(
                    [
                      [
                        "learningReminders",
                        "Learning reminders",
                        "Study cadence prompts for incomplete modules.",
                      ],
                      [
                        "assessmentNotifications",
                        "Assessment notifications",
                        "Updates when queued execution jobs complete.",
                      ],
                      [
                        "progressUpdates",
                        "Progress updates",
                        "Summary notices when verified domain milestones update.",
                      ],
                      [
                        "achievementNotifications",
                        "Achievement notifications",
                        "Alerts when deterministic achievements unlock.",
                      ],
                      [
                        "productAnnouncements",
                        "Product announcements",
                        "Release notes for new ASCENDARY platform modules.",
                      ],
                    ] as const
                  ).map(([key, title, desc]) => (
                    <label
                      key={key}
                      className="flex cursor-pointer items-center justify-between gap-4 bg-canvas/50 p-4 transition-colors hover:bg-subtle/60"
                    >
                      <div>
                        <p className="text-xs font-semibold text-ink-primary">
                          {title}
                        </p>
                        <p className="text-xs text-ink-muted">{desc}</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={draft.notifications[key]}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            notifications: {
                              ...prev.notifications,
                              [key]: e.target.checked,
                            },
                          }))
                        }
                        style={{ accentColor: "rgb(var(--asc-rgb-action-primary-bg))" }}
                        className="h-4 w-4"
                      />
                    </label>
                  ))}
                </div>
              </section>
            )}

            {activeSection === "privacy" && (
              <section aria-label="Privacy settings" className="space-y-4">
                <h2 className="font-display text-base font-semibold text-ink-primary">
                  Privacy settings
                </h2>
                <div className="space-y-2">
                  <label
                    htmlFor="privacy-visibility"
                    className="block text-xs font-medium text-ink-primary"
                  >
                    Profile visibility preference
                  </label>
                  <select
                    id="privacy-visibility"
                    value={draft.privacy.profileVisibility}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        privacy: {
                          profileVisibility: e.target.value as ProfileVisibility,
                        },
                      }))
                    }
                    className="h-10 w-full max-w-sm rounded-md border border-line bg-input px-3 text-sm text-ink-body focus-visible:border-focus-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring/25"
                  >
                    <option value="private">
                      Private (Authenticated student only)
                    </option>
                    <option value="institution_cohort">
                      Verified institution cohort (future backend support)
                    </option>
                  </select>
                </div>

                <div className="rounded-md border border-line bg-canvas p-4 text-xs leading-relaxed text-ink-muted">
                  ASCENDARY never stores authentication credentials, submitted
                  assessment code, or unverified progress in browser storage.
                  Only your non-sensitive Light / Dark / System display
                  preference is saved locally under{" "}
                  <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[11px] text-ink-primary">
                    ascendary-theme
                  </code>
                  . Full data-export and deletion workflows require connected
                  backend APIs.
                </div>
              </section>
            )}

            {activeSection === "security" && (
              <section aria-label="Security settings" className="space-y-4">
                <h2 className="font-display text-base font-semibold text-ink-primary">
                  Security settings
                </h2>

                <div className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2">
                  <div className="flex flex-col justify-between bg-canvas p-5">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-ink-primary">
                        <KeyRound size={15} aria-hidden="true" />
                        <p className="text-xs font-semibold">
                          Password management
                        </p>
                      </div>
                      <p className="text-xs leading-relaxed text-ink-muted">
                        Reset or update credentials through the dedicated
                        recovery flow.
                      </p>
                    </div>
                    <Link
                      to="/forgot-password"
                      className="mt-4 inline-flex h-8 w-fit items-center rounded-md border border-line bg-panel px-3 text-xs font-medium text-ink-primary hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      Open password reset
                    </Link>
                  </div>

                  <div className="flex flex-col justify-between bg-canvas p-5">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-ink-primary">
                        <Shield size={15} aria-hidden="true" />
                        <p className="text-xs font-semibold">
                          Session sign out
                        </p>
                      </div>
                      <p className="text-xs leading-relaxed text-ink-muted">
                        {auth
                          ? "Sign out to clear your active session via the authentication service."
                          : "Disabled in local preview mode (no active session exists)."}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={!auth}
                      onClick={() => void handleSignOut()}
                      className="mt-4 inline-flex h-8 w-fit items-center gap-1.5 rounded-md bg-action-bg px-3 text-xs font-medium text-action-fg transition-colors hover:bg-action-hover disabled:cursor-not-allowed disabled:bg-action-disabled-bg disabled:text-action-disabled-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      <LogOut size={13} aria-hidden="true" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>

                <p className="text-xs text-ink-muted">
                  Active session history & login audit records are not
                  fabricated and will appear strictly once backend session
                  telemetry exists.
                </p>
              </section>
            )}

            {/* Server preference persistence controls */}
            {(activeSection === "appearance" ||
              activeSection === "notifications" ||
              activeSection === "privacy") && (
              <div className="mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-line pt-4">
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={!hasUnsavedChanges || saving}
                  className="inline-flex h-8 items-center rounded-md border border-line bg-canvas px-3 text-xs font-medium text-ink-body transition-colors hover:border-line-strong disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => void handleSave()}
                  disabled={saving}
                  className="inline-flex h-8 items-center rounded-md bg-action-bg px-3.5 text-xs font-medium text-action-fg transition-colors hover:bg-action-hover disabled:bg-action-disabled-bg disabled:text-action-disabled-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  {saving ? "Saving…" : "Save preferences"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
