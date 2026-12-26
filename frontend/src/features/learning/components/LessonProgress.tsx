import type { LessonCompletionStatus } from "../../../types/learning";

export interface LessonProgressProps {
  status: LessonCompletionStatus | null;
  label?: string;
}

const STATUS_COPY: Record<LessonCompletionStatus, string> = {
  not_started: "Not started",
  in_progress: "In progress",
  completed: "Completed",
};

/**
 * Restrained completion indicator without fabricated percentages or progress rings.
 * Displays "Completion tracking pending" when no backend state is attached.
 */
export function LessonProgress({ status, label }: LessonProgressProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-ivory px-4 py-2.5 text-xs">
      <span className="font-mono text-[10px] uppercase tracking-[0.11em] text-muted">
        {label ?? "Learning status"}
      </span>
      <span
        className={`font-mono text-[10px] uppercase tracking-[0.1em] ${
          status === "completed"
            ? "text-forest"
            : status === "in_progress"
              ? "text-brass"
              : "text-muted"
        }`}
      >
        {status === null ? "Tracking pending backend" : STATUS_COPY[status]}
      </span>
    </div>
  );
}
