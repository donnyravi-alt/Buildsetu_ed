import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { useRef, type KeyboardEvent } from "react";
import type { ThemePreference } from "../../../app/theme/themeConfig";
import { useOptionalTheme } from "../../../app/theme/useTheme";

export interface ThemeToggleProps {
  /** "compact" fits tightly inside Topbar on all viewports; "labeled" renders visible names. */
  variant?: "compact" | "labeled";
  className?: string;
}

const THEME_OPTIONS: readonly {
  id: ThemePreference;
  label: string;
  ariaLabel: string;
  icon: LucideIcon;
}[] = [
  { id: "light", label: "Light", ariaLabel: "Light theme", icon: Sun },
  { id: "dark", label: "Dark", ariaLabel: "Dark theme", icon: Moon },
  { id: "system", label: "System", ariaLabel: "System theme", icon: Monitor },
];

/**
 * Accessible global three-mode theme selector (Light / Dark / System).
 * Implements WAI-ARIA radiogroup with roving tabIndex and Arrow/Home/End keys.
 */
export function ThemeToggle({
  variant = "compact",
  className = "",
}: ThemeToggleProps) {
  const theme = useOptionalTheme();
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  if (!theme) return null;

  const { preference, setPreference } = theme;
  const activeIndex = Math.max(
    0,
    THEME_OPTIONS.findIndex((opt) => opt.id === preference)
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % THEME_OPTIONS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + THEME_OPTIONS.length) % THEME_OPTIONS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = THEME_OPTIONS.length - 1;
    }
    if (nextIndex === null) return;
    event.preventDefault();
    const target = THEME_OPTIONS[nextIndex];
    setPreference(target.id);
    buttonRefs.current[nextIndex]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className={`inline-flex items-center rounded-md border border-line bg-panel p-0.5 ${className}`}
    >
      {THEME_OPTIONS.map((option, idx) => {
        const selected = idx === activeIndex;
        const Icon = option.icon;
        return (
          <button
            key={option.id}
            ref={(el) => {
              buttonRefs.current[idx] = el;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={option.ariaLabel}
            title={option.ariaLabel}
            tabIndex={selected ? 0 : -1}
            onClick={() => setPreference(option.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`inline-flex h-8 items-center justify-center gap-1.5 rounded-[5px] text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-1px] focus-visible:outline-focus-ring ${
              variant === "labeled" ? "px-2.5" : "w-8"
            } ${
              selected
                ? "bg-action-bg text-action-fg shadow-ws-sm"
                : "text-ink-muted hover:bg-subtle hover:text-ink-primary"
            }`}
          >
            <Icon size={13} strokeWidth={1.85} aria-hidden="true" />
            {variant === "labeled" && <span>{option.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
