import { Play, Send } from "lucide-react";
import { useState } from "react";
import type { SubmissionState } from "../../../types/assessment";

export interface SubmissionControlsProps {
  executionConnected: boolean;
  submissionState: SubmissionState;
  onRunCode: () => void;
  onConfirmSubmit: () => void;
  isBusy?: boolean;
}

/**
 * Run Code & Submit Assessment controls with inline confirmation step.
 * Uses explicit semantic disabled/status tokens so Light and Dark modes stay unmistakable.
 */
export function SubmissionControls({
  executionConnected,
  submissionState,
  onRunCode,
  onConfirmSubmit,
  isBusy = false,
}: SubmissionControlsProps) {
  const [confirmingSubmit, setConfirmingSubmit] = useState(false);

  const controlsDisabled = !executionConnected || isBusy;

  const handleConfirm = () => {
    setConfirmingSubmit(false);
    onConfirmSubmit();
  };

  return (
    <section
      aria-label="Execution and submission controls"
      className="space-y-3 rounded-lg border border-line bg-panel p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onRunCode}
            disabled={controlsDisabled}
            aria-describedby={!executionConnected ? "execution-unavailable-note" : undefined}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-line-strong bg-action-secondary px-4 text-xs font-medium text-ink-primary transition-colors hover:bg-action-secondary-hover disabled:cursor-not-allowed disabled:border-line disabled:bg-action-disabled-bg disabled:text-action-disabled-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <Play size={13} aria-hidden="true" />
            <span>Run Code</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmingSubmit(true)}
            disabled={controlsDisabled}
            aria-describedby={!executionConnected ? "execution-unavailable-note" : undefined}
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-action-bg px-4 text-xs font-medium text-action-fg transition-colors hover:bg-action-hover disabled:cursor-not-allowed disabled:bg-action-disabled-bg disabled:text-action-disabled-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <Send size={13} aria-hidden="true" />
            <span>Submit Assessment</span>
          </button>
        </div>

        {!executionConnected && (
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
            Sandbox offline
          </span>
        )}
      </div>

      {confirmingSubmit && executionConnected && (
        <div
          role="region"
          aria-label="Confirm assessment submission"
          className="space-y-2.5 rounded-md border border-status-warning-border bg-status-warning-bg p-3.5"
        >
          <p className="text-xs leading-relaxed text-status-warning-fg">
            Submit this assessment for deterministic server-side evaluation?
            Once submitted, grading executes asynchronously via the backend job
            queue.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleConfirm}
              className="inline-flex h-8 items-center rounded-md bg-action-bg px-3 text-xs font-medium text-action-fg transition-colors hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              Confirm submission
            </button>
            <button
              type="button"
              onClick={() => setConfirmingSubmit(false)}
              className="inline-flex h-8 items-center rounded-md border border-line bg-panel px-3 text-xs font-medium text-ink-body transition-colors hover:border-line-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <p
        id="execution-unavailable-note"
        role="status"
        className={`rounded-md border px-3 py-2 text-xs leading-relaxed ${
          submissionState.status === "error"
            ? "border-status-error-border bg-status-error-bg text-status-error-fg"
            : submissionState.status === "submitted_pending"
              ? "border-status-info-border bg-status-info-bg text-status-info-fg"
              : "border-line bg-subtle/70 text-ink-muted"
        }`}
      >
        {submissionState.message}
        {submissionState.jobId && (
          <span className="ml-2 font-mono text-[11px] text-ink-primary">
            (Job: {submissionState.jobId})
          </span>
        )}
      </p>
    </section>
  );
}
