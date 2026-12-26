import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Cpu,
  Hourglass,
  ServerOff,
  XCircle,
} from "lucide-react";
import type {
  ExecutionFeedbackState,
  ExecutionFeedbackStatus,
} from "../../../types/assessment";

const STATUS_META: Record<
  ExecutionFeedbackStatus,
  { label: string; style: string; icon: typeof ServerOff }
> = {
  passed: {
    label: "Passed",
    style:
      "border-status-success-border bg-status-success-bg text-status-success-fg",
    icon: CheckCircle2,
  },
  failed: {
    label: "Failed",
    style:
      "border-status-error-border bg-status-error-bg text-status-error-fg",
    icon: XCircle,
  },
  compilation_error: {
    label: "Compilation error",
    style:
      "border-status-error-border bg-status-error-bg text-status-error-fg",
    icon: AlertCircle,
  },
  runtime_error: {
    label: "Runtime error",
    style:
      "border-status-error-border bg-status-error-bg text-status-error-fg",
    icon: AlertCircle,
  },
  time_limit_exceeded: {
    label: "Time limit exceeded",
    style:
      "border-status-warning-border bg-status-warning-bg text-status-warning-fg",
    icon: Clock,
  },
  memory_limit_exceeded: {
    label: "Memory limit exceeded",
    style:
      "border-status-warning-border bg-status-warning-bg text-status-warning-fg",
    icon: Cpu,
  },
  execution_unavailable: {
    label: "Execution unavailable",
    style: "border-line bg-subtle text-ink-muted",
    icon: ServerOff,
  },
  pending_execution: {
    label: "Pending execution",
    style: "border-status-info-border bg-status-info-bg text-status-info-fg",
    icon: Hourglass,
  },
};

export interface ExecutionFeedbackProps {
  feedback: ExecutionFeedbackState;
}

/**
 * Structured execution feedback renderer supporting all 8 backend outcome states
 * using semantic Light/Dark status tokens.
 */
export function ExecutionFeedback({ feedback }: ExecutionFeedbackProps) {
  const meta = STATUS_META[feedback.status];
  const Icon = meta.icon;

  return (
    <section
      aria-label="Execution feedback"
      aria-live="polite"
      className="h-full space-y-3 rounded-lg border border-line bg-panel p-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <Icon size={16} aria-hidden="true" className="shrink-0 text-ink-primary" />
          <h3 className="font-display text-sm font-semibold text-ink-primary">
            {feedback.title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.06em] ${meta.style}`}
          >
            {meta.label}
          </span>
          {feedback.isIllustrative && (
            <span className="inline-flex items-center rounded border border-status-warning-border bg-status-warning-bg px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-status-warning-fg">
              Illustrative demo
            </span>
          )}
        </div>
      </div>

      <p className="text-xs leading-relaxed text-ink-body">{feedback.summary}</p>

      {(feedback.passedCount !== undefined && feedback.totalCount !== undefined) ||
      feedback.durationMs !== undefined ||
      feedback.jobId ? (
        <dl className="flex flex-wrap gap-x-5 gap-y-1.5 border-t border-line pt-2.5 font-mono text-[11px] text-ink-muted">
          {feedback.passedCount !== undefined && feedback.totalCount !== undefined && (
            <div>
              <dt className="sr-only">Test count</dt>
              <dd className="tabular-nums">
                Tests: {feedback.passedCount}/{feedback.totalCount}
              </dd>
            </div>
          )}
          {feedback.durationMs !== undefined && (
            <div>
              <dt className="sr-only">Runtime</dt>
              <dd className="tabular-nums">Runtime: {feedback.durationMs} ms</dd>
            </div>
          )}
          {feedback.jobId && (
            <div>
              <dt className="sr-only">Job ID</dt>
              <dd>Job: {feedback.jobId}</dd>
            </div>
          )}
        </dl>
      ) : null}

      {feedback.stdout && (
        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
            Standard output (truncated)
          </p>
          <pre className="overflow-x-auto rounded border border-line bg-canvas p-2.5 font-mono text-xs text-ink-body">
            {feedback.stdout}
          </pre>
        </div>
      )}

      {feedback.stderr && (
        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-status-error-fg">
            Error output
          </p>
          <pre className="overflow-x-auto rounded border border-status-error-border bg-status-error-bg p-2.5 font-mono text-xs text-status-error-fg">
            {feedback.stderr}
          </pre>
        </div>
      )}

      {feedback.hint && (
        <div className="rounded-md border border-status-warning-border bg-status-warning-bg p-3 text-xs text-ink-body">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-status-warning-fg">
            Non-authoritative hint (does not override grade)
          </p>
          <p className="mt-1 leading-relaxed">{feedback.hint}</p>
        </div>
      )}
    </section>
  );
}
