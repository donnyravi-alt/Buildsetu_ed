import { Code2 } from "lucide-react";
import { Link } from "react-router-dom";
import { EmptyState } from "../../../components/ui/workspace";

export interface AssessmentNotFoundProps {
  title: string;
  description: string;
  backLabel?: string;
  backTo?: string;
}

/**
 * Calm recovery state for invalid or unpublished assessment routes.
 */
export function AssessmentNotFound({
  title,
  description,
  backLabel = "Return to Assessments",
  backTo = "/assessments",
}: AssessmentNotFoundProps) {
  return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl font-bold tracking-tight text-ink-primary">
        {title}
      </h1>
      <EmptyState
        icon={Code2}
        title="Unavailable assessment"
        description={description}
        action={
          <Link
            to={backTo}
            className="inline-flex h-9 items-center justify-center rounded-md bg-action-bg px-4 text-xs font-medium text-action-fg transition-colors hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            {backLabel}
          </Link>
        }
      />
    </div>
  );
}
