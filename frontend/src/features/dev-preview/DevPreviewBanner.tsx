import { ArrowLeft, Eye } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Unmistakable top notice displayed only when temporary local dev preview is active.
 * Communicates that no authentication session exists and provides a direct link to /.
 */
export function DevPreviewBanner() {
  return (
    <div
      role="region"
      aria-label="Development preview notice"
      className="relative z-40 border-b border-brass/50 bg-forest-deep text-ivory"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:px-6">
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-sand">
            <Eye size={14} aria-hidden="true" className="shrink-0 text-brass" />
            <span>PREVIEW MODE — NOT AUTHENTICATED</span>
          </span>
          <span className="hidden text-xs text-ivory/75 md:inline">
            Visual inspection only · No real session or backend data
          </span>
        </div>

        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-1.5 rounded border border-ivory/25 bg-forest px-2.5 py-1 text-xs font-medium text-ivory transition-colors hover:border-brass hover:bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          <ArrowLeft size={13} aria-hidden="true" />
          <span>Return to landing page</span>
        </Link>
      </div>
    </div>
  );
}
