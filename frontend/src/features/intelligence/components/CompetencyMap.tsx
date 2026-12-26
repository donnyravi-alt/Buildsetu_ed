import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { SkillNode } from "../../../types/intelligence";

export interface CompetencyMapProps {
  skills: readonly SkillNode[];
}

const PROGRESSION_TIERS: readonly {
  tierLabel: string;
  tierDescription: string;
  skillIds: readonly string[];
}[] = [
  {
    tierLabel: "01 · Foundations",
    tierDescription: "Problem reading, defensive functions, and schema design",
    skillIds: ["spec-decomposition", "py-control-flow", "dbms-keys-normalization"],
  },
  {
    tierLabel: "02 · Core Fluency",
    tierDescription: "Edge-case tracing, Big-O reasoning, and SQL joins",
    skillIds: ["py-edge-debugging", "complexity-reasoning", "sql-joins"],
  },
  {
    tierLabel: "03 · Applied Synthesis",
    tierDescription: "Lookup structures, grouped aggregations, and clear rationale",
    skillIds: ["dsa-arrays-hashing", "sql-grouping-having", "technical-rationale"],
  },
];

/**
 * Grouped competency & prerequisite relationship map.
 * Pairs a compact responsive SVG progression diagram with interactive skill links
 * so learners and assistive technology can traverse prerequisites directly.
 */
export function CompetencyMap({ skills }: CompetencyMapProps) {
  const skillsById = new Map(skills.map((s) => [s.id, s]));

  return (
    <section
      aria-label="Competency and skill relationship map"
      className="space-y-4 rounded-lg border border-border bg-white/85 p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-semibold text-forest">
            Skill relationship map
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            How foundational reasoning connects to Python, DSA, DBMS, and SQL
            verification skills. Select any skill to inspect prerequisites and
            practice paths.
          </p>
        </div>

        <Link
          to="/intelligence/skills"
          className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-border bg-ivory px-3 text-xs font-medium text-forest transition-colors hover:border-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          <span>Full directory</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>

      {/* Lightweight structural SVG dependency schematic */}
      <div className="rounded-md border border-border/80 bg-ivory/75 p-3">
        <svg
          role="img"
          aria-label="Three-stage skill progression schematic: Foundations lead into Core Fluency, which leads into Applied Synthesis across Python, DSA, DBMS, and SQL"
          viewBox="0 0 600 84"
          className="block h-auto w-full max-w-full"
        >
          {/* Connector lines */}
          <line x1="176" y1="42" x2="212" y2="42" stroke="#8CA995" strokeWidth="1.5" />
          <polygon points="212,38 220,42 212,46" fill="#8CA995" />
          <line x1="380" y1="42" x2="416" y2="42" stroke="#B88B55" strokeWidth="1.5" />
          <polygon points="416,38 424,42 416,46" fill="#B88B55" />

          {/* Tier 1 */}
          <rect x="8" y="10" width="168" height="64" rx="6" fill="#F7F5EF" stroke="#E4E5DD" />
          <text x="20" y="34" fontSize="10" fontWeight="700" fill="#153D32">
            01 · FOUNDATIONS
          </text>
          <text x="20" y="54" fontSize="10" fill="#68746D">
            Specs · Control Flow · Keys
          </text>

          {/* Tier 2 */}
          <rect x="220" y="10" width="160" height="64" rx="6" fill="#F7F5EF" stroke="#E4E5DD" />
          <text x="232" y="34" fontSize="10" fontWeight="700" fill="#153D32">
            02 · CORE FLUENCY
          </text>
          <text x="232" y="54" fontSize="10" fill="#68746D">
            Tracing · Big-O · Joins
          </text>

          {/* Tier 3 */}
          <rect x="424" y="10" width="168" height="64" rx="6" fill="#F7F5EF" stroke="#B88B55" />
          <text x="436" y="34" fontSize="10" fontWeight="700" fill="#153D32">
            03 · SYNTHESIS
          </text>
          <text x="436" y="54" fontSize="10" fill="#68746D">
            Hashing · GROUP BY · Clarity
          </text>
        </svg>
      </div>

      {/* Interactive accessible progression matrix */}
      <div className="grid gap-3 md:grid-cols-3">
        {PROGRESSION_TIERS.map((tier) => (
          <div
            key={tier.tierLabel}
            className="flex flex-col rounded-md border border-border bg-ivory/60 p-3.5"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-forest">
              {tier.tierLabel}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {tier.tierDescription}
            </p>
            <ul className="mt-3 space-y-1.5">
              {tier.skillIds.map((skillId) => {
                const skill = skillsById.get(skillId);
                if (!skill) return null;
                return (
                  <li key={skill.id}>
                    <Link
                      to={`/intelligence/skills/${skill.id}`}
                      className="flex items-center justify-between gap-2 rounded border border-border bg-white/85 px-2.5 py-2 text-xs transition-colors hover:border-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                    >
                      <span className="truncate font-medium text-forest-deep">
                        {skill.shortName}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-muted">
                        {skill.competency.score !== null
                          ? `${skill.competency.score}%`
                          : skill.mvpDomainTag ?? "Core"}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
