import { Link } from "react-router-dom";
import { AscendaryLogo } from "../../components/brand/AscendaryLogo";

const NAV_ITEMS = [
  { label: "Readiness Overview", status: "Active shell" },
  { label: "Diagnose (Assessments)", status: "Backend pending" },
  { label: "Develop (Learning)", status: "Backend pending" },
  { label: "Demonstrate (Verify)", status: "Backend pending" },
] as const;

export function DashboardShell() {
  return (
    <div className="min-h-screen bg-ivory text-graphite">
      <header className="border-b border-border bg-ivory">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-6">
          <Link to="/" aria-label="Return to ASCENDARY landing page">
            <AscendaryLogo variant="wordmark" tone="dark" size="sm" />
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
            Workspace Shell · Preview
          </span>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1320px] gap-8 px-6 py-10 md:grid-cols-[240px_1fr]">
        <aside aria-label="Dashboard navigation" className="space-y-2">
          {NAV_ITEMS.map((item, idx) => (
            <div
              key={item.label}
              className={`rounded border px-4 py-3 text-sm ${
                idx === 0
                  ? "border-forest bg-forest text-ivory"
                  : "border-border bg-sand/40 text-graphite"
              }`}
            >
              <div className="font-medium">{item.label}</div>
              <div
                className={`mt-1 font-mono text-[10px] uppercase tracking-wider ${
                  idx === 0 ? "text-sand/80" : "text-muted"
                }`}
              >
                {item.status}
              </div>
            </div>
          ))}
        </aside>

        <main className="space-y-6">
          <section className="rounded border border-border bg-sand/50 p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-brass">
              Discover · Develop · Demonstrate · Rise
            </p>
            <h1 className="mt-2 font-display text-2xl font-semibold text-forest">
              ASCENDARY Student Readiness Workspace
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-muted">
              This light-first workspace shell is ready for Milestone M4/M5 API
              integration (`/api/v1/readiness`, `/api/v1/diagnostics`,
              `/api/v1/submissions`). No live student scores or backend API calls
              are fabricated here.
            </p>
          </section>

          <section
            aria-label="Initial skill domains"
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {["Python", "DSA", "DBMS", "SQL"].map((skill) => (
              <div
                key={skill}
                className="rounded border border-border bg-ivory p-5"
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Initial Domain
                </div>
                <h2 className="mt-2 font-display text-lg font-semibold text-forest">
                  {skill}
                </h2>
                <div className="mt-4 h-1.5 w-full rounded bg-border">
                  <div className="h-1.5 w-0 rounded bg-sage" />
                </div>
                <p className="mt-2 font-mono text-[11px] text-muted">
                  Awaiting diagnostic
                </p>
              </div>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}
