import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  Hourglass,
  ServerOff,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { AssessmentResultSnapshot } from "../../../types/assessment";

export interface AssessmentResultsProps {
  result: AssessmentResultSnapshot;
}

/**
 * Renders all 5 evaluation result states cleanly:
 * available, evaluation_pending, evaluation_failed, no_results, results_unavailable.
 * Scores and skill breakdowns render strictly when supplied by data or an explicit
 * illustrative demo fixture.
 */
export function AssessmentResults({ result }: AssessmentResultsProps) {
  if (result.state === "evaluation_pending") {
    return (
      <section
        aria-label="Evaluation pending"
        className="rounded-lg border border-status-info-border bg-status-info-bg p-6"
      >
        <div className="flex items-start gap-3">
          <Hourglass
            size={20}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-ink-primary"
          />
          <div className="space-y-1.5">
            <h2 className="font-display text-lg font-semibold text-ink-primary">
              Evaluation in progress
            </h2>
            <p className="text-sm leading-relaxed text-ink-body">
              {result.message ??
                "Your submission is queued for deterministic sandbox evaluation. Poll GET /api/v1/jobs/{id} until completion."}
            </p>
            {result.submissionDate && (
              <p className="font-mono text-[11px] text-ink-muted">
                Submitted: {result.submissionDate}
              </p>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (result.state === "evaluation_failed") {
    return (
      <section
        role="alert"
        aria-label="Evaluation failed"
        className="rounded-lg border border-status-warning-border bg-status-warning-bg p-6"
      >
        <div className="flex items-start gap-3">
          <AlertCircle
            size={20}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-ink-primary"
          />
          <div className="space-y-1.5">
            <h2 className="font-display text-lg font-semibold text-ink-primary">
              Evaluation could not complete
            </h2>
            <p className="text-sm leading-relaxed text-ink-body">
              {result.message ??
                "The backend evaluation job reported a failure before deterministic scores were recorded."}
            </p>
            {result.errorDetail && (
              <pre className="mt-2 overflow-x-auto rounded border border-line bg-panel p-3 font-mono text-xs text-ink-body">
                {result.errorDetail}
              </pre>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (result.state === "results_unavailable" || result.state === "no_results") {
    const Icon = result.state === "results_unavailable" ? ServerOff : ClipboardList;
    const heading =
      result.state === "results_unavailable"
        ? "Results unavailable"
        : "No evaluation results yet";
    return (
      <section
        aria-label={heading}
        className="space-y-4 rounded-lg border border-line bg-panel p-6"
      >
        <div className="flex items-start gap-3">
          <Icon
            size={20}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-ink-muted"
          />
          <div className="space-y-1.5">
            <h2 className="font-display text-lg font-semibold text-ink-primary">
              {heading}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-ink-body">
              {result.message ??
                "No deterministic evaluation record exists yet. Scores and skill gaps are never fabricated before an actual submission finishes."}
            </p>
          </div>
        </div>

        {result.learningLinks && result.learningLinks.length > 0 && (
          <div className="border-t border-line pt-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Continue preparing in Learning Workspace
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              {result.learningLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-xs font-medium text-ink-primary underline decoration-line underline-offset-4 transition-colors hover:decoration-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    );
  }

  // state === "available"
  return (
    <div className="space-y-6">
      {result.isIllustrative && (
        <div
          role="note"
          className="rounded-md border border-status-warning-border bg-status-warning-bg px-4 py-3 text-xs leading-relaxed text-ink-primary"
        >
          <strong>Illustrative demonstration data:</strong> These sample figures
          exist solely to validate the completed-results layout and do not
          represent a real student submission or grade.
        </div>
      )}

      {/* Summary metrics grid */}
      <section
        aria-label="Evaluation summary"
        className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
      >
        <div className="bg-panel p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Evaluation status
          </p>
          <p className="mt-1.5 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-ink-primary">
            <CheckCircle2 size={15} aria-hidden="true" className="text-ink-primary" />
            <span>{result.evaluationStatusLabel}</span>
          </p>
        </div>

        <div className="bg-panel p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Overall score
          </p>
          <p className="mt-1.5 font-display text-xl font-semibold text-ink-primary">
            {result.overallScore !== undefined && result.maxScore !== undefined
              ? `${result.overallScore} / ${result.maxScore}`
              : "Not recorded"}
          </p>
        </div>

        <div className="bg-panel p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Test cases passed
          </p>
          <p className="mt-1.5 font-display text-xl font-semibold text-ink-primary">
            {result.passedTests !== undefined && result.totalTests !== undefined
              ? `${result.passedTests} / ${result.totalTests}`
              : "—"}
          </p>
        </div>

        <div className="bg-panel p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Submission date
          </p>
          <p className="mt-1.5 text-xs font-medium text-ink-body">
            {result.submissionDate ?? "Not submitted"}
          </p>
        </div>
      </section>

      {result.skillBreakdown && result.skillBreakdown.length > 0 && (
        <section aria-label="Skill-wise performance" className="space-y-2.5">
          <h2 className="font-display text-base font-semibold text-ink-primary">
            Skill-wise performance
          </h2>
          <div className="overflow-x-auto rounded-lg border border-line bg-panel">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-subtle text-ink-primary">
                <tr>
                  <th
                    scope="col"
                    className="border-b border-line px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em]"
                  >
                    Skill
                  </th>
                  <th
                    scope="col"
                    className="border-b border-line px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em]"
                  >
                    Status
                  </th>
                  <th
                    scope="col"
                    className="border-b border-line px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em]"
                  >
                    Score
                  </th>
                  <th
                    scope="col"
                    className="border-b border-line px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em]"
                  >
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {result.skillBreakdown.map((item) => (
                  <tr key={item.skill}>
                    <td className="px-4 py-3 font-medium text-ink-primary">
                      {item.skill}
                    </td>
                    <td className="px-4 py-3 text-ink-body">
                      {item.statusLabel}
                    </td>
                    <td className="px-4 py-3 font-mono text-ink-body">
                      {item.score !== undefined && item.maxScore !== undefined
                        ? `${item.score} / ${item.maxScore}`
                        : "—"}
                    </td>
                    <td className="px-4 py-3 text-ink-muted">
                      {item.note ?? "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {result.feedback && result.feedback.length > 0 && (
          <section className="space-y-2 rounded-lg border border-line bg-panel p-5">
            <h2 className="font-display text-base font-semibold text-ink-primary">
              Evaluation feedback
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-ink-body">
              {result.feedback.map((line, idx) => (
                <li key={idx}>{line}</li>
              ))}
            </ul>
          </section>
        )}

        {result.improvementAreas && result.improvementAreas.length > 0 && (
          <section className="space-y-2 rounded-lg border border-line bg-panel p-5">
            <h2 className="font-display text-base font-semibold text-ink-primary">
              Areas requiring improvement
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-ink-body">
              {result.improvementAreas.map((area, idx) => (
                <li key={idx}>{area}</li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {result.learningLinks && result.learningLinks.length > 0 && (
        <section className="rounded-lg border border-line bg-subtle p-5">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Recommended Learning Workspace links
          </h2>
          <div className="mt-2.5 flex flex-wrap gap-3">
            {result.learningLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-xs font-medium text-ink-primary underline decoration-line underline-offset-4 transition-colors hover:decoration-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
