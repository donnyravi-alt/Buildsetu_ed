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
 */
export function LanguageSelector({
  languages,
  selectedLanguage,
  onChange,
  disabled = false,
}: LanguageSelectorProps) {
  if (languages.length === 0) {
    return (
      <span className="font-mono text-[11px] text-sand/70">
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
        className="h-7 rounded border border-ivory/20 bg-forest px-2 font-mono text-[11px] text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass disabled:cursor-default disabled:opacity-90"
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
