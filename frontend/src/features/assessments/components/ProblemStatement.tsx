import { Link } from "react-router-dom";
import type { AssessmentProblem } from "../../../types/assessment";
import { CodeBlock } from "../../learning/components/CodeBlock";
import { renderInlineCode } from "../utils/renderInlineCode";

export interface ProblemStatementProps {
  problem: AssessmentProblem;
}

/**
 * Renders an assessment problem statement using semantic workspace tokens.
 * Reuses CodeBlock from Learning Workspace for read-only code snippets.
 */
export function ProblemStatement({ problem }: ProblemStatementProps) {
  return (
    <article className="space-y-5 rounded-lg border border-line bg-panel p-5 shadow-ws-sm">
      <header className="space-y-1.5 border-b border-line pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.11em] text-ink-muted">
          Problem {problem.order} ·{" "}
          {problem.type === "sql"
            ? "SQL Query"
            : problem.type === "mcq"
              ? "Conceptual"
              : "Coding"}
        </p>
        <h2 className="font-display text-xl font-semibold text-ink-primary">
          {problem.title}
        </h2>
      </header>

      <p className="text-sm leading-relaxed text-ink-body">
        {renderInlineCode(problem.prompt)}
      </p>

      {problem.contentBlocks?.map((block, idx) => {
        if (block.type === "paragraph") {
          return (
            <p key={idx} className="text-sm leading-relaxed text-ink-body">
              {renderInlineCode(block.text)}
            </p>
          );
        }
        if (block.type === "code") {
          return (
            <CodeBlock
              key={idx}
              language={block.language}
              filename={block.filename}
              caption={block.caption}
              code={block.code}
            />
          );
        }
        return (
          <figure key={idx} className="space-y-1.5">
            {block.caption && (
              <figcaption className="font-mono text-[11px] uppercase tracking-[0.09em] text-ink-muted">
                {block.caption}
              </figcaption>
            )}
            <div className="overflow-x-auto rounded-md border border-line">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="bg-subtle text-ink-primary">
                  <tr>
                    {block.headers.map((header) => (
                      <th
                        key={header}
                        scope="col"
                        className="border-b border-line px-3 py-2 font-mono text-[11px] font-medium"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line bg-canvas/70">
                  {block.rows.map((row, rowIdx) => (
                    <tr key={rowIdx}>
                      {row.map((cell, cellIdx) => (
                        <td
                          key={cellIdx}
                          className="px-3 py-2 font-mono text-[11px] text-ink-body"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </figure>
        );
      })}

      <div className="grid gap-4 border-t border-line pt-4 sm:grid-cols-2">
        <section className="space-y-1">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
            Input format
          </h3>
          <p className="text-xs leading-relaxed text-ink-body">
            {renderInlineCode(problem.inputFormat)}
          </p>
        </section>
        <section className="space-y-1">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
            Output format
          </h3>
          <p className="text-xs leading-relaxed text-ink-body">
            {renderInlineCode(problem.outputFormat)}
          </p>
        </section>
      </div>

      <section className="space-y-2 border-t border-line pt-4">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
          Constraints
        </h3>
        <ul className="list-disc space-y-1 pl-5 font-mono text-xs text-ink-body">
          {problem.constraints.map((constraint, idx) => (
            <li key={idx}>{renderInlineCode(constraint)}</li>
          ))}
        </ul>
      </section>

      {problem.examples.length > 0 && (
        <section className="space-y-3 border-t border-line pt-4">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
            Examples
          </h3>
          {problem.examples.map((example) => (
            <div
              key={example.id}
              className="space-y-2 rounded-md border border-line bg-canvas p-3.5"
            >
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink-primary">
                {example.label}
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-ink-muted">Input</p>
                  <pre className="mt-1 overflow-x-auto rounded border border-line bg-panel p-2 font-mono text-xs text-ink-body">
                    {example.input}
                  </pre>
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-ink-muted">Output</p>
                  <pre className="mt-1 overflow-x-auto rounded border border-line bg-panel p-2 font-mono text-xs text-ink-body">
                    {example.output}
                  </pre>
                </div>
              </div>
              {example.explanation && (
                <p className="text-xs leading-relaxed text-ink-secondary">
                  <span className="font-medium text-ink-primary">
                    Explanation:{" "}
                  </span>
                  {example.explanation}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {problem.learningLinks.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 border-t border-line pt-3">
          {problem.learningLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-xs font-medium text-ink-primary underline decoration-line underline-offset-4 transition-colors hover:decoration-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </article>
  );
}
