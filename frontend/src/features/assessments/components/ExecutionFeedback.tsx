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
    style: "border-forest/30 bg-forest/10 text-forest",
    icon: CheckCircle2,
  },
  failed: {
    label: "Failed",
    style: "border-brass/45 bg-sand/50 text-forest-deep",
    icon: XCircle,
  },
  compilation_error: {
    label: "Compilation error",
    style: "border-brass/50 bg-sand/60 text-forest-deep",
    icon: AlertCircle,
  },
  runtime_error: {
    label: "Runtime error",
    style: "border-brass/50 bg-sand/60 text-forest-deep",
    icon: AlertCircle,
  },
  time_limit_exceeded: {
    label: "Time limit exceeded",
    style: "border-border bg-sand/40 text-forest-deep",
    icon: Clock,
  },
  memory_limit_exceeded: {
    label: "Memory limit exceeded",
    style: "border-border bg-sand/40 text-forest-deep",
    icon: Cpu,
  },
  execution_unavailable: {
    label: "Execution unavailable",
    style: "border-border bg-ivory text-muted",
    icon: ServerOff,
  },
  pending_execution: {
    label: "Pending execution",
    style: "border-sage/50 bg-sage/15 text-forest-deep",
    icon: Hourglass,
  },
};

export interface ExecutionFeedbackProps {
  feedback: ExecutionFeedbackState;
}

/**
 * Structured execution feedback renderer supporting all 8 backend outcome states
 * without fabricating success when the sandbox API is unavailable.
 */
export function ExecutionFeedback({ feedback }: ExecutionFeedbackProps) {
  const meta = STATUS_META[feedback.status];
  const Icon = meta.icon;

  return (
    <section
      aria-label="Execution feedback"
      aria-live="polite"
      className="space-y-3 rounded-lg border border-border bg-white/85 p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Icon size={16} aria-hidden="true" className="shrink-0 text-forest-deep" />
          <h3 className="font-display text-sm font-semibold text-forest">
            {feedback.title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] ${meta.style}`}
          >
            {meta.label}
          </span>
          {feedback.isIllustrative && (
            <span className="inline-flex items-center rounded border border-brass/35 bg-sand/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-forest-deep">
              Illustrative demo
            </span>
          )}
        </div>
      </div>

      <p className="text-xs leading-relaxed text-graphite/85">{feedback.summary}</p>

      {(feedback.passedCount !== undefined && feedback.totalCount !== undefined) ||
      feedback.durationMs !== undefined ||
      feedback.jobId ? (
        <dl className="flex flex-wrap gap-x-5 gap-y-1.5 border-t border-border/70 pt-2.5 font-mono text-[11px] text-muted">
          {feedback.passedCount !== undefined && feedback.totalCount !== undefined && (
            <div>
              <dt className="sr-only">Test count</dt>
              <dd>
                Tests: {feedback.passedCount}/{feedback.totalCount}
              </dd>
            </div>
          )}
          {feedback.durationMs !== undefined && (
            <div>
              <dt className="sr-only">Runtime</dt>
              <dd>Runtime: {feedback.durationMs} ms</dd>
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
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
            Standard output (truncated)
          </p>
          <pre className="overflow-x-auto rounded border border-border bg-ivory p-2.5 font-mono text-[12px] text-graphite">
            {feedback.stdout}
          </pre>
        </div>
      )}

      {feedback.stderr && (
        <div className="space-y-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
            Error output
          </p>
          <pre className="overflow-x-auto rounded border border-border bg-ivory p-2.5 font-mono text-[12px] text-graphite">
            {feedback.stderr}
          </pre>
        </div>
      )}

      {feedback.hint && (
        <div className="rounded border border-brass/35 bg-sand/30 p-3 text-xs text-graphite/90">
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-forest-deep">
            Non-authoritative hint (does not override grade)
          </p>
          <p className="mt-1 leading-relaxed">{feedback.hint}</p>
        </div>
      )}
    </section>
  );
}
