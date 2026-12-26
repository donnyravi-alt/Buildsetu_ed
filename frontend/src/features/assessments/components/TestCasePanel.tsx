import { ChevronDown, ChevronUp, Lock } from "lucide-react";
import { useState } from "react";
import type { SampleTestCase } from "../../../types/assessment";

export interface TestCasePanelProps {
  sampleTestCases: readonly SampleTestCase[];
  hiddenTestCount: number;
}

/**
 * Displays public sample test cases with tabs and expand/collapse controls.
 * Hidden test cases remain strictly separated by count metadata only.
 */
export function TestCasePanel({
  sampleTestCases,
  hiddenTestCount,
}: TestCasePanelProps) {
  const [expanded, setExpanded] = useState(true);
  const [selectedId, setSelectedId] = useState<string>(
    sampleTestCases[0]?.id ?? ""
  );

  const activeCase =
    sampleTestCases.find((tc) => tc.id === selectedId) ?? sampleTestCases[0];

  return (
    <section
      aria-label="Test cases"
      className="rounded-lg border border-line bg-panel"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
          Sample test cases ({sampleTestCases.length})
        </h3>
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex h-8 items-center gap-1 rounded border border-line bg-canvas px-2.5 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          {expanded ? (
            <>
              <span>Collapse</span>
              <ChevronUp size={13} aria-hidden="true" />
            </>
          ) : (
            <>
              <span>Expand</span>
              <ChevronDown size={13} aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      {expanded && (
        <div className="space-y-4 p-4">
          {sampleTestCases.length === 0 ? (
            <p className="text-xs text-ink-muted">
              No public sample test cases are defined for this task.
            </p>
          ) : (
            <>
              <div
                role="tablist"
                aria-label="Sample test case selector"
                className="flex flex-wrap gap-1.5"
              >
                {sampleTestCases.map((tc) => {
                  const selected = tc.id === activeCase?.id;
                  return (
                    <button
                      key={tc.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSelectedId(tc.id)}
                      className={`inline-flex h-8 items-center rounded border px-2.5 font-mono text-[11px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                        selected
                          ? "border-action-bg bg-action-bg text-action-fg"
                          : "border-line bg-canvas text-ink-body hover:border-line-strong hover:text-ink-primary"
                      }`}
                    >
                      {tc.label}
                    </button>
                  );
                })}
              </div>

              {activeCase && (
                <div role="tabpanel" className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                        Input
                      </p>
                      <pre className="mt-1 overflow-x-auto rounded border border-line bg-canvas p-2.5 font-mono text-xs text-ink-body">
                        {activeCase.input}
                      </pre>
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                        Expected output
                      </p>
                      <pre className="mt-1 overflow-x-auto rounded border border-line bg-canvas p-2.5 font-mono text-xs text-ink-body">
                        {activeCase.expectedOutput}
                      </pre>
                    </div>
                  </div>
                  {activeCase.explanation && (
                    <p className="text-xs leading-relaxed text-ink-secondary">
                      <span className="font-medium text-ink-primary">Note: </span>
                      {activeCase.explanation}
                    </p>
                  )}
                  <p className="font-mono text-[11px] text-ink-muted">
                    Not executed — sandbox runner backend not connected yet.
                  </p>
                </div>
              )}
            </>
          )}

          {/* Strict sample vs hidden separation */}
          <div className="flex items-start gap-2.5 rounded-md border border-line bg-subtle p-3">
            <Lock
              size={14}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-ink-primary"
            />
            <div className="space-y-0.5 text-xs">
              <p className="font-medium text-ink-primary">
                Hidden test cases ({hiddenTestCount})
              </p>
              <p className="leading-relaxed text-ink-secondary">
                Hidden evaluation cases run strictly inside the isolated
                server-side sandbox and are never exposed in client-side data or
                browser responses.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
