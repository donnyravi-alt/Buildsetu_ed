import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppRoutes } from "../src/app/App";
import { ALL_NAV_ITEMS, PROTECTED_APP_PATHS } from "../src/features/dashboard/navigation";
import { DevPreviewShell } from "../src/features/dev-preview/DevPreviewShell";
import { isDevPreviewEnabled } from "../src/features/dev-preview/devPreviewConfig";
import { createAuthService } from "../src/services/authService";

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("Development-Only Preview Gate Safety", () => {
  it("stays disabled unless BOTH import.meta.env.DEV is true AND VITE_DEV_PREVIEW is 'true'", () => {
    vi.stubEnv("DEV", false);
    vi.stubEnv("VITE_DEV_PREVIEW", "true");
    expect(isDevPreviewEnabled()).toBe(false);

    vi.stubEnv("DEV", true);
    vi.stubEnv("VITE_DEV_PREVIEW", "false");
    expect(isDevPreviewEnabled()).toBe(false);

    vi.stubEnv("DEV", true);
    vi.stubEnv("VITE_DEV_PREVIEW", "");
    expect(isDevPreviewEnabled()).toBe(false);

    vi.stubEnv("DEV", true);
    vi.stubEnv("VITE_DEV_PREVIEW", "true");
    expect(isDevPreviewEnabled()).toBe(true);
  });

  it("keeps unauthenticated ProtectedRoute redirecting to /login when preview flag is inactive", async () => {
    const svc = createAuthService("");
    for (const path of PROTECTED_APP_PATHS) {
      const { unmount } = render(
        <MemoryRouter initialEntries={[path]}>
          <AppRoutes authService={svc} />
        </MemoryRouter>
      );

      expect(
        await screen.findByRole("heading", { level: 1, name: /Welcome back/i })
      ).toBeInTheDocument();
      expect(
        screen.queryByText(/PREVIEW MODE — NOT AUTHENTICATED/i)
      ).not.toBeInTheDocument();
      unmount();
    }
  });
});

describe("DevPreviewShell Visual Inspection Mode", () => {
  it("renders all 9 protected routes with clear preview banner, no fake session, and no storage writes", async () => {
    const setItemSpy =
      typeof window.localStorage?.setItem === "function"
        ? vi.spyOn(window.localStorage, "setItem")
        : null;
    const sessionSetItemSpy =
      typeof window.sessionStorage?.setItem === "function"
        ? vi.spyOn(window.sessionStorage, "setItem")
        : null;

    for (const item of ALL_NAV_ITEMS) {
      const { unmount } = render(
        <MemoryRouter initialEntries={[item.path]}>
          <Routes>
            <Route
              path={
                item.path === "/learning"
                  ? "/learning/*"
                  : item.path === "/assessments"
                    ? "/assessments/*"
                    : item.path === "/intelligence"
                      ? "/intelligence/*"
                      : item.path === "/roadmap"
                        ? "/roadmap/*"
                        : item.path
              }
              element={<DevPreviewShell />}
            />
          </Routes>
        </MemoryRouter>
      );

      expect(
        await screen.findByRole("heading", { level: 1, name: item.pageTitle })
      ).toBeInTheDocument();
      expect(
        screen.getByText(/PREVIEW MODE — NOT AUTHENTICATED/i)
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: /Return to landing page/i })
      ).toHaveAttribute("href", "/");
      expect(
        screen.queryByRole("button", { name: /Sign Out/i })
      ).not.toBeInTheDocument();

      if (item.path === "/dashboard") {
        expect(screen.getByText(/Student workspace/i)).toBeInTheDocument();
        expect(screen.queryByText(/Welcome back,/i)).not.toBeInTheDocument();
      }
      unmount();
    }

    if (setItemSpy) expect(setItemSpy).not.toHaveBeenCalled();
    if (sessionSetItemSpy) expect(sessionSetItemSpy).not.toHaveBeenCalled();
  });

  it("supports desktop sidebar and mobile drawer route navigation across protected pages", async () => {
    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          {PROTECTED_APP_PATHS.map((p) => (
            <Route
              key={p}
              path={
                p === "/learning"
                  ? "/learning/*"
                  : p === "/assessments"
                    ? "/assessments/*"
                    : p === "/intelligence"
                      ? "/intelligence/*"
                      : p === "/roadmap"
                        ? "/roadmap/*"
                        : p
              }
              element={<DevPreviewShell />}
            />
          ))}
        </Routes>
      </MemoryRouter>
    );

    const sidebarNav = screen.getByRole("navigation", {
      name: /Primary workspace navigation/i,
    });
    fireEvent.click(within(sidebarNav).getByRole("link", { name: "Assessments" }));
    expect(
      await screen.findByRole("heading", { level: 1, name: /^Assessments$/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/PREVIEW MODE — NOT AUTHENTICATED/i)
    ).toBeInTheDocument();

    // Open mobile drawer and navigate to Settings
    fireEvent.click(screen.getByRole("button", { name: /Open navigation menu/i }));
    const mobileNav = screen.getByRole("navigation", {
      name: /Mobile workspace navigation/i,
    });
    fireEvent.click(within(mobileNav).getByRole("link", { name: "Settings" }));
    expect(
      await screen.findByRole("heading", { level: 1, name: /^Settings$/i })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("dialog", { name: /Workspace navigation/i })
    ).not.toBeInTheDocument();
  });
});
