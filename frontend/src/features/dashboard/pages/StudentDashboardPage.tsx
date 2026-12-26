import { ErrorState, LoadingState } from "../../../components/ui/workspace";
import { getInitialStudentDashboardState } from "../../../services/dashboardService";
import type { StudentDashboardState } from "../../../types/dashboard";
import { AssessmentSnapshot } from "../components/student/AssessmentSnapshot";
import { DashboardHeader } from "../components/student/DashboardHeader";
import { JourneyOverview } from "../components/student/JourneyOverview";
import { NextStepSection } from "../components/student/NextStepSection";
import { ProgressMilestones } from "../components/student/ProgressMilestones";
import { QuickNavigation } from "../components/student/QuickNavigation";
import { RecentActivitySection } from "../components/student/RecentActivitySection";
import { SkillOverviewSection } from "../components/student/SkillOverviewSection";
import type { WorkspaceNavItem } from "../navigation";

export interface StudentDashboardPageProps {
  route: WorkspaceNavItem;
  /** Optional injected state for testing loading/error/populated states without mock API calls. */
  state?: StudentDashboardState;
  onRetry?: () => void;
}

/**
 * Student Dashboard mounted at /dashboard.
 * Defaults strictly to honest empty states from dashboardService (no fabricated data).
 */
export function StudentDashboardPage({
  route,
  state = getInitialStudentDashboardState(),
  onRetry,
}: StudentDashboardPageProps) {
  return (
    <div className="space-y-8">
      <DashboardHeader title={route.pageTitle} />

      {state.status === "loading" ? (
        <LoadingState label="Loading your student workspace…" rows={4} />
      ) : state.status === "error" ? (
        <ErrorState
          title="Unable to load dashboard overview"
          description={
            state.errorMessage ??
            "We could not retrieve your latest workspace summary. Please try again."
          }
          onRetry={onRetry}
        />
      ) : (
        <>
          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line shadow-ws-sm lg:grid-cols-12">
            <NextStepSection nextStep={state.data.nextStep} />
            <AssessmentSnapshot summary={state.data.assessmentSummary} />
          </div>

          <JourneyOverview stages={state.data.journeyStages} />

          <SkillOverviewSection domains={state.data.skillDomains} />

          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line shadow-ws-sm lg:grid-cols-12">
            <RecentActivitySection items={state.data.recentActivity} />
            <ProgressMilestones milestones={state.data.milestones} />
          </div>

          <QuickNavigation />
        </>
      )}
    </div>
  );
}
