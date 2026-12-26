import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppRoutes } from "../src/app/App";
import { ThemeProvider } from "../src/app/theme/ThemeProvider";
import { AchievementsPage } from "../src/features/achievements/pages/AchievementsPage";
import { DevPreviewShell } from "../src/features/dev-preview/DevPreviewShell";
import { ProfilePage } from "../src/features/profile/pages/ProfilePage";
import { ProgressPage } from "../src/features/progress/pages/ProgressPage";
import { RoadmapPage } from "../src/features/roadmap/pages/RoadmapPage";
import { SettingsPage } from "../src/features/settings/pages/SettingsPage";
import {
  getInitialAchievementsSnapshot,
} from "../src/services/achievementService";
import { createAuthService } from "../src/services/authService";
import { buildInitialProfileData } from "../src/services/profileService";
import {
  ILLUSTRATIVE_DEMO_PROGRESS,
  getInitialProgressSnapshot,
} from "../src/services/progressService";
import {
  ILLUSTRATIVE_DEMO_ROADMAP,
  getInitialRoadmapSnapshot,
} from "../src/services/roadmapService";
import { getInitialSettingsSnapshot } from "../src/services/settingsService";
import type { AuthenticatedUser, AuthService } from "../src/types/auth";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const AUTH_USER: AuthenticatedUser = {
  id: "usr_m8",
  fullName: "Kabir Sharma",
  email: "kabir@example.edu",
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

function renderWithAuth(initialEntry: string, overrides: Partial<AuthService> = {}) {
  return render(
    <ThemeProvider initialPreference="light">
      <MemoryRouter initialEntries={[initialEntry]}>
        <AppRoutes authService={createAuthenticatedStub(overrides)} />
      </MemoryRouter>
    </ThemeProvider>
  );
}

describe("Module 1 — Roadmap (/roadmap)", () => {
  it("renders honest baseline, supports stage filtering, inline milestone selection, and opt-in demo", async () => {
    renderWithAuth("/roadmap");

    expect(
      await screen.findByRole("heading", { level: 1, name: /^Roadmap$/i })
    ).toBeInTheDocument();

    const main = screen.getByRole("main");
    expect(within(main).getByText(/Current stage: Not yet determined/i)).toBeInTheDocument();
    expect(within(main).getByText(/Honest roadmap baseline:/i)).toBeInTheDocument();

    // Filter stages
    const stageGroup = within(main).getByRole("group", {
      name: /Filter roadmap by journey stage/i,
    });
    fireEvent.click(within(stageGroup).getByRole("button", { name: /02 · Develop/i }));
    expect(
      within(main).getByRole("button", {
        name: /Python Control Flow & Boundary Tracing/i,
      })
    ).toBeInTheDocument();
    expect(
      within(main).queryByRole("button", { name: /Establish Core Skill Inventory/i })
    ).not.toBeInTheDocument();

    // Select second milestone in Develop stage
    fireEvent.click(
      within(main).getByRole("button", {
        name: /Relational Joins & Aggregation Order/i,
      })
    );
    expect(
      within(main).getByRole("region", {
        name: /Milestone details: Relational Joins & Aggregation Order/i,
      })
    ).toBeInTheDocument();

    // Toggle demo mode cleanly
    fireEvent.click(
      within(main).getByRole("button", { name: /Preview illustrative example/i })
    );
    expect(within(main).getByText(/Current stage: DEVELOP \(demo\)/i)).toBeInTheDocument();
  });

  it("navigates to dedicated milestone route and recovers cleanly on invalid roadmap paths", async () => {
    const { unmount } = renderWithAuth("/roadmap/ms-develop-python");
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /Python Control Flow & Boundary Tracing/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Open Python Foundations Module/i })
    ).toHaveAttribute("href", "/learning/python/py-foundations");
    unmount();

    const u2 = renderWithAuth("/roadmap/does-not-exist");
    expect(
      await screen.findByText(/Roadmap milestone not found/i)
    ).toBeInTheDocument();
    u2.unmount();

    renderWithAuth("/roadmap/invalid/extra");
    expect(
      await screen.findByText(/Roadmap page not found/i)
    ).toBeInTheDocument();
  });

  it("handles loading, error, and no_milestones states cleanly", () => {
    const onRetry = vi.fn();
    const base = getInitialRoadmapSnapshot();
    const { rerender } = render(
      <MemoryRouter>
        <RoadmapPage snapshotOverride={{ ...base, status: "loading" }} />
      </MemoryRouter>
    );
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");

    rerender(
      <MemoryRouter>
        <RoadmapPage
          snapshotOverride={{
            ...base,
            status: "error",
            errorMessage: "Roadmap service offline.",
          }}
          onRetry={onRetry}
        />
      </MemoryRouter>
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Roadmap service offline.");
    fireEvent.click(screen.getByRole("button", { name: /Try again/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);

    rerender(
      <MemoryRouter>
        <RoadmapPage
          snapshotOverride={{
            ...ILLUSTRATIVE_DEMO_ROADMAP,
            status: "no_milestones",
            milestones: [],
          }}
        />
      </MemoryRouter>
    );
    expect(
      screen.getByText(/No roadmap milestones available/i)
    ).toBeInTheDocument();
  });
});

describe("Module 2 — Progress (/progress)", () => {
  it("renders honest empty progress by default and filters demo activity timeline cleanly", async () => {
    renderWithAuth("/progress");

    expect(
      await screen.findByRole("heading", { level: 1, name: /^Progress$/i })
    ).toBeInTheDocument();

    const main = screen.getByRole("main");
    expect(within(main).getByText(/No assessment attempts recorded yet/i)).toBeInTheDocument();
    expect(within(main).getByText(/No activity recorded yet/i)).toBeInTheDocument();

    // Activate opt-in demo preview and exercise filters
    fireEvent.click(
      within(main).getByRole("button", { name: /Preview illustrative example/i })
    );
    expect(within(main).getByText("75 / 100")).toBeInTheDocument();
    const resultLinks = within(main).getAllByRole("link", {
      name: /View results/i,
    });
    expect(resultLinks[0]).toHaveAttribute(
      "href",
      "/assessments/py-functions-check/results"
    );
    expect(resultLinks[1]).toHaveAttribute(
      "href",
      "/assessments/sql-joins-practical/results"
    );

    fireEvent.change(
      within(main).getByLabelText(/Filter activity by category/i),
      { target: { value: "SQL" } }
    );
    expect(
      within(main).getByText(/Submitted SQL Joins & Grouping Practical/i)
    ).toBeInTheDocument();
    expect(
      within(main).queryByText(/Completed Structuring Functions & Guard Clauses/i)
    ).not.toBeInTheDocument();

    // Conflicting filter triggers empty recovery
    fireEvent.change(
      within(main).getByLabelText(/Filter activity by date range/i),
      { target: { value: "7d" } }
    );
    expect(within(main).getByText(/No matching activity/i)).toBeInTheDocument();
    fireEvent.click(within(main).getByRole("button", { name: /Clear filters/i }));
    expect(
      within(main).getByText(/Completed Structuring Functions & Guard Clauses/i)
    ).toBeInTheDocument();
  });

  it("handles loading, error, unavailable, and no_learning_progress states", () => {
    const base = getInitialProgressSnapshot();
    const { rerender } = render(
      <MemoryRouter>
        <ProgressPage snapshotOverride={{ ...base, status: "loading" }} />
      </MemoryRouter>
    );
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");

    rerender(
      <MemoryRouter>
        <ProgressPage
          snapshotOverride={{
            ...base,
            status: "error",
            errorMessage: "Progress query failed.",
          }}
        />
      </MemoryRouter>
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Progress query failed.");

    rerender(
      <MemoryRouter>
        <ProgressPage
          snapshotOverride={{
            ...base,
            status: "unavailable",
          }}
        />
      </MemoryRouter>
    );
    expect(screen.getByText(/Progress tracking unavailable/i)).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <ProgressPage
          snapshotOverride={{
            ...ILLUSTRATIVE_DEMO_PROGRESS,
            status: "no_learning_progress",
          }}
        />
      </MemoryRouter>
    );
    expect(
      screen.getByText(/No learning completions recorded/i)
    ).toBeInTheDocument();
  });
});

describe("Module 3 — Achievements (/achievements)", () => {
  it("renders locked/unavailable criteria with honest zero certificates, and supports category & status filters", async () => {
    renderWithAuth("/achievements");

    expect(
      await screen.findByRole("heading", { level: 1, name: /^Achievements$/i })
    ).toBeInTheDocument();

    const main = screen.getByRole("main");
    expect(within(main).getByText(/0 earned/i)).toBeInTheDocument();
    expect(within(main).getByText(/No certificates issued yet/i)).toBeInTheDocument();

    // Filter by category
    fireEvent.click(
      within(
        within(main).getByRole("group", {
          name: /Filter achievements by category/i,
        })
      ).getByRole("button", { name: /^Assessments$/i })
    );
    expect(within(main).getByText(/Python Edge-Case Precision/i)).toBeInTheDocument();
    expect(within(main).queryByText(/Relational Join Accuracy/i)).not.toBeInTheDocument();

    // Filter by earned status -> empty recovery
    fireEvent.change(
      within(main).getByLabelText(/Filter achievements by status/i),
      { target: { value: "earned" } }
    );
    expect(
      within(main).getByText(/No achievements match these filters/i)
    ).toBeInTheDocument();
    fireEvent.click(within(main).getByRole("button", { name: /Clear filters/i }));

    // Demo toggle shows disabled certificate download when no generated file exists
    fireEvent.click(
      within(main).getByRole("button", { name: /Preview illustrative example/i })
    );
    expect(
      within(main).getByRole("button", {
        name: /Download unavailable \(no generated file\)/i,
      })
    ).toBeDisabled();
  });

  it("handles loading, error, empty, and unavailable states cleanly", () => {
    const base = getInitialAchievementsSnapshot();
    const { rerender } = render(
      <MemoryRouter>
        <AchievementsPage snapshotOverride={{ ...base, status: "loading" }} />
      </MemoryRouter>
    );
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");

    rerender(
      <MemoryRouter>
        <AchievementsPage
          snapshotOverride={{
            ...base,
            status: "error",
            errorMessage: "Achievements service timed out.",
          }}
        />
      </MemoryRouter>
    );
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Achievements service timed out."
    );

    rerender(
      <MemoryRouter>
        <AchievementsPage
          snapshotOverride={{ ...base, status: "unavailable" }}
        />
      </MemoryRouter>
    );
    expect(
      screen.getByText(/Achievement service unavailable/i)
    ).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <AchievementsPage
          snapshotOverride={{ ...base, status: "empty", achievements: [] }}
        />
      </MemoryRouter>
    );
    expect(
      screen.getByText(/No achievements configured yet/i)
    ).toBeInTheDocument();
  });
});

