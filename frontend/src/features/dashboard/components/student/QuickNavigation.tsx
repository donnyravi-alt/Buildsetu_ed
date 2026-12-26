import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PRIMARY_NAV_ITEMS, type WorkspaceRoutePath } from "../../navigation";

const QUICK_NAV_PATHS: readonly WorkspaceRoutePath[] = [
  "/learning",
  "/assessments",
  "/intelligence",
  "/roadmap",
  "/progress",
  "/achievements",
];

/**
 * Restrained single-row workspace jump strip derived from PRIMARY_NAV_ITEMS.
 * Replaces the heavy 6-card duplicate grid so sidebar navigation remains primary
 * while keeping direct sibling shortcuts keyboard-accessible.
 */
export function QuickNavigation() {
  const items = PRIMARY_NAV_ITEMS.filter((item) =>
    QUICK_NAV_PATHS.includes(item.path)
  );

  return (
    <section
      aria-label="Quick navigation"
      className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <h2 className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
        Jump to workspace
      </h2>
      <ul className="flex flex-wrap items-center gap-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <Link
                to={item.path}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-panel px-3 text-xs font-medium text-ink-body transition-colors hover:border-line-strong hover:bg-subtle hover:text-ink-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                <Icon
                  size={13}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="text-ink-muted"
                />
                <span>{item.label}</span>
                <ArrowUpRight
                  size={12}
                  aria-hidden="true"
                  className="text-ink-muted/80"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
