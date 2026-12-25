import type { ReactNode } from "react";

export interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  badge?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

/**
 * Editorial page header for authenticated workspace views.
 * Renders a single semantic h1 with consistent ASCENDARY typography and a crisp hairline divider.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  badge,
  actions,
  className = "",
}: PageHeaderProps) {
  return (
    <header
      className={`flex flex-col gap-4 border-b border-border pb-5 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className="min-w-0 max-w-3xl">
        {(eyebrow || badge) && (
          <div className="flex flex-wrap items-center gap-3">
            {eyebrow && (
              <p className="font-mono text-[11px] uppercase tracking-[0.13em] text-brass">
                {eyebrow}
              </p>
            )}
            {badge}
          </div>
        )}
        <h1 className="mt-1.5 font-display text-[1.6rem] font-bold leading-[1.2] tracking-[-0.024em] text-forest sm:text-[1.85rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          {actions}
        </div>
      )}
    </header>
  );
}
