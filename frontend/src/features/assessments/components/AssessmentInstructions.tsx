import { Link } from "react-router-dom";
import type { AssessmentDefinition } from "../../../types/assessment";
import { renderInlineCode } from "../utils/renderInlineCode";

export interface AssessmentInstructionsProps {
  assessment: AssessmentDefinition;
  compact?: boolean;
}

/**
 * Reusable assessment instructions, objectives, resources, submission rules, and
 * requirements panel used on AssessmentDetailsPage and collapsible Workspace view.
 */
export function AssessmentInstructions({
  assessment,
  compact = false,
}: AssessmentInstructionsProps) {
  return (
    <div className={compact ? "space-y-4 text-xs" : "space-y-6"}>
      <section className="space-y-2">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
          Instructions
        </h3>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-body">
          {assessment.instructions.map((item, idx) => (
            <li key={idx}>{renderInlineCode(item)}</li>
          ))}
        </ul>
      </section>

      {!compact && (
        <div className="grid gap-6 md:grid-cols-2">
          <section className="space-y-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Objectives
            </h3>
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-body">
              {assessment.objectives.map((item, idx) => (
                <li key={idx}>{renderInlineCode(item)}</li>
              ))}
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Evaluated skills
            </h3>
            <ul className="flex flex-wrap gap-2">
              {assessment.evaluatedSkills.map((skill) => (
                <li
                  key={skill}
                  className="rounded border border-line bg-canvas px-2.5 py-1 text-xs text-ink-primary"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      <div className={`grid gap-6 ${compact ? "md:grid-cols-2" : "md:grid-cols-2"}`}>
        <section className="space-y-2">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Submission requirements
          </h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-body">
            {assessment.submissionRequirements.map((item, idx) => (
              <li key={idx}>{renderInlineCode(item)}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-2">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Rules & evaluation boundary
          </h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-body">
            {assessment.rules.map((item, idx) => (
              <li key={idx}>{renderInlineCode(item)}</li>
            ))}
          </ul>
        </section>
      </div>

      {!compact && assessment.resources.length > 0 && (
        <section className="space-y-2 border-t border-line pt-5">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Related learning resources
          </h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {assessment.resources.map((resource) => (
              <li
                key={resource.to}
                className="rounded-md border border-line bg-canvas p-3.5"
              >
                <Link
                  to={resource.to}
                  className="text-sm font-medium text-ink-primary underline decoration-line underline-offset-4 transition-colors hover:decoration-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  {resource.label}
                </Link>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {resource.description}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
