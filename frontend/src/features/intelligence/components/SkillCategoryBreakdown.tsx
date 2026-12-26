import type { SkillCategoryMeta, SkillNode } from "../../../types/intelligence";

export interface SkillCategoryBreakdownProps {
  categories: readonly SkillCategoryMeta[];
  skills: readonly SkillNode[];
  isIllustrative?: boolean;
}

/**
 * Accessible SVG distribution chart comparing total catalog skills vs.
 * assessed skills per configurable category using semantic chart CSS variables.
 */
export function SkillCategoryBreakdown({
  categories,
  skills,
  isIllustrative = false,
}: SkillCategoryBreakdownProps) {
  const rows = categories.map((cat) => {
    const matching = skills.filter((s) => s.categoryId === cat.id);
    const assessed = matching.filter(
      (s) => s.competency.status !== "not_assessed"
    ).length;
    return {
      category: cat,
      total: matching.length,
      assessed,
    };
  });

  const maxTotal = Math.max(1, ...rows.map((r) => r.total));

  return (
    <section
      aria-label="Skill category distribution"
      className="space-y-4 rounded-lg border border-line bg-panel p-5 shadow-ws-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-semibold text-ink-primary">
            Skill category distribution
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            Catalog structure across configurable categories paired with verified
            assessment coverage.
          </p>
        </div>

        <span className="inline-flex items-center rounded border border-line bg-subtle px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
          {isIllustrative
            ? "Illustrative coverage overlay"
            : "Catalog · 0 assessed"}
        </span>
      </div>

      <ul className="space-y-3" aria-label="Category bars">
        {rows.map(({ category, total, assessed }) => {
          const catalogPct = Math.round((total / maxTotal) * 100);
          const assessedPct =
            total > 0 ? Math.round((assessed / maxTotal) * 100) : 0;

          return (
            <li key={category.id} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                <span className="font-medium text-ink-primary">
                  {category.label}
                  {!category.inMvpAssessmentScope && (
                    <span className="ml-2 font-mono text-[11px] font-normal uppercase tracking-[0.05em] text-ink-muted">
                      Context area
                    </span>
                  )}
                </span>
                <span className="font-mono text-[11px] tabular-nums text-ink-muted">
                  {assessed}/{total} assessed
                </span>
              </div>

              <svg
                role="img"
                aria-label={`${category.label}: ${total} catalog skills, ${assessed} assessed`}
                viewBox="0 0 100 6"
                preserveAspectRatio="none"
                className="block h-2.5 w-full overflow-hidden rounded-full border border-line bg-canvas"
              >
                <rect
                  x="0"
                  y="0"
                  width={catalogPct}
                  height="6"
                  fill="var(--asc-chart-base)"
                />
                {assessedPct > 0 && (
                  <rect
                    x="0"
                    y="0"
                    width={assessedPct}
                    height="6"
                    fill="var(--asc-chart-active)"
                  />
                )}
              </svg>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap items-center gap-4 border-t border-line pt-3 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 rounded-sm border border-line"
            style={{ backgroundColor: "var(--asc-chart-base)" }}
          />
          Catalog skills defined
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 rounded-sm"
            style={{ backgroundColor: "var(--asc-chart-active)" }}
          />
          Verified by assessment
        </span>
      </div>
    </section>
  );
}
