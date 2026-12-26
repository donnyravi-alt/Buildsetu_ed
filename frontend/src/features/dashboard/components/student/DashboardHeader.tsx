import { PageHeader } from "../../../../components/ui/workspace";
import { useOptionalAuth } from "../../../auth/context/useAuth";

export interface DashboardHeaderProps {
  title: string;
}

function getGreeting(fullName: string | null): string {
  if (!fullName) return "Student workspace";
  const firstName = fullName.trim().split(/\s+/)[0];
  return firstName ? `Welcome back, ${firstName}` : "Welcome back";
}

function formatCurrentDate(): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date());
  } catch {
    return "";
  }
}

/**
 * Student Dashboard greeting header.
 * Keeps a single concise H1 ("Student Dashboard") without duplicating CTA links
 * that already live prominently in NextStepSection and AssessmentSnapshot below.
 */
export function DashboardHeader({ title }: DashboardHeaderProps) {
  const auth = useOptionalAuth();
  const greeting = getGreeting(auth?.user?.fullName ?? null);
  const dateLabel = formatCurrentDate();

  return (
    <PageHeader
      eyebrow={greeting}
      title={title}
      description="Track your progress across Discover, Develop, Demonstrate, and Rise—and continue directly to your next step."
      actions={
        dateLabel ? (
          <p className="font-mono text-[11px] uppercase tracking-[0.11em] text-ink-muted">
            {dateLabel}
          </p>
        ) : undefined
      }
    />
  );
}
