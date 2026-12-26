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
 * Modular Personal, Academic, and Professional profile form with explicit
 * read/edit separation, client validation, and honest save boundary disclosure.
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
    "mt-1 h-9 w-full rounded-md border border-border bg-white/90 px-3 text-xs text-graphite placeholder:text-muted/75 focus-visible:border-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/25 disabled:bg-ivory/70 disabled:text-graphite/80";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-sand/25 px-4 py-3">
        <div className="text-xs text-forest-deep">
          {editing ? (
            hasUnsavedChanges ? (
              <span role="status" className="font-medium">
                Unsaved changes in preview buffer (not persisted permanently).
              </span>
            ) : (
              <span>Editing mode active. Update fields below or cancel.</span>
            )
          ) : (
            <span>
              Select <strong>Edit profile</strong> to inspect or test field validation.
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!editing ? (
            <button
              type="button"
              onClick={onStartEdit}
              className="inline-flex h-8 items-center rounded-md bg-forest px-3.5 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              Edit profile
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={onCancelEdit}
                disabled={saving}
                className="inline-flex h-8 items-center rounded-md border border-border bg-white/90 px-3 text-xs font-medium text-graphite transition-colors hover:border-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-8 items-center rounded-md bg-forest px-3.5 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                {saving ? "Saving…" : "Save changes"}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Personal Information */}
      <fieldset className="space-y-4 rounded-lg border border-border bg-white/85 p-5">
        <legend className="px-1 font-display text-sm font-semibold text-forest">
          Personal information
        </legend>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="prof-full-name" className="block text-xs font-medium text-forest-deep">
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
              <p role="alert" className="mt-1 text-xs text-brass">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="prof-email" className="block text-xs font-medium text-forest-deep">
              Account email (from authentication session)
            </label>
            <div className="relative">
              <input
                id="prof-email"
                type="email"
                value={draft.email}
                readOnly
                disabled
                placeholder="No authenticated email"
                className={inputClass}
              />
            </div>
            <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-muted">
              {draft.email ? (
                draft.emailVerified ? (
                  <>
                    <CheckCircle2 size={12} aria-hidden="true" className="text-sage" />
                    <span>Verified session email</span>
                  </>
                ) : (
                  <>
                    <Clock size={12} aria-hidden="true" className="text-brass" />
                    <span>Pending email verification</span>
                  </>
                )
              ) : (
                <span>Unauthenticated preview — no email recorded</span>
              )}
            </p>
          </div>

          <div>
            <label htmlFor="prof-phone" className="block text-xs font-medium text-forest-deep">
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
              <p role="alert" className="mt-1 text-xs text-brass">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="prof-location" className="block text-xs font-medium text-forest-deep">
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
            <label htmlFor="prof-avatar" className="block text-xs font-medium text-forest-deep">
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
              <p role="alert" className="mt-1 text-xs text-brass">
                {errors.avatarUrl}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="prof-bio" className="block text-xs font-medium text-forest-deep">
              Short introduction
            </label>
            <textarea
              id="prof-bio"
              rows={3}
              value={draft.bio}
              disabled={!editing}
              placeholder="Share your learning goals and technical focus."
              onChange={(e) => onChange("bio", e.target.value)}
              className="mt-1 w-full rounded-md border border-border bg-white/90 p-3 text-xs text-graphite placeholder:text-muted/75 focus-visible:border-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/25 disabled:bg-ivory/70 disabled:text-graphite/80"
            />
          </div>
        </div>
      </fieldset>

      {/* Academic Information */}
      <fieldset className="space-y-4 rounded-lg border border-border bg-white/85 p-5">
        <legend className="px-1 font-display text-sm font-semibold text-forest">
          Academic information
        </legend>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="prof-institution" className="block text-xs font-medium text-forest-deep">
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
            <label htmlFor="prof-degree" className="block text-xs font-medium text-forest-deep">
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
            <label htmlFor="prof-branch" className="block text-xs font-medium text-forest-deep">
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
              <label htmlFor="prof-grad-year" className="block text-xs font-medium text-forest-deep">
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
                <p role="alert" className="mt-1 text-xs text-brass">
                  {errors.graduationYear}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="prof-acad-year" className="block text-xs font-medium text-forest-deep">
                Academic year
              </label>
              <input
                id="prof-acad-year"
                type="text"
                value={draft.currentAcademicYear}
                disabled={!editing}
                placeholder="e.g. 3rd Year"
                onChange={(e) => onChange("currentAcademicYear", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        </div>
      </fieldset>

      {/* Professional & Domain Interests */}
      <fieldset className="space-y-4 rounded-lg border border-border bg-white/85 p-5">
        <legend className="px-1 font-display text-sm font-semibold text-forest">
          Professional & domain focus
        </legend>

        <div className="space-y-2">
          <span className="block text-xs font-medium text-forest-deep">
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
                  className={`inline-flex h-8 items-center rounded-md border px-3 text-xs font-medium transition-colors disabled:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
                    checked
                      ? "border-forest bg-forest text-ivory"
                      : "border-border bg-ivory text-graphite hover:border-forest"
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
            <label htmlFor="prof-career" className="block text-xs font-medium text-forest-deep">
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
            <label htmlFor="prof-areas" className="block text-xs font-medium text-forest-deep">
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
            <label htmlFor="prof-portfolio" className="block text-xs font-medium text-forest-deep">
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
              <p role="alert" className="mt-1 text-xs text-brass">
                {errors.portfolioUrl}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="prof-github" className="block text-xs font-medium text-forest-deep">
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
              <p role="alert" className="mt-1 text-xs text-brass">
                {errors.githubUrl}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="prof-linkedin" className="block text-xs font-medium text-forest-deep">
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
              <p role="alert" className="mt-1 text-xs text-brass">
                {errors.linkedinUrl}
              </p>
            )}
          </div>
        </div>
      </fieldset>
    </form>
  );
}
