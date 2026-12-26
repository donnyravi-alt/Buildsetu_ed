import { Check, Copy, RotateCcw, Trash2 } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import type { AssessmentLanguageId } from "../../../types/assessment";
import { LanguageSelector } from "./LanguageSelector";

export interface CodeEditorProps {
  value: string;
  onChange: (nextValue: string) => void;
  language: AssessmentLanguageId;
  supportedLanguages: readonly AssessmentLanguageId[];
  onLanguageChange: (language: AssessmentLanguageId) => void;
  starterCode: string;
  disabled?: boolean;
  unavailableMessage?: string;
}

/**
 * Primary accessible code editor surface built strictly on native browser capabilities.
 * Uses semantic dark editor tokens in both Light and Dark modes for consistent contrast,
 * generous editing height, Tab/Shift+Tab indentation, copy, reset, clear, and internal scrolling.
 */
export function CodeEditor({
  value,
  onChange,
  language,
  supportedLanguages,
  onLanguageChange,
  starterCode,
  disabled = false,
  unavailableMessage,
}: CodeEditorProps) {
  const [copied, setCopied] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const gutterRef = useRef<HTMLDivElement | null>(null);

  const lines = value.split("\n");
  const lineCount = Math.max(1, lines.length);

  const announce = (msg: string) => {
    setStatusNote(msg);
    window.setTimeout(() => {
      setStatusNote((prev) => (prev === msg ? null : prev));
    }, 2000);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(value);
      setCopied(true);
      announce("Code copied to clipboard.");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      announce("Clipboard copy unavailable in this browser.");
    }
  };

  const handleReset = () => {
    onChange(starterCode);
    announce("Editor reset to starter code.");
  };

  const handleClear = () => {
    onChange("");
    announce("Editor cleared.");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== "Tab") return;
    event.preventDefault();
    const el = event.currentTarget;
    const start = el.selectionStart;
    const end = el.selectionEnd;

    if (event.shiftKey) {
      const lineStart = value.lastIndexOf("\n", start - 1) + 1;
      const linePrefix = value.slice(lineStart, start);
      const spacesToRemove = linePrefix.match(/^ {1,4}/)?.[0].length ?? 0;
      if (spacesToRemove === 0) return;
      const next =
        value.slice(0, lineStart) + value.slice(lineStart + spacesToRemove);
      onChange(next);
      requestAnimationFrame(() => {
        el.selectionStart = Math.max(lineStart, start - spacesToRemove);
        el.selectionEnd = Math.max(lineStart, end - spacesToRemove);
      });
      return;
    }

    const indent = "    ";
    const next = value.slice(0, start) + indent + value.slice(end);
    onChange(next);
    requestAnimationFrame(() => {
      el.selectionStart = start + indent.length;
      el.selectionEnd = start + indent.length;
    });
  };

  const syncScroll = () => {
    if (textareaRef.current && gutterRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  if (unavailableMessage) {
    return (
      <section
        aria-label="Code editor unavailable"
        className="rounded-lg border border-line bg-panel p-5"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
          Code editor
        </p>
        <p className="mt-2 text-sm text-ink-body">{unavailableMessage}</p>
      </section>
    );
  }

  return (
    <section
      id="workspace-editor-panel"
      aria-label="Code editor"
      className="flex flex-col overflow-hidden rounded-lg border border-line-strong bg-editor shadow-ws-sm transition-colors focus-within:border-focus-ring"
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-nav-border/12 bg-sidebar-active/55 px-3 py-2">
        <LanguageSelector
          languages={supportedLanguages}
          selectedLanguage={language}
          onChange={onLanguageChange}
          disabled={disabled}
        />

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => void handleCopy()}
            aria-label={copied ? "Code copied" : "Copy code"}
            className="inline-flex h-8 items-center gap-1.5 rounded border border-nav-border/20 px-2.5 font-mono text-[11px] uppercase tracking-[0.05em] text-nav-text/90 transition-colors hover:border-focus-ring hover:text-nav-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            {copied ? (
              <>
                <Check
                  size={12}
                  aria-hidden="true"
                  className="text-[var(--asc-code-string)]"
                />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={12} aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            disabled={disabled || value === starterCode}
            aria-label="Reset code to starter template"
            className="inline-flex h-8 items-center gap-1.5 rounded border border-nav-border/20 px-2.5 font-mono text-[11px] uppercase tracking-[0.05em] text-nav-text/90 transition-colors hover:border-focus-ring hover:text-nav-text disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <RotateCcw size={12} aria-hidden="true" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleClear}
            disabled={disabled || value.length === 0}
            aria-label="Clear code editor"
            className="inline-flex h-8 items-center gap-1.5 rounded border border-nav-border/20 px-2.5 font-mono text-[11px] uppercase tracking-[0.05em] text-nav-text/90 transition-colors hover:border-focus-ring hover:text-nav-text disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <Trash2 size={12} aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Gutter + generous native horizontal-scrollable editing surface */}
      <div className="relative flex min-h-[380px] w-full max-w-full overflow-hidden lg:min-h-[460px]">
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="w-11 shrink-0 select-none overflow-hidden border-r border-nav-border/10 bg-sidebar-active/35 py-4 pr-2.5 text-right font-mono text-[12.5px] leading-[1.68] text-nav-muted/85"
        >
          {Array.from({ length: lineCount }, (_, idx) => (
            <div key={idx}>{idx + 1}</div>
          ))}
        </div>

        <label htmlFor="ascendary-code-editor" className="sr-only">
          Solution code editor
        </label>
        <textarea
          id="ascendary-code-editor"
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onScroll={syncScroll}
          disabled={disabled}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          wrap="off"
          placeholder={
            language === "sql"
              ? "-- Editor is empty. Enter your read-only SELECT query here."
              : "# Editor is empty. Write your Python solution here."
          }
          className="min-h-[380px] min-w-0 flex-1 resize-y overflow-auto whitespace-pre bg-transparent px-4 py-4 font-mono text-[13.5px] leading-[1.68] text-nav-text placeholder:text-nav-muted/65 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 lg:min-h-[460px]"
        />
      </div>

      {/* Status bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-nav-border/12 bg-sidebar-active/45 px-3.5 py-2 font-mono text-[11px] text-[var(--asc-code-number)]">
        <span className="tabular-nums">
          {lineCount} {lineCount === 1 ? "line" : "lines"} · {value.length} chars · Tab = 4 spaces
        </span>
        <span aria-live="polite" className="text-nav-muted">
          {statusNote ??
            (value.trim().length === 0
              ? "Empty buffer · memory only"
              : "Preview buffer only · not saved or executed")}
        </span>
      </div>
    </section>
  );
}
