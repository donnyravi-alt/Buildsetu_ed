import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
  note?: string;
  /** "panel" draws a crisp bordered container; "embedded" avoids double borders inside split panels. */
  variant?: "panel" | "embedded";
  className?: string;
}

/**
 * Calm architectural empty state for modules awaiting user actions or backend data.
 */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  note,
  variant = "panel",
  className = "",
}: EmptyStateProps) {
  const surfaceClasses =
    variant === "panel"
      ? "rounded-lg border border-border bg-white/65 px-5 py-6 sm:px-6"
      : "px-0 py-0";

  return (
    <section
      className={`flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between ${surfaceClasses} ${className}`}
    >
      <div className="flex items-start gap-3.5">
        {Icon && (
          <span
            className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-ivory text-forest"
            aria-hidden="true"
          >
            <Icon size={16} strokeWidth={1.75} />
          </span>
        )}
        <div className="min-w-0">
          <h3 className="font-display text-[15px] font-semibold text-forest">
            {title}
          </h3>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">
            {description}
          </p>
          {note && (
            <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.11em] text-muted">
              {note}
            </p>
          )}
        </div>
      </div>
      {action && (
        <div className="flex shrink-0 flex-wrap items-center gap-2.5 sm:pt-0.5">
          {action}
        </div>
      )}
    </section>
  );
}
