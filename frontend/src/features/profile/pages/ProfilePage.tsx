import { ArrowLeft, CheckCircle2, Clock, User } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  EmptyState,
  ErrorState,
  LoadingState,
  PageHeader,
} from "../../../components/ui/workspace";
import {
  getInitialProfileSnapshot,
  saveStudentProfile,
  validateProfileForm,
} from "../../../services/profileService";
import type {
  ProfileSaveResult,
  ProfileSnapshot,
  StudentProfileData,
} from "../../../types/profile";
import { useOptionalAuth } from "../../auth/context/useAuth";
import { ProfileForm } from "../components/ProfileForm";

export interface ProfilePageProps {
  /** Optional snapshot/save overrides strictly for testing loading/error/save states. */
  snapshotOverride?: ProfileSnapshot;
  onSaveOverride?: (data: StudentProfileData) => Promise<ProfileSaveResult>;
  onRetry?: () => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Student Profile page mounted at /profile.
 * Sources verified identity from AuthContext without duplicating large summary cards
 * or inventing personal/academic records.
 */
export function ProfilePage({
  snapshotOverride,
  onSaveOverride,
  onRetry,
}: ProfilePageProps) {
  const auth = useOptionalAuth();
  const user = auth?.user ?? null;

  const snapshot = useMemo(
    () => snapshotOverride ?? getInitialProfileSnapshot(user),
    [snapshotOverride, user]
  );
  const baseProfile = snapshot.profile;

  const [savedBaseline, setSavedBaseline] = useState<StudentProfileData | null>(
    baseProfile
  );
  const [draft, setDraft] = useState<StudentProfileData | null>(baseProfile);
  const [editing, setEditing] = useState(false);
  const [errors, setErrors] = useState<
    Partial<Record<keyof StudentProfileData, string>>
  >({});
  const [saveResult, setSaveResult] = useState<ProfileSaveResult | null>(null);
  const [saving, setSaving] = useState(false);

  // Sync baseline/draft strictly when memoized baseProfile changes (avoids render loop)
  useEffect(() => {
    if (!editing) {
      setSavedBaseline(baseProfile);
      setDraft(baseProfile);
    }
  }, [baseProfile, editing]);

  const hasUnsavedChanges =
    Boolean(draft && savedBaseline) &&
    JSON.stringify(draft) !== JSON.stringify(savedBaseline);

  const handleChange = <K extends keyof StudentProfileData>(
    field: K,
    value: StudentProfileData[K]
  ) => {
    setDraft((prev) => (prev ? { ...prev, [field]: value } : prev));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleToggleDomain = (domain: "Python" | "DSA" | "DBMS" | "SQL") => {
    setDraft((prev) => {
      if (!prev) return prev;
      const exists = prev.preferredDomains.includes(domain);
      const next = exists
        ? prev.preferredDomains.filter((d) => d !== domain)
        : [...prev.preferredDomains, domain];
      return { ...prev, preferredDomains: next };
    });
  };

  const handleCancelEdit = () => {
    setDraft(savedBaseline);
    setErrors({});
    setSaveResult(null);
    setEditing(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    const validationErrors = validateProfileForm(draft);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSaveResult(null);
      return;
    }

    setSaving(true);
    try {
      const result = onSaveOverride
        ? await onSaveOverride(draft)
        : await saveStudentProfile(draft);
      setSaveResult(result);
      if (result.status === "saved") {
        const committed = result.profile ?? draft;
        setSavedBaseline(committed);
        setDraft(committed);
        setEditing(false);
      }
    } catch {
      setSaveResult({
        status: "error",
        message: "Profile save failed before reaching the backend.",
      });
    } finally {
      setSaving(false);
    }
  };

  const initials = user ? getInitials(user.fullName) : "";

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Account · Identity"
        title="Profile"
        description="Manage your authenticated student identity, CSE/IT academic details, and preferred domains ahead of PUT /api/v1/profile integration."
        badge={
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
            {snapshot.completionLabel ??
              (user
                ? "Session identity loaded"
                : "Preview identity · backend pending")}
          </span>
        }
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
        <LoadingState label="Loading student profile…" rows={4} />
      ) : snapshot.status === "error" ? (
        <ErrorState
          title="Unable to load profile"
          description={
            snapshot.errorMessage ??
            "We could not retrieve your profile right now."
          }
          onRetry={onRetry}
        />
      ) : snapshot.status === "unavailable" || !draft ? (
        <EmptyState
          icon={User}
          title="Profile unavailable"
          description="Student profile persistence (PUT /api/v1/profile) is not connected yet."
        />
      ) : (
        <div className="space-y-5">
          {user ? (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-line bg-panel px-5 py-4 shadow-ws-sm">
              <div className="flex min-w-0 items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-action-bg font-mono text-xs font-medium text-action-fg"
                >
                  {initials || <User size={16} />}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-ink-primary">
                    {user.fullName}
                  </p>
                  <p className="truncate text-xs text-ink-muted">{user.email}</p>
                </div>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.06em] ${
                  user.emailVerified
                    ? "border-status-success-border bg-status-success-bg text-status-success-fg"
                    : "border-status-warning-border bg-status-warning-bg text-status-warning-fg"
                }`}
              >
                {user.emailVerified ? (
                  <>
                    <CheckCircle2 size={12} aria-hidden="true" />
                    <span>Verified</span>
                  </>
                ) : (
                  <>
                    <Clock size={12} aria-hidden="true" />
                    <span>Pending verification</span>
                  </>
                )}
              </span>
            </div>
          ) : (
            <div
              role="note"
              className="rounded-md border border-status-warning-border bg-status-warning-bg px-4 py-2.5 text-xs leading-relaxed text-ink-body"
            >
              <strong className="text-status-warning-fg">
                Preview session note:
              </strong>{" "}
              No authenticated session is active in development preview. Edits
              are validated in local memory only and are never saved to browser
              storage or backend.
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

          <ProfileForm
            draft={draft}
            editing={editing}
            errors={errors}
            hasUnsavedChanges={hasUnsavedChanges}
            saving={saving}
            onChange={handleChange}
            onToggleDomain={handleToggleDomain}
            onStartEdit={() => {
              setSaveResult(null);
              setEditing(true);
            }}
            onCancelEdit={handleCancelEdit}
            onSubmit={(e) => void handleSubmit(e)}
          />
        </div>
      )}
    </div>
  );
}
