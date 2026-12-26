import { ArrowLeft, User } from "lucide-react";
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

/**
 * Student Profile page mounted at /profile.
 * Sources verified identity from AuthContext without inventing personal or academic records.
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

  // Sync baseline/draft strictly when memoized baseProfile changes (never recreates loop)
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

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Account · Identity"
        title="Profile"
        description="Manage your authenticated student identity, CSE/IT academic details, and preferred domains ahead of PUT /api/v1/profile integration."
        badge={
          snapshot.completionLabel ? (
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              {snapshot.completionLabel}
            </span>
          ) : (
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              {user ? "Session identity loaded" : "Preview identity · backend pending"}
            </span>
          )
        }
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
            <dl className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
              <div className="bg-white/85 p-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  Session identity
                </dt>
                <dd className="mt-1 text-sm font-medium text-forest">
                  {user.fullName}
                </dd>
              </div>
              <div className="bg-white/85 p-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  Account email
                </dt>
                <dd className="mt-1 break-all text-sm font-medium text-graphite">
                  {user.email}
                </dd>
              </div>
              <div className="bg-white/85 p-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  Verification status
                </dt>
                <dd className="mt-1 text-sm font-medium text-forest">
                  {user.emailVerified ? "Verified" : "Pending verification"}
                </dd>
              </div>
            </dl>
          ) : (
            <div
              role="note"
              className="rounded-md border border-brass/35 bg-sand/30 px-4 py-2.5 text-xs leading-relaxed text-forest-deep"
            >
              <strong>Preview session note:</strong> No authenticated session
              is active in development preview. Edits are validated in local
              memory only and are never saved to browser storage or backend.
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
