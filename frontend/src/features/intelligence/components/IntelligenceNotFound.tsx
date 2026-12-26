import { Compass } from "lucide-react";
import { Link } from "react-router-dom";
import { EmptyState } from "../../../components/ui/workspace";

export interface IntelligenceNotFoundProps {
  title: string;
  description: string;
  backLabel?: string;
  backTo?: string;
}

/**
 * Calm recovery state for invalid skill IDs or unknown /intelligence/* paths.
 */
export function IntelligenceNotFound({
  title,
  description,
  backLabel = "Return to Skill Intelligence",
  backTo = "/intelligence",
}: IntelligenceNotFoundProps) {
  return (
    <EmptyState
      icon={Compass}
      title={title}
      description={description}
      action={
        <Link
          to={backTo}
          className="inline-flex h-9 items-center justify-center rounded-md bg-forest px-4 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          {backLabel}
        </Link>
      }
    />
  );
}
