import type {
  AssessmentAvailability,
  AssessmentDifficulty,
  AssessmentStatusKind,
} from "../../../types/assessment";

const AVAILABILITY_STYLES: Record<AssessmentAvailability, string> = {
  available: "border-forest/25 bg-forest/10 text-forest",
  upcoming: "border-brass/40 bg-sand/60 text-forest-deep",
  completed: "border-sage/50 bg-sage/20 text-forest-deep",
  unavailable: "border-border bg-ivory text-muted",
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
        className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] ${AVAILABILITY_STYLES[availability]}`}
      >
        {AVAILABILITY_LABELS[availability]}
      </span>

      {status && status !== availability && (
        <span className="inline-flex items-center rounded border border-border bg-white/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-graphite/80">
          {STATUS_LABELS[status]}
        </span>
      )}

      {difficulty && (
        <span className="inline-flex items-center rounded border border-border bg-ivory px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
          {DIFFICULTY_LABELS[difficulty]}
        </span>
      )}

      {isIllustrative && (
        <span className="inline-flex items-center rounded border border-brass/35 bg-sand/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-forest-deep">
          Illustrative
        </span>
      )}
    </div>
  );
}
