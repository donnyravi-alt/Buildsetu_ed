import type { ReactNode } from "react";

/**
 * Pure XSS-safe inline backtick parser rendering React <code> spans (never dangerouslySetInnerHTML).
 */
export function renderInlineCode(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.length >= 2 && part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded border border-border/80 bg-sand/30 px-1 py-0.5 font-mono text-[0.92em] text-forest-deep"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}
