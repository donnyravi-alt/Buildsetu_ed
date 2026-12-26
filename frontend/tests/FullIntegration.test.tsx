import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppRoutes } from "../src/app/App";
import { createAuthService } from "../src/services/authService";
import type { AuthenticatedUser, AuthService } from "../src/types/auth";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const STUDENT_USER: AuthenticatedUser = {
  id: "usr_m9_e2e",
  fullName: "Karan Desai",
  email: "karan@example.edu",
  emailVerified: true,
  linkedProviders: [],
};

function createAuthenticatedStub(overrides: Partial<AuthService> = {}): AuthService {
  const base = createAuthService("");
  return {
    ...base,
    getSession: vi.fn(async () => STUDENT_USER),
    signOut: vi.fn(async () => undefined),
    ...overrides,
  };
}

describe("Milestone 9 — Full End-to-End Frontend Integration", () => {
  it("completes the full authenticated cross-module journey from Dashboard → Learning → Assessments → Intelligence → Roadmap → Progress → Achievements → Profile → Settings → Sign Out", async () => {
    const signOutMock = vi.fn(async () => undefined);
    const setItemSpy =
      typeof window.localStorage?.setItem === "function"
        ? vi.spyOn(window.localStorage, "setItem")
        : null;
    const sessionSetItemSpy =
      typeof window.sessionStorage?.setItem === "function"
        ? vi.spyOn(window.sessionStorage, "setItem")
        : null;

    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <AppRoutes authService={createAuthenticatedStub({ signOut: signOutMock })} />
      </MemoryRouter>
    );

    // 1. Dashboard loads cleanly with real authenticated greeting & zero fabricated metrics
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /ASCENDARY Student Readiness Workspace/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/Welcome back, Karan/i)).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();

    const sidebar = screen.getByRole("navigation", {
      name: /Primary workspace navigation/i,
    });

    // 2. Dashboard → Learning Overview → Lesson
    fireEvent.click(within(sidebar).getByRole("link", { name: "Learning" }));
    expect(
      await screen.findByRole("heading", { level: 1, name: /^Learning$/i })
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("link", { name: /Read sample Python lesson/i })
    );
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /Structuring Functions & Guard Clauses/i,
      })
    ).toBeInTheDocument();

    // 3. Lesson Practice handoff → Assessments Overview → Details → Workspace
    fireEvent.click(screen.getByRole("link", { name: /Practise this topic/i }));
    expect(
      await screen.findByRole("heading", { level: 1, name: /^Assessments$/i })
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("link", {
        name: /Python Functions & Edge-Case Verification/i,
      })
    );
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /Python Functions & Edge-Case Verification/i,
      })
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("link", { name: /Open Workspace \(Preview\)/i })
    );
    expect(
      await screen.findByRole("textbox", { name: /Solution code editor/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Run Code/i })
    ).toBeDisabled();

    // 4. Workspace → Skill Intelligence Overview → Skill Detail
    fireEvent.click(
      within(sidebar).getByRole("link", { name: "Skill Intelligence" })
    );
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /^Skill Intelligence$/i,
      })
    ).toBeInTheDocument();

    fireEvent.click(
      within(screen.getByRole("main")).getAllByRole("link", {
        name: /Skills Directory/i,
      })[0]
    );
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /^Skills Directory$/i,
      })
    ).toBeInTheDocument();

    // 5. Roadmap → Progress → Achievements → Profile → Settings → Sign Out
    fireEvent.click(within(sidebar).getByRole("link", { name: "Roadmap" }));
    expect(
      await screen.findByRole("heading", { level: 1, name: /^Roadmap$/i })
    ).toBeInTheDocument();

    fireEvent.click(within(sidebar).getByRole("link", { name: "Progress" }));
    expect(
      await screen.findByRole("heading", { level: 1, name: /^Progress$/i })
    ).toBeInTheDocument();

    fireEvent.click(within(sidebar).getByRole("link", { name: "Achievements" }));
    expect(
      await screen.findByRole("heading", { level: 1, name: /^Achievements$/i })
    ).toBeInTheDocument();

    fireEvent.click(within(sidebar).getByRole("link", { name: "Profile" }));
    expect(
      await screen.findByRole("heading", { level: 1, name: /^Profile$/i })
    ).toBeInTheDocument();
    expect(screen.getByText("karan@example.edu")).toBeInTheDocument();

    fireEvent.click(within(sidebar).getByRole("link", { name: "Settings" }));
    expect(
      await screen.findByRole("heading", { level: 1, name: /^Settings$/i })
    ).toBeInTheDocument();

    // 6. Sign Out revokes session cleanly
    fireEvent.click(screen.getByRole("button", { name: /^Sign Out$/i }));
    await waitFor(() => expect(signOutMock).toHaveBeenCalledTimes(1));
    expect(
      await screen.findByRole("heading", { level: 1, name: /Welcome back/i })
    ).toBeInTheDocument();

    expect(document.body.textContent).not.toMatch(/SkillBridge/i);
    if (setItemSpy) expect(setItemSpy).not.toHaveBeenCalled();
    if (sessionSetItemSpy) expect(sessionSetItemSpy).not.toHaveBeenCalled();
  }, 30000);

  it("handles unknown top-level and nested URLs safely with zero blank screens", async () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={["/nonexistent-top-url"]}>
        <AppRoutes authService={createAuthenticatedStub()} />
      </MemoryRouter>
    );

    expect(
      await screen.findByText(/^Page not found$/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Return to Home/i })
    ).toHaveAttribute("href", "/");
    expect(
      screen.getByRole("link", { name: /Open Dashboard/i })
    ).toHaveAttribute("href", "/dashboard");
    unmount();

    // Trailing sub-path under single-page route falls back calmly to RouteNotFound
    render(
      <MemoryRouter initialEntries={["/progress/unexpected-subroute"]}>
        <AppRoutes authService={createAuthenticatedStub()} />
      </MemoryRouter>
    );
    expect(await screen.findByText(/^Page not found$/i)).toBeInTheDocument();
  });

  it("enforces single h1 accessibility invariant across key public, auth, and protected routes", async () => {
    const routesToCheck = [
      "/",
      "/login",
      "/register",
      "/dashboard",
      "/learning/sql/sql-joins-and-grouping/understanding-joins",
      "/assessments/sql-joins-practical/workspace",
      "/intelligence/gaps",
      "/roadmap/ms-develop-python",
      "/progress",
      "/achievements",
      "/profile",
      "/settings",
    ];

    for (const path of routesToCheck) {
      const { unmount } = render(
        <MemoryRouter initialEntries={[path]}>
          <AppRoutes authService={createAuthenticatedStub()} />
        </MemoryRouter>
      );

      const h1s = await screen.findAllByRole("heading", { level: 1 });
      expect(h1s).toHaveLength(1);
      expect(screen.getAllByRole("main").length).toBeGreaterThanOrEqual(1);
      unmount();
    }
  });
});
