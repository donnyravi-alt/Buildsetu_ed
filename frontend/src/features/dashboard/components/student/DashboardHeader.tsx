import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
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
 * Uses authenticated fullName strictly when present; shows a neutral greeting in
 * unauthenticated / development preview contexts.
 */
export function DashboardHeader({ title }: DashboardHeaderProps) {
  const auth = useOptionalAuth();
  const greeting = getGreeting(auth?.user?.fullName ?? null);
  const dateLabel = formatCurrentDate();

  return (
    <PageHeader
      eyebrow={greeting}
      title={title}
      description="Track where you are across Discover, Develop, Demonstrate, and Rise—and continue directly to your next step."
      actions={
        <div className="flex flex-wrap items-center gap-3 md:flex-col md:items-end md:gap-1.5">
          {dateLabel && (
            <p className="font-mono text-[11px] uppercase tracking-[0.11em] text-muted">
              {dateLabel}
            </p>
          )}
          <Link
            to="/assessments"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-forest transition-colors hover:text-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            <span>Explore assessments</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>
      }
    />
  );
}
