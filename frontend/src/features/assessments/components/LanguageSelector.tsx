import { getAssessmentLanguageLabel } from "../../../services/assessmentService";
import type { AssessmentLanguageId } from "../../../types/assessment";

export interface LanguageSelectorProps {
  languages: readonly AssessmentLanguageId[];
  selectedLanguage: AssessmentLanguageId;
  onChange: (language: AssessmentLanguageId) => void;
  disabled?: boolean;
}

/**
 * Accessible language selector limited strictly to languages supported by the problem.
 * Uses semantic editor-chrome tokens so it blends crisply in both Light & Dark themes.
 */
export function LanguageSelector({
  languages,
  selectedLanguage,
  onChange,
  disabled = false,
}: LanguageSelectorProps) {
  if (languages.length === 0) {
    return (
      <span className="font-mono text-[11px] text-nav-muted">
        No language required
      </span>
    );
  }

  return (
    <label className="inline-flex items-center gap-2">
      <span className="sr-only">Select programming language</span>
      <select
        aria-label="Select programming language"
        value={selectedLanguage}
        disabled={disabled || languages.length === 1}
        onChange={(e) => onChange(e.target.value as AssessmentLanguageId)}
        className="h-8 rounded border border-nav-border/20 bg-sidebar-active px-2.5 font-mono text-[11px] text-nav-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:cursor-default disabled:opacity-90"
      >
        {languages.map((lang) => (
          <option key={lang} value={lang}>
            {getAssessmentLanguageLabel(lang)}
          </option>
        ))}
      </select>
    </label>
  );
}
