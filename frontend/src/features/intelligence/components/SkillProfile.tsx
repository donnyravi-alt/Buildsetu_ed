import { Link } from "react-router-dom";
import type { IntelligenceProfileSummary } from "../../../types/intelligence";

export interface SkillProfileProps {
  profile: IntelligenceProfileSummary;
}

/**
 * Student skill profile summary band showing diagnostic coverage,
 * strengths, and improvement areas strictly from available evidence.
 */
export function SkillProfile({ profile }: SkillProfileProps) {
  return (
    <section
      aria-label="Student skill profile"
      className="grid gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-12"
    >
      <div className="space-y-3 bg-panel p-6 lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            Skill profile status
          </p>
          {profile.isIllustrative && (
            <span className="inline-flex items-center rounded border border-status-warning-border bg-subtle px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-primary">
              Illustrative demo
            </span>
          )}
        </div>

        <h2 className="font-display text-lg font-semibold text-ink-primary">
          {profile.statusLabel}
        </h2>
        <p className="text-sm leading-relaxed text-ink-body">
          {profile.summary}
        </p>

        <dl className="grid grid-cols-2 gap-3 border-t border-line pt-3">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
              Assessed skills
            </dt>
            <dd className="mt-1 font-display text-base font-semibold text-ink-primary">
              {profile.assessedSkillCount} / {profile.catalogSkillCount}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
              MVP focus domains
            </dt>
            <dd className="mt-1 text-xs font-medium text-ink-body">
              Python · DSA · DBMS · SQL
            </dd>
          </div>
        </dl>
      </div>

      <div className="grid gap-px bg-line sm:grid-cols-2 lg:col-span-7">
        <div className="space-y-2.5 bg-panel p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            Identified strengths
          </p>
          {profile.strengths.length > 0 ? (
            <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-ink-body">
              {profile.strengths.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="text-xs leading-relaxed text-ink-muted">
              No verified strengths recorded yet. Complete diagnostic and
              practical checks once evaluation APIs are connected.
            </p>
          )}
        </div>

        <div className="flex flex-col justify-between space-y-3 bg-subtle p-6">
          <div className="space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              Areas needing attention
            </p>
            {profile.improvementAreas.length > 0 ? (
              <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-ink-body">
                {profile.improvementAreas.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="text-xs leading-relaxed text-ink-muted">
                No deficits flagged yet. Topic deficits will populate strictly
                from deterministic grading rather than estimated guesses.
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-3 border-t border-line pt-3">
            <Link
              to="/intelligence/skills"
              className="text-xs font-medium text-ink-primary underline decoration-line underline-offset-4 transition-colors hover:decoration-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              Browse skills directory
            </Link>
            <Link
              to="/assessments"
              className="text-xs font-medium text-ink-primary underline decoration-line underline-offset-4 transition-colors hover:decoration-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              Open Assessments
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
