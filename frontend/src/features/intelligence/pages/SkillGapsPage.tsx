import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ILLUSTRATIVE_DEMO_GAPS } from "../../../services/intelligenceFixtures";
import { getInitialGapsState } from "../../../services/intelligenceService";
import type { SkillGapAnalysisSnapshot } from "../../../types/intelligence";
import { IntelligenceBreadcrumb } from "../components/IntelligenceBreadcrumb";
import { IntelligenceHeader } from "../components/IntelligenceHeader";
import { SkillGapAnalysis } from "../components/SkillGapAnalysis";

export interface SkillGapsPageProps {
  /** Optional injection strictly for testing all 6 gap analysis states. */
  analysisOverride?: SkillGapAnalysisSnapshot;
}

/**
 * Skill Gap Analysis page mounted at /intelligence/gaps.
 * Defaults strictly to honest `no_profile` until diagnostic rubric APIs exist.
 */
export function SkillGapsPage({ analysisOverride }: SkillGapsPageProps) {
  const [demoMode, setDemoMode] = useState(false);

  const analysis =
    analysisOverride ??
    (demoMode ? ILLUSTRATIVE_DEMO_GAPS : getInitialGapsState());

  return (
    <div className="space-y-6">
      <IntelligenceBreadcrumb
        items={[
          { label: "Skill Intelligence", to: "/intelligence" },
          { label: "Skill Gap Analysis" },
        ]}
      />

      <IntelligenceHeader
        title="Skill Gap Analysis"
        description="Compare current verified topic performance against target rubric thresholds once diagnostic assessments complete."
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

      <SkillGapAnalysis
        analysis={analysis}
        isDemoActive={demoMode}
        onToggleDemo={
          analysisOverride ? undefined : () => setDemoMode((prev) => !prev)
        }
      />
    </div>
  );
}
