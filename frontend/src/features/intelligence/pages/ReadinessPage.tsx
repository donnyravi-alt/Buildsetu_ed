import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ILLUSTRATIVE_DEMO_READINESS } from "../../../services/intelligenceFixtures";
import { getInitialReadinessState } from "../../../services/intelligenceService";
import type { ReadinessSnapshot } from "../../../types/intelligence";
import { IntelligenceBreadcrumb } from "../components/IntelligenceBreadcrumb";
import { IntelligenceHeader } from "../components/IntelligenceHeader";
import { ReadinessBreakdown } from "../components/ReadinessBreakdown";

export interface ReadinessPageProps {
  /** Optional injection strictly for testing all 4 readiness states. */
  readinessOverride?: ReadinessSnapshot;
}

/**
 * Readiness Overview page mounted at /intelligence/readiness.
 * Reflects GET /api/v1/readiness boundaries strictly without fabricating outcomes.
 */
export function ReadinessPage({ readinessOverride }: ReadinessPageProps) {
  const [demoMode, setDemoMode] = useState(false);

  const readiness =
    readinessOverride ??
    (demoMode ? ILLUSTRATIVE_DEMO_READINESS : getInitialReadinessState());

  return (
    <div className="space-y-6">
      <IntelligenceBreadcrumb
        items={[
          { label: "Skill Intelligence", to: "/intelligence" },
          { label: "Readiness Overview" },
        ]}
      />

      <IntelligenceHeader
        title="Readiness Overview"
        description="Track evidence-backed readiness across Python, DSA, DBMS, and SQL based strictly on completed assessments and competency coverage."
        actions={
          <Link
            to="/intelligence"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-panel px-3 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Back to Overview</span>
          </Link>
        }
      />

      <ReadinessBreakdown
        readiness={readiness}
        isDemoActive={demoMode}
        onToggleDemo={
          readinessOverride ? undefined : () => setDemoMode((prev) => !prev)
        }
      />
    </div>
  );
}
