import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SectionHeader } from "../../../../components/ui/workspace";
import { PRIMARY_NAV_ITEMS, type WorkspaceRoutePath } from "../../navigation";

const QUICK_NAV_PATHS: readonly WorkspaceRoutePath[] = [
  "/learning",
  "/assessments",
  "/intelligence",
  "/roadmap",
  "/progress",
  "/achievements",
];

const QUICK_NAV_SUMMARIES: Partial<Record<WorkspaceRoutePath, string>> = {
  "/learning": "Topic-based lessons and focused practice tracks.",
  "/assessments": "Diagnostic checks and practical coding evaluations.",
  "/intelligence": "Evidence-backed skill gaps and next priorities.",
  "/roadmap": "Sequenced preparation path across core domains.",
  "/progress": "Attempt logs and longitudinal improvement history.",
  "/achievements": "Milestones backed by deterministic verification.",
};

/**
 * Quick entry points derived directly from PRIMARY_NAV_ITEMS (single source of truth).
 * Zero duplicated routes or URL strings.
 */
export function QuickNavigation() {
  const items = PRIMARY_NAV_ITEMS.filter((item) =>
    QUICK_NAV_PATHS.includes(item.path)
  );

  return (
    <section aria-label="Quick navigation" className="space-y-3.5">
      <SectionHeader
        title="Continue in workspace"
        description="Direct entry points to each core product area."
      />
      <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              to={item.path}
              className="group flex items-start justify-between gap-3 bg-white/80 p-4 transition-colors hover:bg-sand/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brass"
            >
              <div className="flex min-w-0 items-start gap-3">
                <span
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-ivory text-forest transition-colors group-hover:border-brass/45"
                  aria-hidden="true"
                >
                  <Icon size={15} strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-forest">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">
                    {QUICK_NAV_SUMMARIES[item.path] ?? item.description}
                  </p>
                </div>
              </div>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="mt-1 shrink-0 text-muted transition-colors group-hover:text-brass"
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
