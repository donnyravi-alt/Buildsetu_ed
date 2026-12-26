import type { ReactNode } from "react";

export interface SectionHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  bordered?: boolean;
  className?: string;
}

/**
 * Reusable h2 section heading for grouping workspace panels without visual clutter.
 */
export function SectionHeader({
  title,
  description,
  actions,
  bordered = false,
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between ${
        bordered ? "border-b border-line pb-3" : ""
      } ${className}`}
    >
      <div className="min-w-0">
        <h2 className="font-display text-lg font-semibold leading-[1.3] tracking-[-0.015em] text-ink-primary">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}
