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
      className="grid gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-12"
    >
      <div className="space-y-3 bg-white/85 p-6 lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Skill profile status
          </p>
          {profile.isIllustrative && (
            <span className="inline-flex items-center rounded border border-brass/40 bg-sand/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-forest-deep">
              Illustrative demo
            </span>
          )}
        </div>

        <h2 className="font-display text-lg font-semibold text-forest">
          {profile.statusLabel}
        </h2>
        <p className="text-sm leading-relaxed text-graphite/85">
          {profile.summary}
        </p>

        <dl className="grid grid-cols-2 gap-3 border-t border-border/80 pt-3">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
              Assessed skills
            </dt>
            <dd className="mt-1 font-display text-base font-semibold text-forest">
              {profile.assessedSkillCount} / {profile.catalogSkillCount}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
              MVP focus domains
            </dt>
            <dd className="mt-1 text-xs font-medium text-graphite">
              Python · DSA · DBMS · SQL
            </dd>
          </div>
        </dl>
      </div>

      <div className="grid gap-px bg-border sm:grid-cols-2 lg:col-span-7">
        <div className="space-y-2.5 bg-white/85 p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Identified strengths
          </p>
          {profile.strengths.length > 0 ? (
            <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-graphite/90">
              {profile.strengths.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="text-xs leading-relaxed text-muted">
              No verified strengths recorded yet. Complete diagnostic and
              practical checks once evaluation APIs are connected.
            </p>
          )}
        </div>

        <div className="flex flex-col justify-between space-y-3 bg-sand/25 p-6">
          <div className="space-y-2.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Areas needing attention
            </p>
            {profile.improvementAreas.length > 0 ? (
              <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-graphite/90">
                {profile.improvementAreas.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="text-xs leading-relaxed text-muted">
                No deficits flagged yet. Topic deficits will populate strictly
                from deterministic grading rather than estimated guesses.
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-3 border-t border-border/80 pt-3">
            <Link
              to="/intelligence/skills"
              className="text-xs font-medium text-forest underline decoration-border underline-offset-4 transition-colors hover:decoration-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              Browse skills directory
            </Link>
            <Link
              to="/assessments"
              className="text-xs font-medium text-forest underline decoration-border underline-offset-4 transition-colors hover:decoration-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              Open Assessments
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
