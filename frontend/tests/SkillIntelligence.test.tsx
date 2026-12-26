import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppRoutes } from "../src/app/App";
import { DevPreviewShell } from "../src/features/dev-preview/DevPreviewShell";
import { IntelligenceOverviewPage } from "../src/features/intelligence/pages/IntelligenceOverviewPage";
import { ReadinessPage } from "../src/features/intelligence/pages/ReadinessPage";
import { RecommendationsPage } from "../src/features/intelligence/pages/RecommendationsPage";
import { SkillGapsPage } from "../src/features/intelligence/pages/SkillGapsPage";
import { SkillsDirectoryPage } from "../src/features/intelligence/pages/SkillsDirectoryPage";
import { createAuthService } from "../src/services/authService";
import {
  ILLUSTRATIVE_DEMO_GAPS,
  ILLUSTRATIVE_DEMO_READINESS,
  ILLUSTRATIVE_DEMO_RECOMMENDATIONS,
} from "../src/services/intelligenceFixtures";
import { getInitialIntelligenceSnapshot } from "../src/services/intelligenceService";
import type { AuthenticatedUser, AuthService } from "../src/types/auth";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const AUTH_USER: AuthenticatedUser = {
  id: "usr_m7",
  fullName: "Diya Menon",
  email: "diya@example.edu",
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

function renderWithAuth(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <AppRoutes authService={createAuthenticatedStub()} />
    </MemoryRouter>
  );
}

describe("Skill Intelligence Overview", () => {
  it("renders honest default overview, visualisations, sub-module links, and zero fabricated scores", async () => {
    renderWithAuth("/intelligence");

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /^Skill Intelligence$/i,
      })
    ).toBeInTheDocument();

    const main = screen.getByRole("main");
    expect(within(main).getByText(/Honest profile state:/i)).toBeInTheDocument();
    expect(within(main).getByText(/No assessment profile recorded yet/i)).toBeInTheDocument();
    expect(within(main).getByText("0 / 9")).toBeInTheDocument();

    // Sub-module cards inside main
    expect(within(main).getByRole("heading", { level: 2, name: /^Skills Directory$/i })).toBeInTheDocument();
    expect(within(main).getByRole("heading", { level: 2, name: /^Skill Gap Analysis$/i })).toBeInTheDocument();
    expect(within(main).getByRole("heading", { level: 2, name: /^Readiness Overview$/i })).toBeInTheDocument();
    expect(within(main).getByRole("heading", { level: 2, name: /^Recommendations$/i })).toBeInTheDocument();

    // Visualisations render SVG figures with accessible labels
    expect(
      within(main).getByRole("img", {
        name: /Three-stage skill progression schematic/i,
      })
    ).toBeInTheDocument();
    expect(
      within(main).getByRole("img", {
        name: /Programming: 2 catalog skills, 0 assessed/i,
      })
    ).toBeInTheDocument();

    // Connected platform journey links
    expect(within(main).getByRole("link", { name: /^Learning Workspace$/i })).toHaveAttribute("href", "/learning");
    expect(within(main).getByRole("link", { name: /^Assessments$/i })).toHaveAttribute("href", "/assessments");
    expect(within(main).getByRole("link", { name: /^Roadmap$/i })).toHaveAttribute("href", "/roadmap");
    expect(within(main).getByRole("link", { name: /^Progress$/i })).toHaveAttribute("href", "/progress");

    // Opt-in illustrative demo preview toggles cleanly and back
    fireEvent.click(within(main).getByRole("button", { name: /Preview illustrative example/i }));
    expect(within(main).getByText(/Illustrative example active:/i)).toBeInTheDocument();
    expect(within(main).getByText("62% latest verified")).toBeInTheDocument();

    fireEvent.click(within(main).getByRole("button", { name: /Return to honest state/i }));
    expect(within(main).getByText(/Honest profile state:/i)).toBeInTheDocument();
  });

  it("renders overview loading and error states cleanly", () => {
    const onRetry = vi.fn();
    const base = getInitialIntelligenceSnapshot();
    const { rerender } = render(
      <MemoryRouter>
        <IntelligenceOverviewPage
          snapshotOverride={{ ...base, status: "loading" }}
        />
      </MemoryRouter>
    );
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");

    rerender(
      <MemoryRouter>
        <IntelligenceOverviewPage
          snapshotOverride={{
            ...base,
            status: "error",
            errorMessage: "Intelligence API unreachable.",
          }}
          onRetry={onRetry}
        />
      </MemoryRouter>
    );
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Intelligence API unreachable."
    );
    fireEvent.click(screen.getByRole("button", { name: /Try again/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});

describe("Skills Directory & Filters", () => {
  it("renders all 6 configurable categories, filters by search and category, and recovers from empty results", async () => {
    renderWithAuth("/intelligence/skills");

    expect(
      await screen.findByRole("heading", { level: 1, name: /^Skills Directory$/i })
    ).toBeInTheDocument();

    const filterGroup = screen.getByRole("group", {
      name: /Filter skills by category/i,
    });
    expect(within(filterGroup).getByRole("button", { name: /^Programming$/i })).toBeInTheDocument();
    expect(within(filterGroup).getByRole("button", { name: /^Data Structures and Algorithms$/i })).toBeInTheDocument();
    expect(within(filterGroup).getByRole("button", { name: /^Databases$/i })).toBeInTheDocument();
    expect(within(filterGroup).getByRole("button", { name: /^Computer Science Fundamentals$/i })).toBeInTheDocument();
    expect(within(filterGroup).getByRole("button", { name: /^Problem Solving$/i })).toBeInTheDocument();
    expect(within(filterGroup).getByRole("button", { name: /^Communication and Professional Skills$/i })).toBeInTheDocument();

    // Filter by Databases
    fireEvent.click(within(filterGroup).getByRole("button", { name: /^Databases$/i }));
    expect(
      screen.getByRole("link", { name: /SQL Joins & Zero-Row Preservation/i })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /Python Functions & Control Flow/i })
    ).not.toBeInTheDocument();

    // Search narrowing to empty state -> clear filters recovers
    const search = screen.getByRole("searchbox", { name: /Search skills/i });
    fireEvent.change(search, { target: { value: "nonexistent-topic-xyz" } });
    expect(screen.getByText(/No matching skills found/i)).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole("button", { name: /Clear filters/i })[0]);
    expect(
      screen.getByRole("link", { name: /Python Functions & Control Flow/i })
    ).toBeInTheDocument();
  });

  it("renders empty catalog state cleanly when no skills exist", () => {
    render(
      <MemoryRouter>
        <SkillsDirectoryPage skillsOverride={[]} />
      </MemoryRouter>
    );
    expect(screen.getByText(/No skills in directory yet/i)).toBeInTheDocument();
  });
});

