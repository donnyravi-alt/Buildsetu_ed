import type {
  AssessmentAvailability,
  AssessmentDifficulty,
  AssessmentStatusKind,
} from "../../../types/assessment";

const AVAILABILITY_STYLES: Record<AssessmentAvailability, string> = {
  available: "border-line-strong bg-status-success-bg text-ink-primary",
  upcoming: "border-status-warning-border bg-subtle text-ink-primary",
  completed: "border-sage/50 bg-sage/20 text-ink-primary",
  unavailable: "border-line bg-canvas text-ink-muted",
};

const AVAILABILITY_LABELS: Record<AssessmentAvailability, string> = {
  available: "Available",
  upcoming: "Upcoming",
  completed: "Completed",
  unavailable: "Unavailable",
};

const STATUS_LABELS: Record<AssessmentStatusKind, string> = {
  not_started: "Not started",
  preview_only: "Preview only",
  in_progress: "In progress",
  completed: "Completed",
  upcoming: "Scheduled",
  unavailable: "Backend pending",
};

const DIFFICULTY_LABELS: Record<AssessmentDifficulty, string> = {
  foundational: "Foundational",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export interface AssessmentStatusProps {
  availability: AssessmentAvailability;
  status?: AssessmentStatusKind;
  difficulty?: AssessmentDifficulty;
  isIllustrative?: boolean;
}

/**
 * Calm, restrained badges communicating assessment availability, status, difficulty,
 * and illustrative fixture disclosure without decorative clutter.
 */
export function AssessmentStatus({
  availability,
  status,
  difficulty,
  isIllustrative,
}: AssessmentStatusProps) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span
        className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] ${AVAILABILITY_STYLES[availability]}`}
      >
        {AVAILABILITY_LABELS[availability]}
      </span>

      {status && status !== availability && (
        <span className="inline-flex items-center rounded border border-line bg-panel px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-body">
          {STATUS_LABELS[status]}
        </span>
      )}

      {difficulty && (
        <span className="inline-flex items-center rounded border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
          {DIFFICULTY_LABELS[difficulty]}
        </span>
      )}

      {isIllustrative && (
        <span className="inline-flex items-center rounded border border-status-warning-border bg-subtle px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-primary">
          Illustrative
        </span>
      )}
    </div>
  );
}
