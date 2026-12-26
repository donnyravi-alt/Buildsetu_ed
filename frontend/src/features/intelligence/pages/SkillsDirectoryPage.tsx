import { ArrowLeft, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { EmptyState } from "../../../components/ui/workspace";
import {
  getAllSkills,
  getSkillCategories,
} from "../../../services/intelligenceService";
import type {
  SkillCategoryId,
  SkillCategoryMeta,
  SkillNode,
} from "../../../types/intelligence";
import { IntelligenceBreadcrumb } from "../components/IntelligenceBreadcrumb";
import { IntelligenceHeader } from "../components/IntelligenceHeader";
import { SkillCard } from "../components/SkillCard";

export interface SkillsDirectoryPageProps {
  /** Optional catalog injection strictly for empty/custom-category unit testing. */
  skillsOverride?: readonly SkillNode[];
  categoriesOverride?: readonly SkillCategoryMeta[];
}

/**
 * Browsable Skills Directory page mounted at /intelligence/skills.
 * Supports search and configurable category filtering without inventing skill ratings.
 */
export function SkillsDirectoryPage({
  skillsOverride,
  categoriesOverride,
}: SkillsDirectoryPageProps) {
  const categories = categoriesOverride ?? getSkillCategories();
  const skills = skillsOverride ?? getAllSkills();

  const [selectedCategory, setSelectedCategory] = useState<
    "all" | SkillCategoryId
  >("all");
  const [query, setQuery] = useState("");

  const categoriesById = useMemo(() => {
    const map: Record<string, SkillCategoryMeta> = {};
    for (const cat of categories) map[cat.id] = cat;
    return map;
  }, [categories]);

  const filteredSkills = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return skills.filter((skill) => {
      if (selectedCategory !== "all" && skill.categoryId !== selectedCategory) {
        return false;
      }
      if (!normalized) return true;
      const haystack = [
        skill.name,
        skill.description,
        categoriesById[skill.categoryId]?.label ?? skill.categoryId,
        skill.mvpDomainTag ?? "",
        ...skill.competencies,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [skills, selectedCategory, query, categoriesById]);

  const hasActiveFilters =
    selectedCategory !== "all" || query.trim().length > 0;

  return (
    <div className="space-y-6">
      <IntelligenceBreadcrumb
        items={[
          { label: "Skill Intelligence", to: "/intelligence" },
          { label: "Skills Directory" },
        ]}
      />

      <IntelligenceHeader
        title="Skills Directory"
        description="Explore individual competencies across configurable technical categories, trace prerequisites, and jump directly to related lessons or assessments."
        actions={
          <Link
            to="/intelligence"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-white/85 px-3 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-sand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Back to Overview</span>
          </Link>
        }
      />

      {/* Category filter buttons + search */}
      <div className="space-y-4">
        <div
          role="group"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`inline-flex h-9 items-center rounded-md border px-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
              selectedCategory === "all"
                ? "border-forest bg-forest text-ivory"
                : "border-border bg-white/80 text-graphite hover:border-forest hover:text-forest"
            }`}
          >
            All categories
          </button>

          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex h-9 items-center rounded-md border px-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
                  active
                    ? "border-forest bg-forest text-ivory"
                    : "border-border bg-white/80 text-graphite hover:border-forest hover:text-forest"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="relative flex w-full items-center sm:max-w-sm">
            <Search
              size={14}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 text-muted"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills, domains, or competencies"
              aria-label="Search skills"
              className="h-9 w-full rounded-md border border-border bg-white/85 pl-9 pr-3 text-xs text-graphite placeholder:text-muted/80 focus-visible:border-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/25"
            />
          </label>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setQuery("");
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-ivory px-3 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-sand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              <X size={13} aria-hidden="true" />
              <span>Clear filters</span>
            </button>
          )}
        </div>
      </div>

      {skills.length === 0 ? (
        <EmptyState
          title="No skills in directory yet"
          description="Skill definitions will populate here once curriculum metadata is synchronized."
        />
      ) : filteredSkills.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredSkills.map((skill) => (
            <SkillCard
              key={skill.id}
              skill={skill}
              category={categoriesById[skill.categoryId]}
              allSkills={skills}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No matching skills found"
          description="Try clearing your search term or switching back to all skill categories."
          action={
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setQuery("");
              }}
              className="inline-flex h-8 items-center rounded-md border border-border bg-ivory px-3 text-xs font-medium text-forest transition-colors hover:border-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              Clear filters
            </button>
          }
        />
      )}
    </div>
  );
}
