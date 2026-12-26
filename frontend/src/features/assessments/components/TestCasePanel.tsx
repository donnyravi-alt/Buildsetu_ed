import { ChevronDown, ChevronUp, Lock } from "lucide-react";
import { useState } from "react";
import type { SampleTestCase } from "../../../types/assessment";

export interface TestCasePanelProps {
  sampleTestCases: readonly SampleTestCase[];
  hiddenTestCount: number;
}

/**
 * Displays public sample test cases with tabs and expand/collapse controls.
 * Hidden test cases are strictly separated and represented by count metadata only —
 * hidden inputs and expected outputs are never sent to or stored in the client.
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
      className="rounded-lg border border-border bg-white/85"
    >
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
        <div>
          <h3 className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Sample test cases ({sampleTestCases.length})
          </h3>
        </div>
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex h-7 items-center gap-1 rounded border border-border bg-ivory px-2 text-[11px] font-medium text-forest transition-colors hover:border-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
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
            <p className="text-xs text-muted">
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
                      className={`inline-flex h-7 items-center rounded border px-2.5 font-mono text-[11px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
                        selected
                          ? "border-forest bg-forest text-ivory"
                          : "border-border bg-ivory text-graphite hover:border-forest hover:text-forest"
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
                      <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                        Input
                      </p>
                      <pre className="mt-1 overflow-x-auto rounded border border-border bg-ivory p-2.5 font-mono text-[12px] text-graphite">
                        {activeCase.input}
                      </pre>
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                        Expected output
                      </p>
                      <pre className="mt-1 overflow-x-auto rounded border border-border bg-ivory p-2.5 font-mono text-[12px] text-graphite">
                        {activeCase.expectedOutput}
                      </pre>
                    </div>
                  </div>
                  {activeCase.explanation && (
                    <p className="text-xs leading-relaxed text-graphite/85">
                      <span className="font-medium text-forest-deep">Note: </span>
                      {activeCase.explanation}
                    </p>
                  )}
                  <p className="font-mono text-[10px] text-muted">
                    Not executed — sandbox runner backend not connected yet.
                  </p>
                </div>
              )}
            </>
          )}

          {/* Strict sample vs hidden separation */}
          <div className="flex items-start gap-2.5 rounded-md border border-border bg-sand/30 p-3">
            <Lock
              size={14}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-forest-deep"
            />
            <div className="space-y-0.5 text-xs">
              <p className="font-medium text-forest-deep">
                Hidden test cases ({hiddenTestCount})
              </p>
              <p className="leading-relaxed text-graphite/85">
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
