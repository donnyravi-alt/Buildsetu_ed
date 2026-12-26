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
 * Uses semantic contrast-checked ink tokens (accessible bronze eyebrow on ivory,
 * warm brass on dark) and a crisp hairline divider.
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
      className={`flex flex-col gap-4 border-b border-line pb-5 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className="min-w-0 max-w-3xl">
        {(eyebrow || badge) && (
          <div className="flex flex-wrap items-center gap-3">
            {eyebrow && (
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-accent">
                {eyebrow}
              </p>
            )}
            {badge}
          </div>
        )}
        <h1 className="mt-1.5 font-display text-[1.55rem] font-bold leading-[1.2] tracking-[-0.024em] text-ink-primary sm:text-[1.8rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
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
