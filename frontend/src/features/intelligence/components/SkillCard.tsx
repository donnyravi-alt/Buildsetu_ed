import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { SkillCategoryMeta, SkillNode } from "../../../types/intelligence";

export interface SkillCardProps {
  skill: SkillNode;
  category?: SkillCategoryMeta;
  allSkills: readonly SkillNode[];
}

/**
 * Browsable skill directory card with honest competency badge,
 * core competencies preview, and links to related skills & detail page.
 */
export function SkillCard({ skill, category, allSkills }: SkillCardProps) {
  const skillsById = new Map(allSkills.map((s) => [s.id, s]));
  const related = skill.relatedSkillIds
    .map((id) => skillsById.get(id))
    .filter((item): item is SkillNode => Boolean(item));

  return (
    <article className="flex flex-col justify-between rounded-lg border border-line bg-panel p-5 transition-colors hover:border-line-strong">
      <div className="space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            {category?.label ?? skill.categoryId}
            {skill.mvpDomainTag ? ` · ${skill.mvpDomainTag}` : ""}
          </p>
          <span
            className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] ${
              skill.competency.status === "not_assessed"
                ? "border-line bg-canvas text-ink-muted"
                : "border-status-warning-border bg-subtle text-ink-primary"
            }`}
          >
            {skill.competency.label}
          </span>
        </div>

        <div>
          <h3 className="font-display text-base font-semibold text-ink-primary">
            <Link
              to={`/intelligence/skills/${skill.id}`}
              className="transition-colors hover:text-ink-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              {skill.name}
            </Link>
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-body">
            {skill.description}
          </p>
        </div>

        <ul className="list-disc space-y-1 pl-4 text-xs text-ink-muted">
          {skill.competencies.slice(0, 2).map((comp, idx) => (
            <li key={idx}>{comp}</li>
          ))}
        </ul>
      </div>

      <div className="mt-4 space-y-3 border-t border-line pt-3.5">
        {related.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Related:
            </span>
            {related.slice(0, 2).map((rel) => (
              <Link
                key={rel.id}
                to={`/intelligence/skills/${rel.id}`}
                className="rounded border border-line bg-canvas px-2 py-0.5 text-[11px] text-ink-primary transition-colors hover:border-line-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                {rel.shortName}
              </Link>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            to={`/intelligence/skills/${skill.id}`}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-action-bg px-3 text-xs font-medium text-action-fg transition-colors hover:bg-action-bg-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <span>Inspect skill</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
          {skill.learningLinks[0] && (
            <Link
              to={skill.learningLinks[0].to}
              className="text-xs font-medium text-ink-primary underline decoration-line underline-offset-4 transition-colors hover:decoration-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              Develop this skill
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
