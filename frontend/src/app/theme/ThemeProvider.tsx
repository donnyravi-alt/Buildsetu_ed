import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  THEME_STORAGE_KEY,
  applyResolvedThemeToDocument,
  getSystemPrefersDark,
  isValidThemePreference,
  readStoredThemePreference,
  resolveTheme,
  writeStoredThemePreference,
  type ThemePreference,
} from "./themeConfig";
import { ThemeContext, type ThemeContextValue } from "./useTheme";

export interface ThemeProviderProps {
  children: ReactNode;
  /** Optional explicit initial preference strictly for unit tests or isolated previews. */
  initialPreference?: ThemePreference;
}

/**
 * Single source of truth for ASCENDARY Light / Dark / System theme state.
 * - Persists only the non-sensitive UI preference under "ascendary-theme".
 * - Syncs with OS prefers-color-scheme in System mode and cleans up listeners cleanly.
 * - Applies data-theme + colorScheme directly on <html>, matching the pre-paint script in index.html.
 */
export function ThemeProvider({ children, initialPreference }: ThemeProviderProps) {
  const [preference, setPreferenceState] = useState<ThemePreference>(() =>
    initialPreference ?? readStoredThemePreference()
  );
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() =>
    getSystemPrefersDark()
  );

  const resolvedTheme = resolveTheme(preference, systemPrefersDark);

  useEffect(() => {
    applyResolvedThemeToDocument(resolvedTheme);
  }, [resolvedTheme]);

  // Follow live OS color-scheme changes while in "system" mode (safe across older Safari & jsdom)
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return undefined;
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (event: MediaQueryListEvent) => {
      setSystemPrefersDark(event.matches);
    };

    // Synchronize if OS changed between initial render and effect commit
    setSystemPrefersDark(mediaQuery.matches);

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  // Keep preference synchronized across open tabs of the same origin
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY) return;
      if (isValidThemePreference(event.newValue)) {
        setPreferenceState(event.newValue);
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const setPreference = useCallback((next: ThemePreference) => {
    setPreferenceState((prev) => (prev === next ? prev : next));
    writeStoredThemePreference(next);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({ preference, resolvedTheme, setPreference }),
    [preference, resolvedTheme, setPreference]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
