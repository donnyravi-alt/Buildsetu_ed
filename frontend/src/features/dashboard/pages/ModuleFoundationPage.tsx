import { ArrowLeft, CheckCircle2, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import {
  EmptyState,
  PageHeader,
  SectionHeader,
} from "../../../components/ui/workspace";
import { useOptionalAuth } from "../../auth/context/useAuth";
import type { WorkspaceNavItem } from "../navigation";

export interface ModuleFoundationPageProps {
  route: WorkspaceNavItem;
}

/**
 * Reusable contained foundation page for protected non-dashboard routes.
 * Uses a single hairline-divided split container with an embedded EmptyState
 * to prevent floating boxes and double borders.
 */
export function ModuleFoundationPage({ route }: ModuleFoundationPageProps) {
  const auth = useOptionalAuth();
  const user = auth?.user ?? null;
  const Icon = route.icon;

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={route.eyebrow}
        title={route.pageTitle}
        description={route.description}
        actions={
          <Link
            to="/dashboard"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-line bg-panel px-3.5 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to Dashboard</span>
          </Link>
        }
      />

      {route.path === "/profile" && user && (
        <section aria-label="Verified session identity" className="space-y-3.5">
          <SectionHeader
            title="Current session identity"
            description="Read-only values returned directly from the active authentication session."
          />
          <dl className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
            <div className="bg-panel p-5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Full name
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-ink-primary">
                {user.fullName}
              </dd>
            </div>
            <div className="bg-panel p-5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Email address
              </dt>
              <dd className="mt-1.5 break-all text-sm font-medium text-ink-body">
                {user.email}
              </dd>
            </div>
            <div className="bg-panel p-5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Verification status
              </dt>
              <dd className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-ink-primary">
                {user.emailVerified ? (
                  <>
                    <CheckCircle2
                      size={14}
                      aria-hidden="true"
                      className="text-status-success-fg"
                    />
                    <span>Verified</span>
                  </>
                ) : (
                  <>
                    <Clock
                      size={14}
                      aria-hidden="true"
                      className="text-ink-accent"
                    />
                    <span>Pending verification</span>
                  </>
                )}
              </dd>
            </div>
          </dl>
        </section>
      )}

      <section
        aria-label={`Planned scope for ${route.label}`}
        className="grid gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-12"
      >
        <div className="bg-panel p-6 lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            {route.plannedMilestone} · Planned Scope
          </p>
          <h2 className="mt-2 font-display text-lg font-semibold text-ink-primary">
            Intended capabilities
          </h2>
          <ul className="mt-4 divide-y divide-line text-sm leading-relaxed text-ink-body">
            {route.plannedCapabilities.map((item) => (
              <li key={item} className="flex items-start gap-2.5 py-2.5 first:pt-0 last:pb-0">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-focus-ring"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-center bg-subtle p-6 lg:col-span-7">
          <EmptyState
            variant="embedded"
            icon={Icon}
            title={route.emptyTitle}
            description={route.emptyDescription}
            note={route.emptyNote}
            action={
              <Link
                to="/dashboard"
                className="inline-flex h-9 items-center justify-center rounded-md bg-action-bg px-4 text-xs font-medium text-action-fg transition-colors hover:bg-action-bg-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                Return to Dashboard
              </Link>
            }
          />
        </div>
      </section>
    </div>
  );
}
