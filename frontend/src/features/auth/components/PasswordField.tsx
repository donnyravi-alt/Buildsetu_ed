import { forwardRef, useId, useState } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";

interface PasswordFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  error?: string;
  hint?: string;
  labelAction?: ReactNode;
}

export const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(
  ({ label, error, hint, labelAction, id, className = "", ...rest }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const errorId = `${inputId}-error`;
    const hintId = `${inputId}-hint`;
    const [visible, setVisible] = useState(false);

    const describedBy =
      [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(" ") ||
      undefined;

    return (
      <div className="asc-field">
        <div className="asc-field__label-row">
          <label className="asc-field__label" htmlFor={inputId}>
            {label}
          </label>
          {labelAction}
        </div>
        <div className="asc-field__input-wrap">
          <input
            ref={ref}
            id={inputId}
            type={visible ? "text" : "password"}
            className={`asc-field__input asc-field__input--with-toggle ${className}`.trim()}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={describedBy}
            {...rest}
          />
          <button
            type="button"
            className="asc-field__toggle"
            aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
            aria-pressed={visible}
            onClick={() => setVisible((prev) => !prev)}
          >
            {visible ? (
              <EyeOff size={16} aria-hidden="true" />
            ) : (
              <Eye size={16} aria-hidden="true" />
            )}
          </button>
        </div>
        {hint && (
          <p id={hintId} className="asc-field__hint">
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} className="asc-field__error" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

PasswordField.displayName = "PasswordField";
