import { ArrowLeft, KeyRound, LogOut, Shield, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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

/**
 * Account Settings & Preferences Centre mounted at /settings.
 * Supports Account, Appearance, Notifications, Privacy, and Security without
 * pretending preferences are persisted before backend storage exists.
 */
export function SettingsPage({
  snapshotOverride,
  onSaveOverride,
  onRetry,
}: SettingsPageProps) {
  const auth = useOptionalAuth();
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

  const hasUnsavedChanges =
    JSON.stringify(draft) !== JSON.stringify(savedBaseline);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = onSaveOverride
        ? await onSaveOverride(draft)
        : await saveUserSettings(draft);
      setSaveResult(res);
      if (res.status === "saved") {
        setSavedBaseline(draft);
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
        description="Manage account details, appearance options, notifications, privacy visibility, and authentication security."
        actions={
          <Link
            to="/dashboard"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-white/85 px-3 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-sand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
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
            className="flex flex-wrap gap-1.5 border-b border-border pb-3"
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
                  className={`inline-flex h-9 items-center rounded-md border px-3.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
                    selected
                      ? "border-forest bg-forest text-ivory"
                      : "border-border bg-white/85 text-graphite hover:border-forest"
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
              className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-brass/45 bg-sand/35 px-4 py-2.5 text-xs text-forest-deep"
            >
              <span>
                You have unsaved preference changes in the current session.
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={saving}
                  className="inline-flex h-7 items-center rounded border border-border bg-white/85 px-2.5 font-medium text-graphite"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => void handleSave()}
                  disabled={saving}
                  className="inline-flex h-7 items-center rounded bg-forest px-3 font-medium text-ivory"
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
                  ? "border-forest/30 bg-forest/10 text-forest"
                  : saveResult.status === "error"
                    ? "border-brass/50 bg-sand/45 text-forest-deep"
                    : "border-border bg-ivory text-muted"
              }`}
            >
              {saveResult.message}
            </div>
          )}

          {/* Section Content Panels */}
          <div role="tabpanel" className="rounded-lg border border-border bg-white/85 p-6">
            {activeSection === "account" && (
              <section aria-label="Account settings" className="space-y-4">
                <h2 className="font-display text-base font-semibold text-forest">
                  Account settings
                </h2>
                <dl className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded border border-border bg-ivory/75 p-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                      Signed-in email
                    </dt>
                    <dd className="mt-1 break-all text-sm font-medium text-forest">
                      {auth?.user?.email ?? "No active session (Preview mode)"}
                    </dd>
                  </div>
                  <div className="rounded border border-border bg-ivory/75 p-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                      Account status
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-graphite">
                      {auth?.user
                        ? auth.user.emailVerified
                          ? "Active · Verified"
                          : "Active · Verification pending"
                        : "Unauthenticated preview"}
                    </dd>
                  </div>
                  <div className="rounded border border-border bg-ivory/75 p-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                      Student profile
                    </dt>
                    <dd className="mt-1">
                      <Link
                        to="/profile"
                        className="text-xs font-medium text-forest underline decoration-border underline-offset-4 hover:decoration-brass"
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
                <h2 className="font-display text-base font-semibold text-forest">
                  Appearance preferences
                </h2>
                <p className="text-xs leading-relaxed text-muted">
                  Global dark/light theme implementation is intentionally deferred
                  until the post-Milestone 9 visual refinement phase. The workspace
                  currently uses ASCENDARY’s light-first Ivory palette (`#F7F5EF`).
                </p>

                <div
                  role="radiogroup"
                  aria-label="Theme preference"
                  className="grid gap-3 sm:grid-cols-3"
                >
                  {(
                    [
                      {
                        id: "light",
                        title: "Light mode (Default)",
                        note: "Active light-first ivory workspace theme.",
                      },
                      {
                        id: "dark",
                        title: "Dark mode (Deferred)",
                        note: "UI option ready; global styling ships post-Milestone 9.",
                      },
                      {
                        id: "system",
                        title: "System preference",
                        note: "Matches OS preference once global dark theme ships.",
                      },
                    ] as const
                  ).map((option) => {
                    const selected = draft.appearance.theme === option.id;
                    return (
                      <label
                        key={option.id}
                        className={`cursor-pointer rounded-md border p-4 transition-colors ${
                          selected
                            ? "border-forest bg-sand/30"
                            : "border-border bg-ivory/70 hover:border-forest/45"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="theme-preference"
                            value={option.id}
                            checked={selected}
                            onChange={() =>
                              setDraft((prev) => ({
                                ...prev,
                                appearance: {
                                  theme: option.id as ThemePreference,
                                },
                              }))
                            }
                            className="accent-forest"
                          />
                          <span className="text-xs font-semibold text-forest">
                            {option.title}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-muted">{option.note}</p>
                      </label>
                    );
                  })}
                </div>
              </section>
            )}

            {activeSection === "notifications" && (
              <section aria-label="Notification preferences" className="space-y-4">
                <h2 className="font-display text-base font-semibold text-forest">
                  Notification preferences
                </h2>
                <p className="text-xs text-muted">
                  Notification delivery rules require server-side scheduling endpoints
                  not yet connected.
                </p>

                <div className="divide-y divide-border rounded-md border border-border">
                  {(
                    [
                      ["learningReminders", "Learning reminders", "Study cadence prompts for incomplete modules."],
                      ["assessmentNotifications", "Assessment notifications", "Updates when queued execution jobs complete."],
                      ["progressUpdates", "Progress updates", "Summary notices when verified domain milestones update."],
                      ["achievementNotifications", "Achievement notifications", "Alerts when deterministic achievements unlock."],
                      ["productAnnouncements", "Product announcements", "Release notes for new ASCENDARY platform modules."],
                    ] as const
                  ).map(([key, title, desc]) => (
                    <label
                      key={key}
                      className="flex cursor-pointer items-center justify-between gap-4 p-4"
                    >
                      <div>
                        <p className="text-xs font-semibold text-forest">{title}</p>
                        <p className="text-xs text-muted">{desc}</p>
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
                        className="h-4 w-4 accent-forest"
                      />
                    </label>
                  ))}
                </div>
              </section>
            )}

            {activeSection === "privacy" && (
              <section aria-label="Privacy settings" className="space-y-4">
                <h2 className="font-display text-base font-semibold text-forest">
                  Privacy settings
                </h2>
                <div className="space-y-2">
                  <label
                    htmlFor="privacy-visibility"
                    className="block text-xs font-medium text-forest-deep"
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
                    className="h-9 w-full max-w-sm rounded-md border border-border bg-white px-3 text-xs text-graphite focus-visible:border-brass focus-visible:outline-none"
                  >
                    <option value="private">Private (Authenticated student only)</option>
                    <option value="institution_cohort">
                      Verified institution cohort (future backend support)
                    </option>
                  </select>
                </div>

                <div className="rounded-md border border-border bg-ivory/75 p-4 text-xs leading-relaxed text-muted">
                  ASCENDARY never stores authentication credentials, submitted
                  assessment code, or unverified progress in browser{" "}
                  <code>localStorage</code> or <code>sessionStorage</code>. Full
                  data-export and deletion workflows require connected backend APIs.
                </div>
              </section>
            )}

            {activeSection === "security" && (
              <section aria-label="Security settings" className="space-y-4">
                <h2 className="font-display text-base font-semibold text-forest">
                  Security settings
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col justify-between rounded-md border border-border bg-ivory/75 p-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-forest">
                        <KeyRound size={15} aria-hidden="true" />
                        <p className="text-xs font-semibold">Password management</p>
                      </div>
                      <p className="text-xs text-muted">
                        Reset or update credentials through the dedicated recovery flow.
                      </p>
                    </div>
                    <Link
                      to="/forgot-password"
                      className="mt-3 inline-flex h-8 w-fit items-center rounded-md border border-border bg-white px-3 text-xs font-medium text-forest hover:border-forest"
                    >
                      Open password reset
                    </Link>
                  </div>

                  <div className="flex flex-col justify-between rounded-md border border-border bg-ivory/75 p-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-forest">
                        <Shield size={15} aria-hidden="true" />
                        <p className="text-xs font-semibold">Session sign out</p>
                      </div>
                      <p className="text-xs text-muted">
                        {auth
                          ? "Sign out to clear your active session via the authentication service."
                          : "Disabled in local preview mode (no active session exists)."}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={!auth}
                      onClick={() => void handleSignOut()}
                      className="mt-3 inline-flex h-8 w-fit items-center gap-1.5 rounded-md bg-forest px-3 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep disabled:cursor-not-allowed disabled:bg-muted/50"
                    >
                      <LogOut size={13} aria-hidden="true" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>

                <p className="text-xs text-muted">
                  Active session history & login audit records are not fabricated
                  and will appear strictly once backend session telemetry exists.
                </p>
              </section>
            )}

            {/* Always-visible Save controls for form sections */}
            {(activeSection === "appearance" ||
              activeSection === "notifications" ||
              activeSection === "privacy") && (
              <div className="mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={!hasUnsavedChanges || saving}
                  className="inline-flex h-8 items-center rounded-md border border-border bg-ivory px-3 text-xs font-medium text-graphite disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => void handleSave()}
                  disabled={saving}
                  className="inline-flex h-8 items-center rounded-md bg-forest px-3.5 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep disabled:opacity-60"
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
