import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { EmptyState } from "../../../components/ui/workspace";

export interface LearningNotFoundProps {
  title: string;
  description: string;
  backLabel?: string;
  backTo?: string;
}

/**
 * Calm recovery state for invalid or unpublished domain/module/lesson routes.
 */
export function LearningNotFound({
  title,
  description,
  backLabel = "Return to Learning",
  backTo = "/learning",
}: LearningNotFoundProps) {
  return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl font-bold tracking-tight text-ink-primary">
        {title}
      </h1>
      <EmptyState
        icon={BookOpen}
        title="Unavailable learning path"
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