describe("Module 4 — Profile (/profile)", () => {
  it("renders session identity, validates edit form, supports cancel recovery, and reports honest save unavailability", async () => {
    renderWithAuth("/profile");

    expect(
      await screen.findByRole("heading", { level: 1, name: /^Profile$/i })
    ).toBeInTheDocument();

    const main = screen.getByRole("main");
    expect(within(main).getByText("Kabir Sharma")).toBeInTheDocument();
    expect(within(main).getByText("kabir@example.edu")).toBeInTheDocument();

    // Enter edit mode
    fireEvent.click(within(main).getByRole("button", { name: /^Edit profile$/i }));
    const githubInput = within(main).getByLabelText(/GitHub URL/i);
    fireEvent.change(githubInput, { target: { value: "not-a-valid-url" } });
    expect(within(main).getByText(/Unsaved changes in preview buffer/i)).toBeInTheDocument();

    // Validation blocks save
    fireEvent.click(within(main).getByRole("button", { name: /^Save changes$/i }));
    expect(
      await within(main).findByText(/Enter a valid GitHub URL/i)
    ).toBeInTheDocument();

    // Cancel restores baseline
    fireEvent.click(within(main).getByRole("button", { name: /^Cancel$/i }));
    expect(githubInput).toHaveValue("");

    // Valid edit + submit returns honest PUT /api/v1/profile unavailable state
    fireEvent.click(within(main).getByRole("button", { name: /^Edit profile$/i }));
    fireEvent.change(within(main).getByLabelText(/Institution/i), {
      target: { value: "NIT Surathkal" },
    });
    fireEvent.click(within(main).getByRole("button", { name: /^Save changes$/i }));
    expect(
      await within(main).findByText(
        /Profile changes cannot be saved permanently yet because PUT \/api\/v1\/profile/i
      )
    ).toBeInTheDocument();
  });

  it("handles loading, error, unavailable, and connected save success states", async () => {
    const onSave = vi.fn(async (data) => ({
      status: "saved" as const,
      message: "Profile saved cleanly.",
      profile: data,
    }));

    const baseProfile = buildInitialProfileData(AUTH_USER);
    const { rerender } = render(
      <MemoryRouter>
        <ProfilePage
          snapshotOverride={{ status: "loading", profile: null, completionLabel: null }}
        />
      </MemoryRouter>
    );
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");

    rerender(
      <MemoryRouter>
        <ProfilePage
          snapshotOverride={{
            status: "error",
            profile: null,
            completionLabel: null,
            errorMessage: "Profile endpoint error.",
          }}
        />
      </MemoryRouter>
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Profile endpoint error.");

    rerender(
      <MemoryRouter>
        <ProfilePage
          snapshotOverride={{
            status: "unavailable",
            profile: null,
            completionLabel: null,
          }}
        />
      </MemoryRouter>
    );
    expect(screen.getByText(/Profile unavailable/i)).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <ProfilePage
          snapshotOverride={{
            status: "ready",
            profile: baseProfile,
            completionLabel: "50% complete (demo)",
          }}
          onSaveOverride={onSave}
        />
      </MemoryRouter>
    );
    fireEvent.click(screen.getByRole("button", { name: /^Edit profile$/i }));
    fireEvent.click(screen.getByRole("button", { name: /^Save changes$/i }));
    await waitFor(() => expect(onSave).toHaveBeenCalledTimes(1));
    expect(screen.getByText(/Profile saved cleanly/i)).toBeInTheDocument();
  });
});

