export interface LoadingStateProps {
  label?: string;
  rows?: number;
  className?: string;
}

/**
 * Calm accessible loading indicator for workspace queries and transitions.
 * Uses CSS-scoped shimmer control so prefers-reduced-motion disables animation cleanly.
 */
export function LoadingState({
  label = "Loading workspace content…",
  rows = 3,
  className = "",
}: LoadingStateProps) {
  const safeRows = Math.max(1, Math.min(6, rows));

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={`rounded-md border border-border bg-white/65 p-6 ${className}`}
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
        {label}
      </p>
      <div className="mt-5 space-y-3" aria-hidden="true">
        {Array.from({ length: safeRows }).map((_, index) => (
          <div
            key={index}
            className="asc-ws-skeleton h-4 rounded bg-sand/70"
            style={{ width: index === safeRows - 1 ? "64%" : "100%" }}
          />
        ))}
      </div>
    </div>
  );
}
