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
 * Keeps actions honestly disabled with explicit explanation when the isolated
 * execution/submission backend is not connected.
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
      className="space-y-3 rounded-lg border border-border bg-white/85 p-4"
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={onRunCode}
          disabled={controlsDisabled}
          aria-describedby={!executionConnected ? "execution-unavailable-note" : undefined}
          className="inline-flex h-9 items-center gap-1.5 rounded-md border border-forest bg-ivory px-4 text-xs font-medium text-forest transition-colors hover:bg-sand/40 disabled:cursor-not-allowed disabled:border-border disabled:bg-ivory disabled:text-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          <Play size={13} aria-hidden="true" />
          <span>Run Code</span>
        </button>

        <button
          type="button"
          onClick={() => setConfirmingSubmit(true)}
          disabled={controlsDisabled}
          aria-describedby={!executionConnected ? "execution-unavailable-note" : undefined}
          className="inline-flex h-9 items-center gap-1.5 rounded-md bg-forest px-4 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep disabled:cursor-not-allowed disabled:bg-muted/50 disabled:text-ivory/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          <Send size={13} aria-hidden="true" />
          <span>Submit Assessment</span>
        </button>
      </div>

      {confirmingSubmit && executionConnected && (
        <div
          role="region"
          aria-label="Confirm assessment submission"
          className="space-y-2.5 rounded-md border border-brass/45 bg-sand/35 p-3.5"
        >
          <p className="text-xs leading-relaxed text-forest-deep">
            Submit this assessment for deterministic server-side evaluation?
            Once submitted, grading executes asynchronously via the backend job
            queue.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleConfirm}
              className="inline-flex h-8 items-center rounded-md bg-forest px-3 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              Confirm submission
            </button>
            <button
              type="button"
              onClick={() => setConfirmingSubmit(false)}
              className="inline-flex h-8 items-center rounded-md border border-border bg-ivory px-3 text-xs font-medium text-graphite transition-colors hover:border-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <p
        id="execution-unavailable-note"
        role="status"
        className={`rounded border px-3 py-2 text-xs leading-relaxed ${
          submissionState.status === "error"
            ? "border-brass/50 bg-sand/45 text-forest-deep"
            : submissionState.status === "submitted_pending"
              ? "border-sage/50 bg-sage/15 text-forest-deep"
              : "border-border bg-ivory text-muted"
        }`}
      >
        {submissionState.message}
        {submissionState.jobId && (
          <span className="ml-2 font-mono text-[11px] text-forest">
            (Job: {submissionState.jobId})
          </span>
        )}
      </p>
    </section>
  );
}
