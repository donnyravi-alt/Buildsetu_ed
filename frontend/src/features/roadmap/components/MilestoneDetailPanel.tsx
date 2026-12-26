import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type {
  RoadmapMilestone,
  RoadmapMilestoneStatus,
} from "../../../types/roadmap";

const STATUS_META: Record<
  RoadmapMilestoneStatus,
  { label: string; badgeClass: string }
> = {
  not_started: {
    label: "Not started",
    badgeClass: "border-line bg-canvas text-ink-muted",
  },
  in_progress: {
    label: "In progress",
    badgeClass: "border-status-warning-border bg-status-warning-bg text-status-warning-fg",
  },
  completed: {
    label: "Completed",
    badgeClass: "border-status-success-border bg-status-success-bg text-status-success-fg",
  },
  blocked: {
    label: "Blocked",
    badgeClass: "border-line bg-subtle text-ink-body",
  },
  upcoming: {
    label: "Upcoming",
    badgeClass: "border-line bg-panel text-ink-muted",
  },
};

export interface MilestoneDetailPanelProps {
  milestone: RoadmapMilestone;
  showDedicatedPageLink?: boolean;
}

/**
 * Reusable milestone inspection view showing prerequisites, requirements,
 * expected outcome, associated skills, learning module, and related assessment.
 */
export function MilestoneDetailPanel({
  milestone,
  showDedicatedPageLink = true,
}: MilestoneDetailPanelProps) {
  const statusInfo = STATUS_META[milestone.status];

  return (
    <section
      aria-label={`Milestone details: ${milestone.title}`}
      className="space-y-4 rounded-lg border border-line bg-panel p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-line pb-3.5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Milestone 0{milestone.order} · {milestone.domainLabel}
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold text-ink-primary">
            {milestone.title}
          </h3>
        </div>

        <span
          className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] ${statusInfo.badgeClass}`}
        >
          {statusInfo.label}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-ink-body">
        {milestone.description}
      </p>

      {milestone.blockedReason && (
        <p className="rounded border border-line bg-canvas px-3 py-2 text-xs text-ink-muted">
          <strong>Blocked status note:</strong> {milestone.blockedReason}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
            Prerequisites
          </p>
          <ul className="list-disc space-y-1 pl-4 text-xs text-ink-body">
            {milestone.prerequisites.map((pre, idx) => (
              <li key={idx}>{pre}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
            Requirements
          </p>
          <ul className="list-disc space-y-1 pl-4 text-xs text-ink-body">
            {milestone.requirements.map((req, idx) => (
              <li key={idx}>{req}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-md border border-line bg-canvas p-3.5 text-xs">
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
          Expected outcome
        </p>
        <p className="mt-1 leading-relaxed text-ink-body">
          {milestone.expectedOutcome}
        </p>
      </div>

      {milestone.associatedSkills.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
            Associated skills:
          </span>
          {milestone.associatedSkills.map((sk) => (
            <Link
              key={sk.to}
              to={sk.to}
              className="rounded border border-line bg-canvas px-2.5 py-1 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              {sk.label}
            </Link>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 border-t border-line pt-3.5">
        <Link
          to={milestone.learningLink.to}
          className="inline-flex h-8 items-center gap-1.5 rounded-md bg-action-bg px-3 text-xs font-medium text-action-fg transition-colors hover:bg-action-bg-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <span>{milestone.learningLink.label}</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>

        <Link
          to={milestone.assessmentLink.to}
          className="inline-flex h-8 items-center rounded-md border border-line bg-canvas px-3 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          {milestone.assessmentLink.label}
        </Link>

        {showDedicatedPageLink && (
          <Link
            to={`/roadmap/${milestone.id}`}
            className="ml-auto text-xs font-medium text-ink-muted underline decoration-line underline-offset-4 hover:text-ink-primary hover:decoration-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            Open milestone page
          </Link>
        )}
      </div>
    </section>
  );
}
