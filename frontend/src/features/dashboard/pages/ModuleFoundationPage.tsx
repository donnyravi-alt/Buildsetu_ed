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
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-white/80 px-3.5 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-sand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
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
          <dl className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
            <div className="bg-white/80 p-5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                Full name
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-forest">
                {user.fullName}
              </dd>
            </div>
            <div className="bg-white/80 p-5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                Email address
              </dt>
              <dd className="mt-1.5 break-all text-sm font-medium text-graphite">
                {user.email}
              </dd>
            </div>
            <div className="bg-white/80 p-5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                Verification status
              </dt>
              <dd className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-forest">
                {user.emailVerified ? (
                  <>
                    <CheckCircle2
                      size={14}
                      aria-hidden="true"
                      className="text-sage"
                    />
                    <span>Verified</span>
                  </>
                ) : (
                  <>
                    <Clock
                      size={14}
                      aria-hidden="true"
                      className="text-brass"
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
        className="grid gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-12"
      >
        <div className="bg-white/80 p-6 lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            {route.plannedMilestone} · Planned Scope
          </p>
          <h2 className="mt-2 font-display text-lg font-semibold text-forest">
            Intended capabilities
          </h2>
          <ul className="mt-4 divide-y divide-border text-sm leading-relaxed text-graphite/90">
            {route.plannedCapabilities.map((item) => (
              <li key={item} className="flex items-start gap-2.5 py-2.5 first:pt-0 last:pb-0">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-center bg-sand/25 p-6 lg:col-span-7">
          <EmptyState
            variant="embedded"
            icon={Icon}
            title={route.emptyTitle}
            description={route.emptyDescription}
            note={route.emptyNote}
            action={
              <Link
                to="/dashboard"
                className="inline-flex h-9 items-center justify-center rounded-md bg-forest px-4 text-xs font-medium text-ivory transition-colors hover:bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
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
