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
      className={`rounded-md border border-brass/50 bg-sand/35 p-6 text-graphite ${className}`}
    >
      <div className="flex items-start gap-3">
        <span
          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded border border-brass/40 bg-ivory text-brass"
          aria-hidden="true"
        >
          <AlertCircle size={16} strokeWidth={1.9} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-base font-semibold text-forest">
            {title}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-graphite/90">
            {description}
          </p>
          {(onRetry || action) && (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="inline-flex items-center justify-center rounded border border-forest bg-forest px-3.5 py-2 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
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
