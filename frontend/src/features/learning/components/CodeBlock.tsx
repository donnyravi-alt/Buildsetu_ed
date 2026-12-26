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
  plain: "text-ivory",
  keyword: "text-[#E9C48A]",
  string: "text-[#A9C9B3]",
  comment: "text-sage italic",
  number: "text-sand",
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
    <figure className="my-6 overflow-hidden rounded-lg border border-forest-deep bg-forest-deep">
      <div className="flex items-center justify-between gap-3 border-b border-ivory/10 px-4 py-2">
        <span className="truncate font-mono text-[11px] text-sand/90">
          {filename ? `${filename} · ${language.toUpperCase()}` : language.toUpperCase()}
        </span>
        <button
          type="button"
          onClick={() => void handleCopy()}
          aria-label={copied ? "Code copied" : "Copy code"}
          className="inline-flex shrink-0 items-center gap-1.5 rounded border border-ivory/15 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ivory/80 transition-colors hover:border-brass hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          {copied ? (
            <>
              <Check size={12} aria-hidden="true" className="text-sage" />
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

      <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-[1.65] text-ivory">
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
        <figcaption className="border-t border-ivory/10 bg-forest/35 px-4 py-2 text-xs text-ivory/75">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