describe("Individual Skill Detail & Cross-Workspace Navigation", () => {
  it("renders skill competencies, prerequisites, related skills, and Learning / Assessment links", async () => {
    renderWithAuth("/intelligence/skills/py-control-flow");

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /Python Functions & Control Flow/i,
      })
    ).toBeInTheDocument();

    const main = screen.getByRole("main");
    expect(within(main).getAllByText(/Not assessed yet/i).length).toBeGreaterThanOrEqual(1);
    expect(
      within(main).getByRole("link", {
        name: /Explore prerequisites: Constraint Analysis & Problem Decomposition/i,
      })
    ).toHaveAttribute("href", "/intelligence/skills/spec-decomposition");
    expect(
      within(main).getByRole("link", {
        name: /Develop this skill: Control Flow & Functions/i,
      })
    ).toHaveAttribute(
      "href",
      "/learning/python/py-foundations/control-flow-and-functions"
    );
    expect(
      within(main).getByRole("link", {
        name: /Practice this skill: Python Functions Check/i,
      })
    ).toHaveAttribute("href", "/assessments/py-functions-check");
  });

  it("handles invalid skill IDs and unknown /intelligence/* subroutes cleanly", async () => {
    const { unmount } = renderWithAuth("/intelligence/skills/unknown-skill-id");
    expect(await screen.findByText(/^Skill not found$/i)).toBeInTheDocument();
    unmount();

    renderWithAuth("/intelligence/unknown/route");
    expect(
      await screen.findByText(/Skill Intelligence page not found/i)
    ).toBeInTheDocument();
  });
});

describe("Skill Gap Analysis States", () => {
  it("defaults honestly to no_profile and toggles into opt-in illustrative analysis", async () => {
    renderWithAuth("/intelligence/gaps");

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /^Skill Gap Analysis$/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/No skill gap profile available yet/i)
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /Preview illustrative example/i })
    );
    expect(
      screen.getByText(/Illustrative demonstration data:/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: /SQL Joins & Zero-Row Preservation: current 35, target 70, deficit 35/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Develop: Understanding Joins/i })
    ).toHaveAttribute(
      "href",
      "/learning/sql/sql-joins-and-grouping/understanding-joins"
    );
  });

  it("supports analysis_pending, analysis_available, analysis_failed, no_gaps, and insufficient_info", () => {
    const { rerender } = render(
      <MemoryRouter>
        <SkillGapsPage
          analysisOverride={{
            ...ILLUSTRATIVE_DEMO_GAPS,
            status: "analysis_pending",
            summary: "Evaluating diagnostic rubric scores.",
          }}
        />
      </MemoryRouter>
    );
    expect(screen.getByText(/Gap analysis in progress/i)).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <SkillGapsPage
          analysisOverride={{
            ...ILLUSTRATIVE_DEMO_GAPS,
            status: "analysis_failed",
            summary: "Rubric endpoint timed out.",
            errorDetail: "503 Service Unavailable",
          }}
        />
      </MemoryRouter>
    );
    expect(screen.getByRole("alert")).toHaveTextContent(/503 Service Unavailable/i);

    rerender(
      <MemoryRouter>
        <SkillGapsPage
          analysisOverride={{
            ...ILLUSTRATIVE_DEMO_GAPS,
            status: "no_gaps",
            summary: "All evaluated topics met target thresholds.",
            gaps: [],
          }}
        />
      </MemoryRouter>
    );
    expect(screen.getByText(/No topic deficits identified/i)).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <SkillGapsPage
          analysisOverride={{
            ...ILLUSTRATIVE_DEMO_GAPS,
            status: "insufficient_info",
            summary: "Need at least one completed SQL query check.",
            insufficientDetails: ["SQL Joins topic lacks graded output."],
            gaps: [],
          }}
        />
      </MemoryRouter>
    );
    expect(
      screen.getByText(/SQL Joins topic lacks graded output/i)
    ).toBeInTheDocument();
  });
});

