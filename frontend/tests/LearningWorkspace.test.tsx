import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppRoutes } from "../src/app/App";
import { LearningOverviewPage } from "../src/features/learning/pages/LearningOverviewPage";
import { createAuthService } from "../src/services/authService";
import { getInitialLearningState } from "../src/services/learningService";
import type { AuthenticatedUser, AuthService } from "../src/types/auth";

const AUTH_USER: AuthenticatedUser = {
  id: "usr_m5",
  fullName: "Rohan Deshmukh",
  email: "rohan@example.edu",
  emailVerified: true,
  linkedProviders: [],
};

function createAuthenticatedStub(overrides: Partial<AuthService> = {}): AuthService {
  const base = createAuthService("");
  return {
    ...base,
    getSession: vi.fn(async () => AUTH_USER),
    signOut: vi.fn(async () => undefined),
    ...overrides,
  };
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Learning Workspace — Overview & Discovery", () => {
  it("renders Learning overview with 4 domains, honest next-step state, zero fake %, and working filters", async () => {
    const svc = createAuthenticatedStub();
    render(
      <MemoryRouter initialEntries={["/learning"]}>
        <AppRoutes authService={svc} />
      </MemoryRouter>
    );

    expect(
      await screen.findByRole("heading", { level: 1, name: /^Learning$/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/No personalized recommendation active yet/i)
    ).toBeInTheDocument();

    const domainsSection = screen.getByRole("region", { name: /^Learning domains$/i });
    for (const domainName of ["Python", "Data Structures & Algorithms", "DBMS", "SQL"]) {
      expect(
        within(domainsSection).getByRole("heading", { level: 3, name: domainName })
      ).toBeInTheDocument();
    }

    // Filter by SQL domain button
    const filterGroup = screen.getByRole("group", { name: /Filter modules by domain/i });
    fireEvent.click(within(filterGroup).getByRole("button", { name: "SQL" }));
    expect(screen.getByText("Joins & Grouped Aggregations")).toBeInTheDocument();
    expect(screen.queryByText("Control Flow & Functions")).not.toBeInTheDocument();

    // Keyword filter returning empty state + Clear filters recovery
    const searchInput = screen.getByRole("searchbox", { name: /Filter topics or modules/i });
    fireEvent.change(searchInput, { target: { value: "zzzz-no-match" } });
    expect(screen.getByText(/No matching modules found/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Clear filters/i }));
    expect(screen.getByText("Control Flow & Functions")).toBeInTheDocument();

    expect(document.body.textContent).not.toMatch(/\d+%/);
    expect(document.body.textContent).not.toMatch(/SkillBridge/i);
  });

  it("renders accessible loading and error states on LearningOverviewPage", () => {
    const onRetry = vi.fn();
    const { rerender } = render(
      <MemoryRouter>
        <LearningOverviewPage
          state={{ ...getInitialLearningState(), status: "loading" }}
        />
      </MemoryRouter>
    );
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");

    rerender(
      <MemoryRouter>
        <LearningOverviewPage
          state={{
            ...getInitialLearningState(),
            status: "error",
            errorMessage: "Learning service error.",
          }}
          onRetry={onRetry}
        />
      </MemoryRouter>
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Learning service error.");
    fireEvent.click(screen.getByRole("button", { name: /Try again/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});

describe("Learning Workspace — Domain, Module & Lesson Navigation", () => {
  it("navigates Overview → Domain → Module → Lesson → Next → Previous cleanly", async () => {
    const svc = createAuthenticatedStub();
    render(
      <MemoryRouter initialEntries={["/learning"]}>
        <AppRoutes authService={svc} />
      </MemoryRouter>
    );

    const domainsSection = await screen.findByRole("region", { name: /^Learning domains$/i });
    fireEvent.click(within(domainsSection).getByRole("link", { name: /Explore Python/i }));

    expect(
      await screen.findByRole("heading", { level: 1, name: /^Python$/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Learning objectives/i)).toBeInTheDocument();

    // Open module
    fireEvent.click(screen.getByRole("link", { name: /Control Flow & Functions/i }));
    expect(
      await screen.findByRole("heading", { level: 1, name: /Control Flow & Functions/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Basic Python syntax/i)).toBeInTheDocument();

    // Open first lesson
    fireEvent.click(screen.getByRole("link", { name: /Structuring Functions & Guard Clauses/i }));
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /Structuring Functions & Guard Clauses/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/Illustrative layout sample/i)).toBeInTheDocument();
    expect(screen.getByText(/average_scores\.py/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /Key concepts/i })).toBeInTheDocument();

    // Active Sidebar nav stays on Learning for deep routes
    const sidebarNav = screen.getByRole("navigation", {
      name: /Primary workspace navigation/i,
    });
    expect(within(sidebarNav).getByRole("link", { name: "Learning" })).toHaveAttribute(
      "aria-current",
      "page"
    );

    // Practice entry points stay bounded to /assessments and /intelligence
    const practiceSection = screen.getByRole("region", { name: /Practise this topic/i });
    expect(within(practiceSection).getByRole("link", { name: /Practise this topic/i })).toHaveAttribute(
      "href",
      "/assessments"
    );

    // Next lesson navigation
    const lessonNav = screen.getByRole("navigation", { name: /Lesson navigation/i });
    fireEvent.click(within(lessonNav).getByRole("link", { name: /Next lesson/i }));
    expect(
      await screen.findByRole("heading", { level: 1, name: /Tracing Edge Cases Methodically/i })
    ).toBeInTheDocument();

    // Previous lesson navigation
    const lessonNav2 = screen.getByRole("navigation", { name: /Lesson navigation/i });
    fireEvent.click(within(lessonNav2).getByRole("link", { name: /Previous lesson/i }));
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /Structuring Functions & Guard Clauses/i,
      })
    ).toBeInTheDocument();
  });

  it("renders SQL lesson with comparison table and honest planned module outline", async () => {
    const svc = createAuthenticatedStub();
    const { unmount } = render(
      <MemoryRouter initialEntries={["/learning/sql/sql-joins-and-grouping/understanding-joins"]}>
        <AppRoutes authService={svc} />
      </MemoryRouter>
    );

    expect(
      await screen.findByRole("heading", { level: 1, name: /INNER vs\. LEFT JOIN Semantics/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByText(/student_attempts\.sql/i)).toBeInTheDocument();
    unmount();

    render(
      <MemoryRouter initialEntries={["/learning/dsa/dsa-arrays-and-complexity"]}>
        <AppRoutes authService={svc} />
      </MemoryRouter>
    );
    expect(
      await screen.findByRole("heading", { level: 1, name: /Arrays, Hashing & Complexity/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Lesson content not yet published/i)).toBeInTheDocument();
  });

  it("handles invalid domain, module, and lesson routes cleanly", async () => {
    const cases = [
      ["/learning/unknown-domain", /Learning domain not found/i],
      ["/learning/python/unknown-module", /Learning module not found/i],
      ["/learning/python/sql-joins-and-grouping", /Learning module not found/i],
      ["/learning/python/py-foundations/missing-lesson", /Lesson not found/i],
    ] as const;

    for (const [routePath, expectedText] of cases) {
      const svc = createAuthenticatedStub();
      const { unmount } = render(
        <MemoryRouter initialEntries={[routePath]}>
          <AppRoutes authService={svc} />
        </MemoryRouter>
      );
      expect(await screen.findByText(expectedText)).toBeInTheDocument();
      unmount();
    }
  });

  it("keeps nested Learning routes protected when unauthenticated", async () => {
    const nestedRoutes = [
      "/learning/python",
      "/learning/python/py-foundations",
      "/learning/python/py-foundations/control-flow-and-functions",
    ];
    for (const path of nestedRoutes) {
      const svc = createAuthenticatedStub({ getSession: vi.fn(async () => null) });
      const { unmount } = render(
        <MemoryRouter initialEntries={[path]}>
          <AppRoutes authService={svc} />
        </MemoryRouter>
      );
      expect(
        await screen.findByRole("heading", { level: 1, name: /Welcome back/i })
      ).toBeInTheDocument();
      unmount();
    }
  });
});
