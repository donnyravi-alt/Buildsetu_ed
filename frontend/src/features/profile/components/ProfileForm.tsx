import { CheckCircle2, Clock } from "lucide-react";
import type { StudentProfileData } from "../../../types/profile";

const MVP_DOMAIN_OPTIONS = ["Python", "DSA", "DBMS", "SQL"] as const;

export interface ProfileFormProps {
  draft: StudentProfileData;
  editing: boolean;
  errors: Partial<Record<keyof StudentProfileData, string>>;
  hasUnsavedChanges: boolean;
  saving: boolean;
  onChange: <K extends keyof StudentProfileData>(
    field: K,
    value: StudentProfileData[K]
  ) => void;
  onToggleDomain: (domain: "Python" | "DSA" | "DBMS" | "SQL") => void;
  onStartEdit: () => void;
  onCancelEdit: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

/**
 * Modular Personal, Academic, and Professional profile form.
 * Uses clean semantic <section> headings inside a single hairline-divided panel
 * (resolving the native <fieldset><legend> top-border overlap) with consistent
 * control heights and accessible Light/Dark semantic tokens.
 */
export function ProfileForm({
  draft,
  editing,
  errors,
  hasUnsavedChanges,
  saving,
  onChange,
  onToggleDomain,
  onStartEdit,
  onCancelEdit,
  onSubmit,
}: ProfileFormProps) {
  const inputClass =
    "mt-1.5 h-10 w-full rounded-md border border-line bg-input px-3 text-sm text-ink-body placeholder:text-ink-muted/75 transition-colors focus-visible:border-focus-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring/25 disabled:cursor-default disabled:bg-canvas disabled:text-ink-secondary";

  const textareaClass =
    "mt-1.5 w-full rounded-md border border-line bg-input p-3 text-sm text-ink-body placeholder:text-ink-muted/75 transition-colors focus-visible:border-focus-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring/25 disabled:cursor-default disabled:bg-canvas disabled:text-ink-secondary";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {/* Compact edit action bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-subtle px-4 py-3">
        <div className="text-xs text-ink-body">
          {editing ? (
            hasUnsavedChanges ? (
              <span role="status" className="font-medium text-status-warning-fg">
                Unsaved changes in preview buffer (not persisted permanently).
              </span>
            ) : (
              <span>Editing mode active. Update fields below or cancel.</span>
            )
          ) : (
            <span>
              Select <strong className="text-ink-primary">Edit profile</strong>{" "}
              to inspect or test field validation.
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!editing ? (
            <button
              type="button"
              onClick={onStartEdit}
              className="inline-flex h-8 items-center rounded-md bg-action-bg px-3.5 text-xs font-medium text-action-fg transition-colors hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              Edit profile
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={onCancelEdit}
                disabled={saving}
                className="inline-flex h-8 items-center rounded-md border border-line bg-panel px-3 text-xs font-medium text-ink-body transition-colors hover:border-line-strong hover:text-ink-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-8 items-center rounded-md bg-action-bg px-3.5 text-xs font-medium text-action-fg transition-colors hover:bg-action-hover disabled:bg-action-disabled-bg disabled:text-action-disabled-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                {saving ? "Saving…" : "Save changes"}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Unified hairline-divided profile form container */}
      <div className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-panel shadow-ws-sm">
        {/* Personal Information */}
        <section
          aria-labelledby="prof-sec-personal"
          className="space-y-4 p-5 sm:p-6"
        >
          <div className="space-y-0.5">
            <h2
              id="prof-sec-personal"
              className="font-display text-base font-semibold text-ink-primary"
            >
              Personal information
            </h2>
            <p className="text-xs text-ink-muted">
              Core identity fields linked with your authentication session.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="prof-full-name"
                className="block text-xs font-medium text-ink-primary"
              >
                Full name
              </label>
              <input
                id="prof-full-name"
                type="text"
                value={draft.fullName}
                disabled={!editing}
                placeholder="Not set"
                onChange={(e) => onChange("fullName", e.target.value)}
                aria-invalid={Boolean(errors.fullName)}
                className={inputClass}
              />
              {errors.fullName && (
                <p role="alert" className="mt-1 text-xs text-status-error-fg">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="prof-email"
                className="block text-xs font-medium text-ink-primary"
              >
                Account email (from authentication session)
              </label>
              <input
                id="prof-email"
                type="email"
                value={draft.email}
                readOnly
                disabled
                placeholder="No authenticated email"
                className={inputClass}
              />
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-ink-muted">
                {draft.email ? (
                  draft.emailVerified ? (
                    <>
                      <CheckCircle2
                        size={13}
                        aria-hidden="true"
                        className="text-status-success-fg"
                      />
                      <span>Verified session email</span>
                    </>
                  ) : (
                    <>
                      <Clock
                        size={13}
                        aria-hidden="true"
                        className="text-status-warning-fg"
                      />
                      <span>Pending email verification</span>
                    </>
                  )
                ) : (
                  <span>Unauthenticated preview — no email recorded</span>
                )}
              </p>
            </div>

            <div>
              <label
                htmlFor="prof-phone"
                className="block text-xs font-medium text-ink-primary"
              >
                Phone number (optional)
              </label>
              <input
                id="prof-phone"
                type="tel"
                value={draft.phone}
                disabled={!editing}
                placeholder="Not provided"
                onChange={(e) => onChange("phone", e.target.value)}
                aria-invalid={Boolean(errors.phone)}
                className={inputClass}
              />
              {errors.phone && (
                <p role="alert" className="mt-1 text-xs text-status-error-fg">
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="prof-location"
                className="block text-xs font-medium text-ink-primary"
              >
                Location (city / state)
              </label>
              <input
                id="prof-location"
                type="text"
                value={draft.location}
                disabled={!editing}
                placeholder="Not provided"
                onChange={(e) => onChange("location", e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="prof-avatar"
                className="block text-xs font-medium text-ink-primary"
              >
                Profile image URL (optional)
              </label>
              <input
                id="prof-avatar"
                type="url"
                value={draft.avatarUrl}
                disabled={!editing}
                placeholder="https://example.com/avatar.png"
                onChange={(e) => onChange("avatarUrl", e.target.value)}
                aria-invalid={Boolean(errors.avatarUrl)}
                className={inputClass}
              />
              {errors.avatarUrl && (
                <p role="alert" className="mt-1 text-xs text-status-error-fg">
                  {errors.avatarUrl}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="prof-bio"
                className="block text-xs font-medium text-ink-primary"
              >
                Short introduction
              </label>
              <textarea
                id="prof-bio"
                rows={3}
                value={draft.bio}
                disabled={!editing}
                placeholder="Share your learning goals and technical focus."
                onChange={(e) => onChange("bio", e.target.value)}
                className={textareaClass}
              />
            </div>
          </div>
        </section>

        {/* Academic Information */}
        <section
          aria-labelledby="prof-sec-academic"
          className="space-y-4 p-5 sm:p-6"
        >
          <div className="space-y-0.5">
            <h2
              id="prof-sec-academic"
              className="font-display text-base font-semibold text-ink-primary"
            >
              Academic information
            </h2>
            <p className="text-xs text-ink-muted">
              Institution, degree programme, and expected graduation cohort.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="prof-institution"
                className="block text-xs font-medium text-ink-primary"
              >
                Institution / College
              </label>
              <input
                id="prof-institution"
                type="text"
                value={draft.institution}
                disabled={!editing}
                placeholder="Not recorded"
                onChange={(e) => onChange("institution", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="prof-degree"
                className="block text-xs font-medium text-ink-primary"
              >
                Degree / Programme
              </label>
              <input
                id="prof-degree"
                type="text"
                value={draft.degree}
                disabled={!editing}
                placeholder="e.g. B.Tech / B.E. / MCA"
                onChange={(e) => onChange("degree", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="prof-branch"
                className="block text-xs font-medium text-ink-primary"
              >
                Branch / Specialisation
              </label>
              <input
                id="prof-branch"
                type="text"
                value={draft.branch}
                disabled={!editing}
                placeholder="e.g. Computer Science & Engineering"
                onChange={(e) => onChange("branch", e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="prof-grad-year"
                  className="block text-xs font-medium text-ink-primary"
                >
                  Graduation year
                </label>
                <input
                  id="prof-grad-year"
                  type="text"
                  inputMode="numeric"
                  value={draft.graduationYear}
                  disabled={!editing}
                  placeholder="e.g. 2027"
                  onChange={(e) => onChange("graduationYear", e.target.value)}
                  aria-invalid={Boolean(errors.graduationYear)}
                  className={inputClass}
                />
                {errors.graduationYear && (
                  <p role="alert" className="mt-1 text-xs text-status-error-fg">
                    {errors.graduationYear}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="prof-acad-year"
                  className="block text-xs font-medium text-ink-primary"
                >
                  Academic year
                </label>
                <input
                  id="prof-acad-year"
                  type="text"
                  value={draft.currentAcademicYear}
                  disabled={!editing}
                  placeholder="e.g. 3rd Year"
                  onChange={(e) =>
                    onChange("currentAcademicYear", e.target.value)
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Professional & Domain Focus */}
        <section
          aria-labelledby="prof-sec-professional"
          className="space-y-4 p-5 sm:p-6"
        >
          <div className="space-y-0.5">
            <h2
              id="prof-sec-professional"
              className="font-display text-base font-semibold text-ink-primary"
            >
              Professional & domain focus
            </h2>
            <p className="text-xs text-ink-muted">
              Preferred technical domains and optional portfolio links.
            </p>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-medium text-ink-primary">
              Preferred MVP domains
            </span>
            <div className="flex flex-wrap gap-2">
              {MVP_DOMAIN_OPTIONS.map((domain) => {
                const checked = draft.preferredDomains.includes(domain);
                return (
                  <button
                    key={domain}
                    type="button"
                    disabled={!editing}
                    aria-pressed={checked}
                    onClick={() => onToggleDomain(domain)}
                    className={`inline-flex h-8 items-center rounded-md border px-3 text-xs font-medium transition-colors disabled:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                      checked
                        ? "border-action-bg bg-action-bg text-action-fg"
                        : "border-line bg-canvas text-ink-body hover:border-line-strong hover:text-ink-primary"
                    }`}
                  >
                    {domain}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="prof-career"
                className="block text-xs font-medium text-ink-primary"
              >
                Career interests
              </label>
              <input
                id="prof-career"
                type="text"
                value={draft.careerInterests}
                disabled={!editing}
                placeholder="e.g. Backend Engineering, Data Systems"
                onChange={(e) => onChange("careerInterests", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="prof-areas"
                className="block text-xs font-medium text-ink-primary"
              >
                Areas of interest
              </label>
              <input
                id="prof-areas"
                type="text"
                value={draft.areasOfInterest}
                disabled={!editing}
                placeholder="e.g. Algorithms, Query Optimization"
                onChange={(e) => onChange("areasOfInterest", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="prof-portfolio"
                className="block text-xs font-medium text-ink-primary"
              >
                Portfolio URL
              </label>
              <input
                id="prof-portfolio"
                type="url"
                value={draft.portfolioUrl}
                disabled={!editing}
                placeholder="https://portfolio.example.com"
                onChange={(e) => onChange("portfolioUrl", e.target.value)}
                aria-invalid={Boolean(errors.portfolioUrl)}
                className={inputClass}
              />
              {errors.portfolioUrl && (
                <p role="alert" className="mt-1 text-xs text-status-error-fg">
                  {errors.portfolioUrl}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="prof-github"
                className="block text-xs font-medium text-ink-primary"
              >
                GitHub URL
              </label>
              <input
                id="prof-github"
                type="url"
                value={draft.githubUrl}
                disabled={!editing}
                placeholder="https://github.com/username"
                onChange={(e) => onChange("githubUrl", e.target.value)}
                aria-invalid={Boolean(errors.githubUrl)}
                className={inputClass}
              />
              {errors.githubUrl && (
                <p role="alert" className="mt-1 text-xs text-status-error-fg">
                  {errors.githubUrl}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="prof-linkedin"
                className="block text-xs font-medium text-ink-primary"
              >
                LinkedIn URL
              </label>
              <input
                id="prof-linkedin"
                type="url"
                value={draft.linkedinUrl}
                disabled={!editing}
                placeholder="https://www.linkedin.com/in/username"
                onChange={(e) => onChange("linkedinUrl", e.target.value)}
                aria-invalid={Boolean(errors.linkedinUrl)}
                className={inputClass}
              />
              {errors.linkedinUrl && (
                <p role="alert" className="mt-1 text-xs text-status-error-fg">
                  {errors.linkedinUrl}
                </p>
              )}
            </div>
          </div>
        </section>
      </div>
    </form>
  );
}