describe("Readiness Overview & Development Recommendations States", () => {
  it("renders all 4 readiness states without inventing placement outcomes", async () => {
    const { unmount } = renderWithAuth("/intelligence/readiness");
    expect(
      await screen.findByText(/Readiness cannot be calculated yet/i)
    ).toBeInTheDocument();
    expect(screen.queryByText(/62%/)).not.toBeInTheDocument();
    unmount();

    const { rerender } = render(
      <MemoryRouter>
        <ReadinessPage readinessOverride={ILLUSTRATIVE_DEMO_READINESS} />
      </MemoryRouter>
    );
    expect(screen.getByText("62%")).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: /Python latest readiness 75%/i,
      })
    ).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <ReadinessPage
          readinessOverride={{
            ...ILLUSTRATIVE_DEMO_READINESS,
            status: "pending",
            summary: "Aggregating verified topic submissions.",
          }}
        />
      </MemoryRouter>
    );
    expect(
      screen.getByText(/Readiness calculation in progress/i)
    ).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <ReadinessPage
          readinessOverride={{
            ...ILLUSTRATIVE_DEMO_READINESS,
            status: "error",
            summary: "Readiness endpoint failed.",
            errorDetail: "GET /api/v1/readiness returned 500",
          }}
        />
      </MemoryRouter>
    );
    expect(screen.getByRole("alert")).toHaveTextContent(/returned 500/i);
  });

  it("renders recommendation unavailable, demo available, pending, and error states cleanly", async () => {
    const { unmount } = renderWithAuth("/intelligence/recommendations");
    expect(
      await screen.findByText(/No personalized recommendations yet/i)
    ).toBeInTheDocument();
    unmount();

    const { rerender } = render(
      <MemoryRouter>
        <RecommendationsPage
          recommendationsOverride={ILLUSTRATIVE_DEMO_RECOMMENDATIONS}
        />
      </MemoryRouter>
    );
    expect(
      screen.getByText(/Master LEFT JOIN ON predicates/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Verify: SQL Joins Practical/i })
    ).toHaveAttribute("href", "/assessments/sql-joins-practical");

    rerender(
      <MemoryRouter>
        <RecommendationsPage
          recommendationsOverride={{
            ...ILLUSTRATIVE_DEMO_RECOMMENDATIONS,
            status: "pending",
            summary: "Computing recommendations from topic deficits.",
          }}
        />
      </MemoryRouter>
    );
    expect(screen.getByText(/Generating recommendations/i)).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <RecommendationsPage
          recommendationsOverride={{
            ...ILLUSTRATIVE_DEMO_RECOMMENDATIONS,
            status: "error",
            summary: "Could not load recommendations.",
            errorDetail: "Request timed out",
          }}
        />
      </MemoryRouter>
    );
    expect(screen.getByRole("alert")).toHaveTextContent(/Request timed out/i);
  });
});

describe("DevPreview & Production Protection for Nested Skill Intelligence Routes", () => {
  it("renders nested /intelligence/* routes in DevPreviewShell with no storage writes", async () => {
    const setItemSpy =
      typeof window.localStorage?.setItem === "function"
        ? vi.spyOn(window.localStorage, "setItem")
        : null;

    render(
      <MemoryRouter initialEntries={["/intelligence/skills/sql-joins"]}>
        <Routes>
          <Route path="/intelligence/*" element={<DevPreviewShell />} />
        </Routes>
      </MemoryRouter>
    );

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /SQL Joins & Zero-Row Preservation/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/PREVIEW MODE — NOT AUTHENTICATED/i)
    ).toBeInTheDocument();
    if (setItemSpy) expect(setItemSpy).not.toHaveBeenCalled();
  });

  it("redirects unauthenticated visitors on every nested /intelligence/* route to /login", async () => {
    const paths = [
      "/intelligence/skills",
      "/intelligence/skills/py-control-flow",
      "/intelligence/gaps",
      "/intelligence/readiness",
      "/intelligence/recommendations",
    ];
    for (const path of paths) {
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
