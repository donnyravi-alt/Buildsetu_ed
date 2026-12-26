import { Check, Copy } from "lucide-react";
import { useState } from "react";

export interface CodeBlockProps {
  language: "python" | "sql";
  code: string;
  filename?: string;
  caption?: string;
}

type TokenKind = "plain" | "keyword" | "string" | "comment" | "number";

interface CodeToken {
  kind: TokenKind;
  value: string;
}

const PYTHON_KEYWORDS = new Set([
  "def",
  "return",
  "if",
  "elif",
  "else",
  "for",
  "in",
  "while",
  "not",
  "and",
  "or",
  "None",
  "True",
  "False",
  "import",
  "from",
  "as",
  "class",
  "try",
  "except",
]);

const SQL_KEYWORDS = new Set([
  "SELECT",
  "FROM",
  "WHERE",
  "JOIN",
  "LEFT",
  "RIGHT",
  "INNER",
  "OUTER",
  "ON",
  "AS",
  "AND",
  "OR",
  "NOT",
  "NULL",
  "IS",
  "GROUP",
  "BY",
  "HAVING",
  "ORDER",
  "DESC",
  "ASC",
  "LIMIT",
  "COUNT",
  "AVG",
  "SUM",
  "MIN",
  "MAX",
]);

const TOKEN_CLASSES: Record<TokenKind, string> = {
  plain: "text-nav-text",
  keyword: "text-[var(--asc-code-keyword)]",
  string: "text-[var(--asc-code-string)]",
  comment: "text-[var(--asc-code-comment)] italic",
  number: "text-[var(--asc-code-number)]",
};

/**
 * Pure XSS-safe line tokenizer (renders React span nodes, never dangerouslySetInnerHTML).
 */
function tokenizeLine(line: string, language: "python" | "sql"): CodeToken[] {
  const commentPrefix = language === "python" ? "#" : "--";
  const keywords = language === "python" ? PYTHON_KEYWORDS : SQL_KEYWORDS;
  const commentIdx = line.indexOf(commentPrefix);

  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : "";

  const tokens: CodeToken[] = [];
  const pattern = /('[^']*'|"[^"]*"|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
  let cursor = 0;

  for (const match of codePart.matchAll(pattern)) {
    const start = match.index ?? 0;
    if (start > cursor) {
      tokens.push({ kind: "plain", value: codePart.slice(cursor, start) });
    }
    const word = match[0];
    if (word.startsWith("'") || word.startsWith('"')) {
      tokens.push({ kind: "string", value: word });
    } else if (/^\d/.test(word)) {
      tokens.push({ kind: "number", value: word });
    } else if (
      language === "python"
        ? keywords.has(word)
        : keywords.has(word.toUpperCase())
    ) {
      tokens.push({ kind: "keyword", value: word });
    } else {
      tokens.push({ kind: "plain", value: word });
    }
    cursor = start + word.length;
  }

  if (cursor < codePart.length) {
    tokens.push({ kind: "plain", value: codePart.slice(cursor) });
  }
  if (commentPart) {
    tokens.push({ kind: "comment", value: commentPart });
  }
  return tokens;
}

/**
 * Calm ASCENDARY-toned code block with lightweight token highlighting and safe clipboard copy.
 * Horizontal scrolling stays confined to <pre> so mobile viewports never overflow.
 */
export function CodeBlock({
  language,
  code,
  filename,
  caption,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const lines = code.split("\n");

  return (
    <figure className="my-6 overflow-hidden rounded-lg border border-line-strong bg-editor shadow-ws-sm">
      <div className="flex items-center justify-between gap-3 border-b border-nav-border/12 bg-sidebar-active/55 px-4 py-2">
        <span className="truncate font-mono text-[11px] text-[var(--asc-code-number)]">
          {filename ? `${filename} · ${language.toUpperCase()}` : language.toUpperCase()}
        </span>
        <button
          type="button"
          onClick={() => void handleCopy()}
          aria-label={copied ? "Code copied" : "Copy code"}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded border border-nav-border/20 px-2.5 font-mono text-[11px] uppercase tracking-[0.06em] text-nav-text/85 transition-colors hover:border-focus-ring hover:text-nav-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          {copied ? (
            <>
              <Check size={12} aria-hidden="true" className="text-[var(--asc-code-string)]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy size={12} aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-[1.68] text-nav-text">
        <code>
          {lines.map((line, lineIdx) => (
            <div key={lineIdx} className="min-w-max">
              {line.length === 0
                ? " "
                : tokenizeLine(line, language).map((token, tokenIdx) => (
                    <span key={tokenIdx} className={TOKEN_CLASSES[token.kind]}>
                      {token.value}
                    </span>
                  ))}
            </div>
          ))}
        </code>
      </pre>

      {caption && (
        <figcaption className="border-t border-nav-border/12 bg-sidebar-active/40 px-4 py-2 text-xs text-nav-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
