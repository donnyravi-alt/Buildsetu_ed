import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppRoutes } from "../src/app/App";
import { PRIMARY_NAV_ITEMS } from "../src/features/dashboard/navigation";
import { StudentDashboardPage } from "../src/features/dashboard/pages/StudentDashboardPage";
import { createEmptyStudentDashboardData } from "../src/services/dashboardService";
import { createAuthService } from "../src/services/authService";
import type { AuthenticatedUser, AuthService } from "../src/types/auth";
import type { StudentDashboardState } from "../src/types/dashboard";

const AUTH_USER: AuthenticatedUser = {
  id: "usr_m4",
  fullName: "Meera Nair",
  email: "meera@example.edu",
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

describe("Student Dashboard — Honest Default State", () => {
  it("renders all 8 sections with neutral empty states and zero fabricated scores when authenticated", async () => {
    const svc = createAuthenticatedStub();
    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <AppRoutes authService={svc} />
      </MemoryRouter>
    );

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /ASCENDARY Student Readiness Workspace/i,
      })
    ).toBeInTheDocument();

    // Uses authenticated first name strictly from AuthContext
    expect(screen.getByText(/Welcome back, Meera/i)).toBeInTheDocument();

    // Next Step onboarding state
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Your personalized next step will appear here/i,
      })
    ).toBeInTheDocument();

    // Assessment Snapshot neutral state (no fake scores or counts)
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Awaiting first assessment/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/No assessment attempts yet/i)).toBeInTheDocument();

    // Journey Overview (all 4 stages marked Not started)
    const journey = screen.getByRole("region", { name: /Learning journey overview/i });
    for (const stage of ["Discover", "Develop", "Demonstrate", "Rise"]) {
      expect(within(journey).getByText(new RegExp(stage, "i"))).toBeInTheDocument();
    }
    expect(within(journey).getAllByText(/Not started/i)).toHaveLength(4);

    // Skill Overview (all 4 initial domains neutral & un-scored)
    const skills = screen.getByRole("region", { name: /Skill development overview/i });
    for (const domain of ["Python", "Data Structures & Algorithms", "DBMS", "SQL"]) {
      expect(within(skills).getByRole("heading", { level: 3, name: domain })).toBeInTheDocument();
    }
    expect(within(skills).getAllByText(/Not assessed/i)).toHaveLength(4);
    expect(within(skills).getAllByText(/No data/i)).toHaveLength(4);

    // Recent Activity & Progress/Milestones honest empty states
    expect(screen.getByText(/No learning activity yet/i)).toBeInTheDocument();
    expect(screen.getByText(/No milestones earned yet/i)).toBeInTheDocument();

    // Quick Navigation exposes all 6 core sibling routes
    const quickNav = screen.getByRole("region", { name: /Quick navigation/i });
    for (const expected of [
      ["Learning", "/learning"],
      ["Assessments", "/assessments"],
      ["Skill Intelligence", "/intelligence"],
      ["Roadmap", "/roadmap"],
      ["Progress", "/progress"],
      ["Achievements", "/achievements"],
    ] as const) {
      expect(within(quickNav).getByRole("link", { name: new RegExp(expected[0], "i") })).toHaveAttribute(
        "href",
        expected[1]
      );
    }

    // No fabricated percentage figures or legacy branding anywhere in default view
    expect(document.body.textContent).not.toMatch(/\d+%/);
    expect(document.body.textContent).not.toMatch(/SkillBridge/i);
  });

  it("navigates cleanly from Quick Navigation to a real route inside AppShell", async () => {
    const svc = createAuthenticatedStub();
    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <AppRoutes authService={svc} />
      </MemoryRouter>
    );

    const quickNav = await screen.findByRole("region", { name: /Quick navigation/i });
    fireEvent.click(within(quickNav).getByRole("link", { name: /Skill Intelligence/i }));

    expect(
      await screen.findByRole("heading", { level: 1, name: /^Skill Intelligence$/i })
    ).toBeInTheDocument();
  });

  it("shows neutral greeting without pretending a student is signed in when rendered standalone", () => {
    render(
      <MemoryRouter>
        <StudentDashboardPage route={PRIMARY_NAV_ITEMS[0]} />
      </MemoryRouter>
    );

    expect(screen.getByText(/Student workspace/i)).toBeInTheDocument();
    expect(screen.queryByText(/Welcome back,/i)).not.toBeInTheDocument();
  });
});

describe("Student Dashboard — Data Boundary States (Isolated Test Fixtures)", () => {
  it("renders accessible loading state", () => {
    const loadingState: StudentDashboardState = {
      status: "loading",
      data: createEmptyStudentDashboardData(),
    };
    render(
      <MemoryRouter>
        <StudentDashboardPage route={PRIMARY_NAV_ITEMS[0]} state={loadingState} />
      </MemoryRouter>
    );

    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");
    expect(screen.getByText(/Loading your student workspace/i)).toBeInTheDocument();
  });

  it("renders accessible error state and triggers retry callback", () => {
    const onRetry = vi.fn();
    const errorState: StudentDashboardState = {
      status: "error",
      data: createEmptyStudentDashboardData(),
      errorMessage: "Test error message.",
    };
    render(
      <MemoryRouter>
        <StudentDashboardPage
          route={PRIMARY_NAV_ITEMS[0]}
          state={errorState}
          onRetry={onRetry}
        />
      </MemoryRouter>
    );

    expect(screen.getByRole("alert")).toHaveTextContent("Test error message.");
    fireEvent.click(screen.getByRole("button", { name: /Try again/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("renders populated typed contract fixture cleanly when provided (test-only)", () => {
    const base = createEmptyStudentDashboardData();
    const fixtureState: StudentDashboardState = {
      status: "ready",
      data: {
        ...base,
        nextStep: {
          id: "ns_1",
          kind: "review_gap",
          title: "Review SQL Joins",
          description: "Fixture test description.",
          actionLabel: "Open Skill Intelligence",
          to: "/intelligence",
        },
        assessmentSummary: {
          latestScore: 72,
          bestScore: 78,
          attemptsCount: 2,
          lastAttemptLabel: "Fixture test",
        },
        recentActivity: [
          {
            id: "act_1",
            type: "assessment_attempt",
            title: "SQL Baseline Attempt",
            context: "Fixture context",
            timestampLabel: "Test",
            to: "/assessments",
          },
        ],
        milestones: [
          {
            id: "ms_1",
            title: "First Diagnostic Submitted",
            detail: "Fixture detail",
            status: "verified",
          },
        ],
      },
    };

    render(
      <MemoryRouter>
        <StudentDashboardPage route={PRIMARY_NAV_ITEMS[0]} state={fixtureState} />
      </MemoryRouter>
    );

    expect(screen.getByText("Review SQL Joins")).toBeInTheDocument();
    expect(screen.getByText("72%")).toBeInTheDocument();
    expect(screen.getByText("78%")).toBeInTheDocument();
    expect(screen.getByText("SQL Baseline Attempt")).toBeInTheDocument();
    expect(screen.getByText("First Diagnostic Submitted")).toBeInTheDocument();
  });
});
