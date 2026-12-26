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
    badgeClass: "border-border bg-ivory text-muted",
  },
  in_progress: {
    label: "In progress",
    badgeClass: "border-brass/45 bg-sand/55 text-forest-deep",
  },
  completed: {
    label: "Completed",
    badgeClass: "border-forest/30 bg-forest/10 text-forest",
  },
  blocked: {
    label: "Blocked",
    badgeClass: "border-border bg-sand/30 text-graphite",
  },
  upcoming: {
    label: "Upcoming",
    badgeClass: "border-border bg-white text-muted",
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
      className="space-y-4 rounded-lg border border-border bg-white/85 p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-border/80 pb-3.5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Milestone 0{milestone.order} · {milestone.domainLabel}
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold text-forest">
            {milestone.title}
          </h3>
        </div>

        <span
          className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] ${statusInfo.badgeClass}`}
        >
          {statusInfo.label}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-graphite/90">
        {milestone.description}
      </p>

      {milestone.blockedReason && (
        <p className="rounded border border-border bg-ivory px-3 py-2 text-xs text-muted">
          <strong>Blocked status note:</strong> {milestone.blockedReason}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
            Prerequisites
          </p>
          <ul className="list-disc space-y-1 pl-4 text-xs text-graphite/85">
            {milestone.prerequisites.map((pre, idx) => (
              <li key={idx}>{pre}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
            Requirements
          </p>
          <ul className="list-disc space-y-1 pl-4 text-xs text-graphite/85">
            {milestone.requirements.map((req, idx) => (
              <li key={idx}>{req}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-md border border-border/80 bg-ivory/75 p-3.5 text-xs">
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
          Expected outcome
        </p>
        <p className="mt-1 leading-relaxed text-graphite">
          {milestone.expectedOutcome}
        </p>
      </div>

      {milestone.associatedSkills.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
            Associated skills:
          </span>
          {milestone.associatedSkills.map((sk) => (
            <Link
              key={sk.to}
              to={sk.to}
              className="rounded border border-border bg-ivory px-2.5 py-1 text-xs font-medium text-forest transition-colors hover:border-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              {sk.label}
            </Link>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 border-t border-border/80 pt-3.5">
        <Link
          to={milestone.learningLink.to}
          className="inline-flex h-8 items-center gap-1.5 rounded-md bg-forest px-3 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          <span>{milestone.learningLink.label}</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>

        <Link
          to={milestone.assessmentLink.to}
          className="inline-flex h-8 items-center rounded-md border border-border bg-ivory px-3 text-xs font-medium text-forest transition-colors hover:border-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          {milestone.assessmentLink.label}
        </Link>

        {showDedicatedPageLink && (
          <Link
            to={`/roadmap/${milestone.id}`}
            className="ml-auto text-xs font-medium text-muted underline decoration-border underline-offset-4 hover:text-forest hover:decoration-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            Open milestone page
          </Link>
        )}
      </div>
    </section>
  );
}
