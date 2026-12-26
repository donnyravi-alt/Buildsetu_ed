import type { LessonContentBlock } from "../../../types/learning";
import { CodeBlock } from "./CodeBlock";

export interface LessonContentProps {
  blocks: readonly LessonContentBlock[];
}

/**
 * Editorial block renderer keeping prose, headings, code blocks, tables, lists,
 * callouts, and structured step diagrams cleanly separated from page layout.
 */
export function LessonContent({ blocks }: LessonContentProps) {
  return (
    <div className="space-y-4 text-[15px] leading-[1.75] text-ink-body">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case "paragraph":
            return <p key={idx}>{block.text}</p>;

          case "heading":
            return block.level === 2 ? (
              <h2
                key={idx}
                id={block.id}
                className="pt-5 font-display text-xl font-semibold tracking-[-0.018em] text-ink-primary"
              >
                {block.text}
              </h2>
            ) : (
              <h3
                key={idx}
                id={block.id}
                className="pt-3 font-display text-base font-semibold text-ink-primary"
              >
                {block.text}
              </h3>
            );

          case "list": {
            const ListTag = block.ordered ? "ol" : "ul";
            return (
              <ListTag
                key={idx}
                className={`space-y-2 pl-5 ${
                  block.ordered ? "list-decimal" : "list-disc"
                } marker:text-ink-accent`}
              >
                {block.items.map((item) => (
                  <li key={item} className="pl-1">
                    {item}
                  </li>
                ))}
              </ListTag>
            );
          }

          case "code":
            return (
              <CodeBlock
                key={idx}
                language={block.language}
                code={block.code}
                filename={block.filename}
                caption={block.caption}
              />
            );

          case "callout":
            return (
              <aside
                key={idx}
                className="my-5 rounded-r-md border-l-2 border-brass bg-subtle px-4 py-3.5 text-sm leading-relaxed text-ink-body"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-primary">
                  {block.label}
                </p>
                <p className="mt-1">{block.body}</p>
              </aside>
            );

          case "table":
            return (
              <figure key={idx} className="my-6">
                <div className="overflow-x-auto rounded-lg border border-line bg-panel">
                  <table className="w-full min-w-[440px] border-collapse text-left text-sm">
                    <thead className="border-b border-line bg-subtle">
                      <tr>
                        {block.headers.map((header) => (
                          <th
                            key={header}
                            scope="col"
                            className="px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink-primary"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {block.rows.map((row, rowIdx) => (
                        <tr key={rowIdx}>
                          {row.map((cell, cellIdx) => (
                            <td
                              key={cellIdx}
                              className={`px-4 py-2.5 leading-relaxed ${
                                cellIdx === 0
                                  ? "font-medium text-ink-primary"
                                  : "text-ink-body"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {block.caption && (
                  <figcaption className="mt-2 text-xs text-ink-muted">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          case "diagram":
            return (
              <figure key={idx} className="my-6">
                <ol
                  className={`grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 ${
                    block.steps.length === 4 ? "xl:grid-cols-4" : "xl:grid-cols-3"
                  }`}
                >
                  {block.steps.map((step) => (
                    <li key={step.title} className="bg-panel p-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-accent">
                        {step.title}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-body">
                        {step.detail}
                      </p>
                    </li>
                  ))}
                </ol>
                <figcaption className="mt-2 text-xs text-ink-muted">
                  {block.caption}
                </figcaption>
              </figure>
            );
        }
      })}
    </div>
  );
}
