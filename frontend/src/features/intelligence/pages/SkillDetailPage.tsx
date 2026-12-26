import { ArrowLeft, ArrowRight, BookOpen, Code2 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import {
  getAllSkills,
  getSkillById,
  getSkillCategoryById,
} from "../../../services/intelligenceService";
import type { SkillNode } from "../../../types/intelligence";
import { IntelligenceBreadcrumb } from "../components/IntelligenceBreadcrumb";
import { IntelligenceHeader } from "../components/IntelligenceHeader";
import { IntelligenceNotFound } from "../components/IntelligenceNotFound";

/**
 * Individual Skill Detail page mounted at /intelligence/skills/:skillId.
 * Connects prerequisites, related skills, Learning Workspace modules, and
 * Assessments without duplicating learning or assessment functionality.
 */
export function SkillDetailPage() {
  const { skillId } = useParams<{ skillId: string }>();
  const skill = getSkillById(skillId);

  if (!skill) {
    return (
      <IntelligenceNotFound
        title="Skill not found"
        description="The requested skill identifier does not match any entry in the Skill Intelligence directory."
        backLabel="Browse Skills Directory"
        backTo="/intelligence/skills"
      />
    );
  }

  const category = getSkillCategoryById(skill.categoryId);
  const allSkills = getAllSkills();
  const byId = new Map(allSkills.map((s) => [s.id, s]));

  const prerequisites = skill.prerequisiteSkillIds
    .map((id) => byId.get(id))
    .filter((item): item is SkillNode => Boolean(item));
  const relatedSkills = skill.relatedSkillIds
    .map((id) => byId.get(id))
    .filter((item): item is SkillNode => Boolean(item));

  return (
    <div className="space-y-6">
      <IntelligenceBreadcrumb
        items={[
          { label: "Skill Intelligence", to: "/intelligence" },
          { label: "Skills Directory", to: "/intelligence/skills" },
          { label: skill.name },
        ]}
      />

      <IntelligenceHeader
        eyebrow={`${category?.label ?? skill.categoryId}${skill.mvpDomainTag ? ` · ${skill.mvpDomainTag}` : ""}`}
        title={skill.name}
        description={skill.description}
        badge={
          <span className="inline-flex items-center rounded border border-line bg-panel px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
            {skill.competency.label}
          </span>
        }
        actions={
          <Link
            to="/intelligence/skills"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-panel px-3 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Skills Directory</span>
          </Link>
        }
      />

      {/* Current competency state band */}
      <section
        aria-label="Current competency state"
        className="rounded-lg border border-line bg-subtle p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Current competency state
            </p>
            <p className="mt-1 font-display text-base font-semibold text-ink-primary">
              {skill.competency.label}
              {skill.competency.score !== null && skill.competency.maxScore !== null
                ? ` (${skill.competency.score} / ${skill.competency.maxScore})`
                : ""}
            </p>
          </div>
          <Link
            to="/intelligence/gaps"
            className="text-xs font-medium text-ink-primary underline decoration-line underline-offset-4 hover:decoration-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            Inspect Skill Gap Analysis
          </Link>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-ink-body">
          {skill.competency.evidenceSource ??
            "No backend diagnostic or practical assessment score has been recorded for this skill yet."}
        </p>
      </section>

      {/* Competencies & learning objectives */}
      <div className="grid gap-5 md:grid-cols-2">
        <section className="space-y-2.5 rounded-lg border border-line bg-panel p-5">
          <h2 className="font-display text-base font-semibold text-ink-primary">
            Associated competencies
          </h2>
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-body">
            {skill.competencies.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-2.5 rounded-lg border border-line bg-panel p-5">
          <h2 className="font-display text-base font-semibold text-ink-primary">
            Learning objectives
          </h2>
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-body">
            {skill.learningObjectives.map((obj, idx) => (
              <li key={idx}>{obj}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* Prerequisite & related skills navigation */}
      <div className="grid gap-5 md:grid-cols-2">
        <section className="space-y-3 rounded-lg border border-line bg-panel p-5">
          <h2 className="font-display text-base font-semibold text-ink-primary">
            Prerequisite skills
          </h2>
          {prerequisites.length > 0 ? (
            <ul className="space-y-2">
              {prerequisites.map((pre) => (
                <li key={pre.id}>
                  <Link
                    to={`/intelligence/skills/${pre.id}`}
                    className="flex items-center justify-between gap-2 rounded-md border border-line bg-canvas px-3 py-2 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  >
                    <span>Explore prerequisites: {pre.name}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-ink-muted">
              Entry-level foundation skill — no prerequisite skills listed.
            </p>
          )}
        </section>

        <section className="space-y-3 rounded-lg border border-line bg-panel p-5">
          <h2 className="font-display text-base font-semibold text-ink-primary">
            Related skills
          </h2>
          {relatedSkills.length > 0 ? (
            <ul className="space-y-2">
              {relatedSkills.map((rel) => (
                <li key={rel.id}>
                  <Link
                    to={`/intelligence/skills/${rel.id}`}
                    className="flex items-center justify-between gap-2 rounded-md border border-line bg-canvas px-3 py-2 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  >
                    <span>{rel.name}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-ink-muted">No related skills linked.</p>
          )}
        </section>
      </div>

      {/* Learning & Assessment cross-module handoffs */}
      <div className="grid gap-5 md:grid-cols-2">
        <section className="space-y-3 rounded-lg border border-line bg-panel p-5">
          <div className="flex items-center gap-2 text-ink-primary">
            <BookOpen size={16} aria-hidden="true" />
            <h2 className="font-display text-base font-semibold">
              Learning Workspace links
            </h2>
          </div>
          <ul className="space-y-2.5">
            {skill.learningLinks.map((link) => (
              <li
                key={link.to}
                className="rounded-md border border-line bg-canvas p-3.5"
              >
                <Link
                  to={link.to}
                  className="text-xs font-semibold text-ink-primary underline decoration-line underline-offset-4 hover:decoration-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  {link.label}
                </Link>
                <p className="mt-1 text-xs text-ink-muted">{link.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3 rounded-lg border border-line bg-panel p-5">
          <div className="flex items-center gap-2 text-ink-primary">
            <Code2 size={16} aria-hidden="true" />
            <h2 className="font-display text-base font-semibold">
              Related Assessments
            </h2>
          </div>
          <ul className="space-y-2.5">
            {skill.assessmentLinks.map((link) => (
              <li
                key={link.to}
                className="rounded-md border border-line bg-canvas p-3.5"
              >
                <Link
                  to={link.to}
                  className="text-xs font-semibold text-ink-primary underline decoration-line underline-offset-4 hover:decoration-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  {link.label}
                </Link>
                <p className="mt-1 text-xs text-ink-muted">{link.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
