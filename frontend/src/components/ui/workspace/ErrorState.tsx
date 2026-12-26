import { AlertCircle } from "lucide-react";
import type { ReactNode } from "react";

export interface ErrorStateProps {
  title?: string;
  description: string;
  retryLabel?: string;
  onRetry?: () => void;
  action?: ReactNode;
  className?: string;
}

/**
 * Accessible error state panel. Displays user-safe copy only (never raw stack traces).
 */
export function ErrorState({
  title = "Unable to load this section",
  description,
  retryLabel = "Try again",
  onRetry,
  action,
  className = "",
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={`rounded-lg border border-status-error-border bg-status-error-bg p-5 text-ink-body sm:p-6 ${className}`}
    >
      <div className="flex items-start gap-3">
        <span
          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-status-error-border bg-panel text-status-error-fg"
          aria-hidden="true"
        >
          <AlertCircle size={16} strokeWidth={1.9} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-base font-semibold text-status-error-fg">
            {title}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-ink-body">
            {description}
          </p>
          {(onRetry || action) && (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="inline-flex h-9 items-center justify-center rounded-md bg-action-bg px-4 text-xs font-medium text-action-fg transition-colors hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  {retryLabel}
                </button>
              )}
              {action}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