describe("Module 5 — Settings (/settings)", () => {
  it("supports section navigation, controlled inputs, unsaved changes, Security sign-out, and unavailable save", async () => {
    const signOutMock = vi.fn(async () => undefined);
    renderWithAuth("/settings", { signOut: signOutMock });

    expect(
      await screen.findByRole("heading", { level: 1, name: /^Settings$/i })
    ).toBeInTheDocument();

    const main = screen.getByRole("main");
    expect(within(main).getByText("kabir@example.edu")).toBeInTheDocument();

    // Appearance tab — live global theme switching (no outdated deferred copy)
    fireEvent.click(within(main).getByRole("tab", { name: /^Appearance$/i }));
    expect(within(main).getByText(/Active theme:/i)).toBeInTheDocument();
    expect(
      within(main).queryByText(/post-Milestone 9 visual refinement phase/i)
    ).not.toBeInTheDocument();
    expect(within(main).queryByText(/#F7F5EF/)).not.toBeInTheDocument();
    fireEvent.click(within(main).getByRole("radio", { name: /^Dark\s/i }));
    expect(document.documentElement.dataset.theme).toBe("dark");
    fireEvent.click(within(main).getByRole("radio", { name: /^Light\s/i }));
    expect(document.documentElement.dataset.theme).toBe("light");

    // Notifications tab -> toggle triggers unsaved state -> Save returns honest unavailable message
    fireEvent.click(within(main).getByRole("tab", { name: /^Notifications$/i }));
    const reminderToggle = within(main).getByRole("checkbox", {
      name: /Learning reminders/i,
    });
    expect(reminderToggle).not.toBeChecked();
    fireEvent.click(reminderToggle);
    expect(reminderToggle).toBeChecked();
    expect(
      within(main).getByText(/You have unsaved preference changes/i)
    ).toBeInTheDocument();

    fireEvent.click(
      within(main).getAllByRole("button", { name: /^Save preferences$/i })[0]
    );
    expect(
      await within(main).findByText(/Preference persistence is unavailable/i)
    ).toBeInTheDocument();

    // Privacy tab
    fireEvent.click(within(main).getByRole("tab", { name: /^Privacy$/i }));
    expect(
      within(main).getByLabelText(/Profile visibility preference/i)
    ).toBeInTheDocument();

    // Security tab -> delegates Sign Out cleanly
    fireEvent.click(within(main).getByRole("tab", { name: /^Security$/i }));
    fireEvent.click(within(main).getByRole("button", { name: /^Sign Out$/i }));
    await waitFor(() => expect(signOutMock).toHaveBeenCalledTimes(1));
  });

  it("handles loading, error, unavailable, and connected save success states", async () => {
    const base = getInitialSettingsSnapshot();
    const { rerender } = render(
      <MemoryRouter>
        <SettingsPage snapshotOverride={{ status: "loading", data: null }} />
      </MemoryRouter>
    );
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");

    rerender(
      <MemoryRouter>
        <SettingsPage
          snapshotOverride={{
            status: "error",
            data: null,
            errorMessage: "Settings API unreachable.",
          }}
        />
      </MemoryRouter>
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Settings API unreachable.");

    rerender(
      <MemoryRouter>
        <SettingsPage snapshotOverride={{ status: "unavailable", data: null }} />
      </MemoryRouter>
    );
    expect(screen.getByText(/Settings unavailable/i)).toBeInTheDocument();

    const onSave = vi.fn(async () => ({
      status: "saved" as const,
      message: "Preferences saved.",
    }));
    rerender(
      <MemoryRouter>
        <SettingsPage snapshotOverride={base} onSaveOverride={onSave} />
      </MemoryRouter>
    );
    fireEvent.click(screen.getByRole("tab", { name: /^Appearance$/i }));
    fireEvent.click(screen.getByRole("button", { name: /^Save preferences$/i }));
    await waitFor(() => expect(onSave).toHaveBeenCalledTimes(1));
    expect(screen.getByText(/Preferences saved/i)).toBeInTheDocument();
  });
});

describe("DevPreview & Production Protection for Supporting Pages", () => {
  it("renders all 5 supporting routes inside DevPreviewShell with zero storage writes", async () => {
    const setItemSpy =
      typeof window.localStorage?.setItem === "function"
        ? vi.spyOn(window.localStorage, "setItem")
        : null;

    const previewPaths: readonly [string, RegExp][] = [
      ["/roadmap/ms-discover-baseline", /Establish Core Skill Inventory/i],
      ["/progress", /^Progress$/i],
      ["/achievements", /^Achievements$/i],
      ["/profile", /^Profile$/i],
      ["/settings", /^Settings$/i],
    ];

    for (const [entry, headingRegex] of previewPaths) {
      const { unmount } = render(
        <MemoryRouter initialEntries={[entry]}>
          <Routes>
            <Route path="/roadmap/*" element={<DevPreviewShell />} />
            <Route path="/progress" element={<DevPreviewShell />} />
            <Route path="/achievements" element={<DevPreviewShell />} />
            <Route path="/profile" element={<DevPreviewShell />} />
            <Route path="/settings" element={<DevPreviewShell />} />
          </Routes>
        </MemoryRouter>
      );
      expect(
        await screen.findByRole("heading", { level: 1, name: headingRegex })
      ).toBeInTheDocument();
      expect(
        screen.getByText(/PREVIEW MODE — NOT AUTHENTICATED/i)
      ).toBeInTheDocument();
      unmount();
    }

    if (setItemSpy) expect(setItemSpy).not.toHaveBeenCalled();
  });

  it("redirects unauthenticated visitors on nested and direct supporting routes to /login", async () => {
    const protectedRoutes = [
      "/roadmap",
      "/roadmap/ms-develop-python",
      "/progress",
      "/achievements",
      "/profile",
      "/settings",
    ];

    for (const path of protectedRoutes) {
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
