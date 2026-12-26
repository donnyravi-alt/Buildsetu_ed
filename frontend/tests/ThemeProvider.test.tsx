import { StrictMode } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "../src/app/theme/ThemeProvider";
import { THEME_STORAGE_KEY } from "../src/app/theme/themeConfig";
import { ThemeToggle } from "../src/components/ui/workspace";

interface MockMediaQuery {
  setDark: (dark: boolean) => void;
  removeListenerSpy: ReturnType<typeof vi.fn>;
}

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
  };
}

function installMatchMedia(initialDark: boolean): MockMediaQuery {
  let matches = initialDark;
  const listeners = new Set<(event: MediaQueryListEvent) => void>();
  const removeListenerSpy = vi.fn((cb: (event: MediaQueryListEvent) => void) => {
    listeners.delete(cb);
  });

  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: vi.fn((query: string) => ({
      matches,
      media: query,
      onchange: null,
      addEventListener: (_type: string, cb: (event: MediaQueryListEvent) => void) => {
        listeners.add(cb);
      },
      removeEventListener: (_type: string, cb: (event: MediaQueryListEvent) => void) => {
        removeListenerSpy(cb);
      },
      addListener: (cb: (event: MediaQueryListEvent) => void) => {
        listeners.add(cb);
      },
      removeListener: (cb: (event: MediaQueryListEvent) => void) => {
        removeListenerSpy(cb);
      },
      dispatchEvent: () => false,
    })),
  });

  return {
    removeListenerSpy,
    setDark(dark: boolean) {
      matches = dark;
      const evt = { matches: dark, media: "(prefers-color-scheme: dark)" } as MediaQueryListEvent;
      for (const listener of Array.from(listeners)) {
        listener(evt);
      }
    },
  };
}

describe("Global ThemeProvider & ThemeToggle", () => {
  const originalLocalStorage = Object.getOwnPropertyDescriptor(window, "localStorage");
  let memoryStorage: Storage;

  beforeEach(() => {
    memoryStorage = createMemoryStorage();
    Object.defineProperty(window, "localStorage", {
      value: memoryStorage,
      configurable: true,
      writable: true,
    });
    delete document.documentElement.dataset.theme;
    document.documentElement.style.colorScheme = "";
  });

  afterEach(() => {
    if (originalLocalStorage) {
      Object.defineProperty(window, "localStorage", originalLocalStorage);
    }
    vi.restoreAllMocks();
  });

  it("defaults to light mode under StrictMode when nothing is stored", () => {
    installMatchMedia(true);
    render(
      <StrictMode>
        <ThemeProvider>
          <ThemeToggle variant="labeled" />
        </ThemeProvider>
      </StrictMode>
    );

    expect(document.documentElement.dataset.theme).toBe("light");
    expect(document.documentElement.style.colorScheme).toBe("light");
    expect(screen.getByRole("radio", { name: "Light theme" })).toHaveAttribute(
      "aria-checked",
      "true"
    );
  });

  it("persists Light / Dark / System selections across remounts", () => {
    installMatchMedia(false);
    const { unmount } = render(
      <StrictMode>
        <ThemeProvider>
          <ThemeToggle variant="compact" />
        </ThemeProvider>
      </StrictMode>
    );

    fireEvent.click(screen.getByRole("radio", { name: "Dark theme" }));
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(memoryStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    unmount();

    // Remount picks up persisted "dark" preference even when OS prefers light
    delete document.documentElement.dataset.theme;
    render(
      <StrictMode>
        <ThemeProvider>
          <ThemeToggle variant="compact" />
        </ThemeProvider>
      </StrictMode>
    );

    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(screen.getByRole("radio", { name: "Dark theme" })).toHaveAttribute(
      "aria-checked",
      "true"
    );
  });

  it("follows OS preference in System mode, updates live, and cleans up listener", () => {
    const mq = installMatchMedia(false);
    const { unmount } = render(
      <StrictMode>
        <ThemeProvider>
          <ThemeToggle variant="compact" />
        </ThemeProvider>
      </StrictMode>
    );

    fireEvent.click(screen.getByRole("radio", { name: "System theme" }));
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(memoryStorage.getItem(THEME_STORAGE_KEY)).toBe("system");

    act(() => {
      mq.setDark(true);
    });
    expect(document.documentElement.dataset.theme).toBe("dark");

    // Explicit Light overrides OS dark preference
    fireEvent.click(screen.getByRole("radio", { name: "Light theme" }));
    expect(document.documentElement.dataset.theme).toBe("light");

    unmount();
    expect(mq.removeListenerSpy).toHaveBeenCalled();
  });

  it("supports keyboard roving navigation (ArrowRight, ArrowLeft, Home, End)", () => {
    installMatchMedia(false);
    render(
      <ThemeProvider>
        <ThemeToggle variant="compact" />
      </ThemeProvider>
    );

    const light = screen.getByRole("radio", { name: "Light theme" });
    const dark = screen.getByRole("radio", { name: "Dark theme" });
    const system = screen.getByRole("radio", { name: "System theme" });

    light.focus();
    fireEvent.keyDown(light, { key: "ArrowRight" });
    expect(dark).toHaveFocus();
    expect(document.documentElement.dataset.theme).toBe("dark");

    fireEvent.keyDown(dark, { key: "End" });
    expect(system).toHaveFocus();
    expect(memoryStorage.getItem(THEME_STORAGE_KEY)).toBe("system");

    fireEvent.keyDown(system, { key: "Home" });
    expect(light).toHaveFocus();
    expect(memoryStorage.getItem(THEME_STORAGE_KEY)).toBe("light");

    fireEvent.keyDown(light, { key: "ArrowLeft" });
    expect(system).toHaveFocus();
  });

  it("syncs across browser tabs via storage event and survives storage errors", () => {
    installMatchMedia(false);
    render(
      <ThemeProvider>
        <ThemeToggle variant="compact" />
      </ThemeProvider>
    );

    act(() => {
      window.dispatchEvent(
        new StorageEvent("storage", {
          key: THEME_STORAGE_KEY,
          newValue: "dark",
        })
      );
    });
    expect(document.documentElement.dataset.theme).toBe("dark");

    // Restricted storage simulation (throws SecurityError)
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      get() {
        throw new Error("Storage blocked");
      },
    });
    expect(() => {
      fireEvent.click(screen.getByRole("radio", { name: "Light theme" }));
    }).not.toThrow();
    expect(document.documentElement.dataset.theme).toBe("light");
  });
});
