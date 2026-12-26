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
 * Uses CSS custom properties strictly so the SVG schematic adapts cleanly in both Light & Dark themes.
 */
export function CompetencyMap({ skills }: CompetencyMapProps) {
  const skillsById = new Map(skills.map((s) => [s.id, s]));

  return (
    <section
      aria-label="Competency and skill relationship map"
      className="space-y-4 rounded-lg border border-line bg-panel p-5 shadow-ws-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-semibold text-ink-primary">
            Skill relationship map
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            How foundational reasoning connects to Python, DSA, DBMS, and SQL
            verification skills. Select any skill to inspect prerequisites and
            practice paths.
          </p>
        </div>

        <Link
          to="/intelligence/skills"
          className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-line bg-canvas px-3 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <span>Full directory</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>

      {/* Theme-aware SVG dependency schematic */}
      <div className="rounded-md border border-line bg-canvas p-3">
        <svg
          role="img"
          aria-label="Three-stage skill progression schematic: Foundations lead into Core Fluency, which leads into Applied Synthesis across Python, DSA, DBMS, and SQL"
          viewBox="0 0 600 84"
          className="block h-auto w-full max-w-full"
        >
          <line
            x1="176"
            y1="42"
            x2="212"
            y2="42"
            stroke="var(--asc-chart-target)"
            strokeWidth="1.5"
          />
          <polygon points="212,38 220,42 212,46" fill="var(--asc-chart-target)" />
          <line
            x1="380"
            y1="42"
            x2="416"
            y2="42"
            stroke="var(--asc-chart-accent)"
            strokeWidth="1.5"
          />
          <polygon points="416,38 424,42 416,46" fill="var(--asc-chart-accent)" />

          <rect
            x="8"
            y="10"
            width="168"
            height="64"
            rx="6"
            fill="var(--asc-surface-panel)"
            stroke="var(--asc-border-default)"
          />
          <text
            x="20"
            y="34"
            fontSize="11"
            fontWeight="700"
            fill="var(--asc-text-primary)"
          >
            01 · FOUNDATIONS
          </text>
          <text x="20" y="54" fontSize="11" fill="var(--asc-chart-label)">
            Specs · Control Flow · Keys
          </text>

          <rect
            x="220"
            y="10"
            width="160"
            height="64"
            rx="6"
            fill="var(--asc-surface-panel)"
            stroke="var(--asc-border-default)"
          />
          <text
            x="232"
            y="34"
            fontSize="11"
            fontWeight="700"
            fill="var(--asc-text-primary)"
          >
            02 · CORE FLUENCY
          </text>
          <text x="232" y="54" fontSize="11" fill="var(--asc-chart-label)">
            Tracing · Big-O · Joins
          </text>

          <rect
            x="424"
            y="10"
            width="168"
            height="64"
            rx="6"
            fill="var(--asc-surface-panel)"
            stroke="var(--asc-chart-accent)"
          />
          <text
            x="436"
            y="34"
            fontSize="11"
            fontWeight="700"
            fill="var(--asc-text-primary)"
          >
            03 · SYNTHESIS
          </text>
          <text x="436" y="54" fontSize="11" fill="var(--asc-chart-label)">
            Hashing · GROUP BY · Clarity
          </text>
        </svg>
      </div>

      {/* Interactive accessible progression matrix */}
      <div className="grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-3">
        {PROGRESSION_TIERS.map((tier) => (
          <div key={tier.tierLabel} className="flex flex-col bg-canvas p-4">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink-primary">
              {tier.tierLabel}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">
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
                      className="flex items-center justify-between gap-2 rounded-md border border-line bg-panel px-2.5 py-2 text-xs transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      <span className="truncate font-medium text-ink-primary">
                        {skill.shortName}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] tabular-nums text-ink-muted">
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
