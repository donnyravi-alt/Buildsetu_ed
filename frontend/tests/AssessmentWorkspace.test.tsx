import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppRoutes } from "../src/app/App";
import { CodeEditor } from "../src/features/assessments/components/CodeEditor";
import { ExecutionFeedback } from "../src/features/assessments/components/ExecutionFeedback";
import { LanguageSelector } from "../src/features/assessments/components/LanguageSelector";
import { SubmissionControls } from "../src/features/assessments/components/SubmissionControls";
import { AssessmentOverviewPage } from "../src/features/assessments/pages/AssessmentOverviewPage";
import { AssessmentResultsPage } from "../src/features/assessments/pages/AssessmentResultsPage";
import { AssessmentWorkspacePage } from "../src/features/assessments/pages/AssessmentWorkspacePage";
import { DevPreviewShell } from "../src/features/dev-preview/DevPreviewShell";
import {
  ILLUSTRATIVE_ASSESSMENTS,
  ILLUSTRATIVE_DEMO_RESULT_FIXTURE,
  ILLUSTRATIVE_EXECUTION_FEEDBACK_SAMPLES,
} from "../src/services/assessmentFixtures";
import { createAuthService } from "../src/services/authService";
import type {
  AssessmentLanguageId,
  ExecutionFeedbackStatus,
} from "../src/types/assessment";
import type { AuthenticatedUser, AuthService } from "../src/types/auth";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const AUTH_USER: AuthenticatedUser = {
  id: "usr_m6",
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

function renderWithAuth(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <AppRoutes authService={createAuthenticatedStub()} />
    </MemoryRouter>
  );
}

describe("Assessment Overview Page", () => {
  it("renders heading, illustrative disclosure, navigation links, and configurable categories", async () => {
    renderWithAuth("/assessments");

    expect(
      await screen.findByRole("heading", { level: 1, name: /^Assessments$/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Illustrative sample data:/i)).toBeInTheDocument();
    const main = screen.getByRole("main");
    expect(within(main).getByRole("link", { name: /^Dashboard$/i })).toHaveAttribute(
      "href",
      "/dashboard"
    );
    expect(within(main).getByRole("link", { name: /Learning Workspace/i })).toHaveAttribute(
      "href",
      "/learning"
    );

    const categoryGroup = screen.getByRole("group", {
      name: /Filter assessments by category/i,
    });
    expect(
      within(categoryGroup).getByRole("button", { name: /Programming/i })
    ).toBeInTheDocument();
    expect(
      within(categoryGroup).getByRole("button", {
        name: /Data Structures and Algorithms/i,
      })
    ).toBeInTheDocument();
    expect(
      within(categoryGroup).getByRole("button", { name: /Database Management/i })
    ).toBeInTheDocument();
    expect(
      within(categoryGroup).getByRole("button", { name: /SQL/i })
    ).toBeInTheDocument();
    expect(
      within(categoryGroup).getByRole("button", {
        name: /General Technical Knowledge/i,
      })
    ).toBeInTheDocument();
  });

  it("supports search, category, difficulty, and availability filtering with empty recovery", async () => {
    renderWithAuth("/assessments");
    await screen.findByRole("heading", { level: 1, name: /^Assessments$/i });

    const searchInput = screen.getByRole("searchbox", {
      name: /Search assessments/i,
    });
    fireEvent.change(searchInput, { target: { value: "Joins" } });
    expect(
      screen.getByRole("link", { name: /SQL Joins & Grouping Practical/i })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", {
        name: /Python Functions & Edge-Case Verification/i,
      })
    ).not.toBeInTheDocument();

    // Filter combination with no matches -> empty state + clear recovery
    fireEvent.change(screen.getByLabelText(/Filter by difficulty/i), {
      target: { value: "advanced" },
    });
    expect(screen.getByText(/No matching assessments found/i)).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole("button", { name: /Clear filters/i })[0]);
    expect(
      screen.getByRole("link", {
        name: /Python Functions & Edge-Case Verification/i,
      })
    ).toBeInTheDocument();

    // Category + availability filtering
    fireEvent.click(
      within(
        screen.getByRole("group", { name: /Filter assessments by category/i })
      ).getByRole("button", { name: /Database Management/i })
    );
    expect(
      screen.getByRole("link", { name: /DBMS Normalization & Keys Review/i })
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Filter by availability/i), {
      target: { value: "available" },
    });
    expect(screen.getByText(/No matching assessments found/i)).toBeInTheDocument();
  });

  it("renders loading, error, empty, and no-available states cleanly", () => {
    const onRetry = vi.fn();
    const { rerender } = render(
      <MemoryRouter>
        <AssessmentOverviewPage state={{ status: "loading", assessments: [] }} />
      </MemoryRouter>
    );
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");

    rerender(
      <MemoryRouter>
        <AssessmentOverviewPage
          state={{
            status: "error",
            assessments: [],
            errorMessage: "Catalog API unreachable.",
          }}
          onRetry={onRetry}
        />
      </MemoryRouter>
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Catalog API unreachable.");
    fireEvent.click(screen.getByRole("button", { name: /Try again/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);

    rerender(
      <MemoryRouter>
        <AssessmentOverviewPage state={{ status: "empty", assessments: [] }} />
      </MemoryRouter>
    );
    expect(screen.getByText(/No assessments published yet/i)).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <AssessmentOverviewPage
          state={{
            status: "ready",
            assessments: ILLUSTRATIVE_ASSESSMENTS.filter(
              (item) => item.availability !== "available"
            ),
          }}
        />
      </MemoryRouter>
    );
    expect(
      screen.getByText(/No assessments are currently open for live workspace preview/i)
    ).toBeInTheDocument();
  });
});

describe("Assessment Details & Not-Found Routes", () => {
  it("renders full details for available, upcoming, and unavailable assessments honestly", async () => {
    const { unmount } = renderWithAuth("/assessments/py-functions-check");
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /Python Functions & Edge-Case Verification/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Preview flow available · no backend attempt created/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Open Workspace \(Preview\)/i })
    ).toHaveAttribute("href", "/assessments/py-functions-check/workspace");
    expect(
      screen.getByText(/POST \/api\/v1\/submissions/i)
    ).toBeInTheDocument();
    unmount();

    const u2 = renderWithAuth("/assessments/dsa-arrays-diagnostic");
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /Arrays, Hashing & Complexity Check/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/^Upcoming assessment$/i)).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /Open Workspace \(Preview\)/i })
    ).not.toBeInTheDocument();
    u2.unmount();

    renderWithAuth("/assessments/dbms-normalization-review");
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /DBMS Normalization & Keys Review/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/^Currently unavailable$/i)).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /Open Workspace \(Preview\)/i })
    ).not.toBeInTheDocument();
  });

  it("handles invalid assessment routes and upcoming workspace safely", async () => {
    const { unmount } = renderWithAuth("/assessments/invalid-id");
    expect(await screen.findByText(/Assessment not found/i)).toBeInTheDocument();
    unmount();

    const u2 = renderWithAuth("/assessments/invalid-id/workspace");
    expect(await screen.findByText(/Assessment not found/i)).toBeInTheDocument();
    u2.unmount();

    const u3 = renderWithAuth("/assessments/dsa-arrays-diagnostic/workspace");
    expect(
      await screen.findByText(/Workspace not yet available/i)
    ).toBeInTheDocument();
    u3.unmount();

    renderWithAuth("/assessments/a/b/c/unknown");
    expect(
      await screen.findByText(/Assessment page not found/i)
    ).toBeInTheDocument();
  });
});

describe("Assessment Workspace Interactions & Honest Boundaries", () => {
  it("supports problem navigation, SQL table rendering, instructions toggle, and sample test cases without exposing hidden tests", async () => {
    // Structural check: fixtures contain hiddenTestCount only, never hidden test arrays
    for (const assessment of ILLUSTRATIVE_ASSESSMENTS) {
      for (const prob of assessment.problems) {
        expect("hiddenTestCases" in prob).toBe(false);
        expect(typeof prob.hiddenTestCount).toBe("number");
      }
    }

    renderWithAuth("/assessments/sql-joins-practical/workspace");
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /SQL Joins & Grouping Practical/i,
      })
    ).toBeInTheDocument();

    // Schema table rendered
    expect(screen.getByText(/Table: students/i)).toBeInTheDocument();
    expect(screen.getByText(/Hidden test cases \(3\)/i)).toBeInTheDocument();

    // Collapsible instructions toggle
    const instrBtn = screen.getByRole("button", { name: /Instructions/i });
    expect(instrBtn).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(instrBtn);
    expect(instrBtn).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("region", { name: /Assessment instructions/i })
    ).toBeInTheDocument();

    // Navigate to problem 2
    fireEvent.click(screen.getByRole("button", { name: /Next problem/i }));
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Topics With At Least Three Attempts/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/Table: topic_attempts/i)).toBeInTheDocument();

    // Toggle sample test-case panel collapse/expand
    const testCaseRegion = screen.getByRole("region", { name: /Test cases/i });
    const collapseBtn = within(testCaseRegion).getByRole("button", { name: /Collapse/i });
    fireEvent.click(collapseBtn);
    expect(within(testCaseRegion).queryByRole("tablist")).not.toBeInTheDocument();
    fireEvent.click(within(testCaseRegion).getByRole("button", { name: /Expand/i }));
    expect(within(testCaseRegion).getByRole("tablist")).toBeInTheDocument();
  });

  it("keeps Run Code and Submit Assessment disabled with honest unavailable states in default mode", async () => {
    const setItemSpy =
      typeof window.localStorage?.setItem === "function"
        ? vi.spyOn(window.localStorage, "setItem")
        : null;
    const sessionSetItemSpy =
      typeof window.sessionStorage?.setItem === "function"
        ? vi.spyOn(window.sessionStorage, "setItem")
        : null;

    renderWithAuth("/assessments/py-functions-check/workspace");
    expect(
      await screen.findByRole("heading", {
        level: 2,
        name: /Safe Arithmetic Mean/i,
      })
    ).toBeInTheDocument();

    expect(screen.getByRole("button", { name: /Run Code/i })).toBeDisabled();
    expect(
      screen.getByRole("button", { name: /Submit Assessment/i })
    ).toBeDisabled();
    expect(
      screen.getByText(/Execution backend not connected/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Final submission is unavailable until/i)
    ).toBeInTheDocument();

    // Sample test case tab switching
    fireEvent.click(screen.getByRole("tab", { name: "Sample 2" }));
    expect(
      screen.getByText(/Empty list boundary condition/i)
    ).toBeInTheDocument();

    // Zero browser storage persistence
    if (setItemSpy) expect(setItemSpy).not.toHaveBeenCalled();
    if (sessionSetItemSpy) expect(sessionSetItemSpy).not.toHaveBeenCalled();
  });

  it("supports CodeEditor editing, Tab indent, reset, clear, unavailable state, and LanguageSelector switching", () => {
    let current = "def solve():\n    return 1\n";
    let lang: AssessmentLanguageId = "python";
    const onChange = vi.fn((next: string) => {
      current = next;
    });
    const onLang = vi.fn((next: AssessmentLanguageId) => {
      lang = next;
    });

    const { rerender } = render(
      <CodeEditor
        value={current}
        onChange={onChange}
        language={lang}
        supportedLanguages={["python", "sql"]}
        onLanguageChange={onLang}
        starterCode={"def solve():\n    return 1\n"}
      />
    );

    const textarea = screen.getByLabelText(/Solution code editor/i);
    fireEvent.change(textarea, { target: { value: "return 42" } });
    expect(onChange).toHaveBeenCalledWith("return 42");

    // Re-render with updated value to test reset & clear & Tab
    rerender(
      <CodeEditor
        value="return 42"
        onChange={onChange}
        language={lang}
        supportedLanguages={["python", "sql"]}
        onLanguageChange={onLang}
        starterCode={"def solve():\n    return 1\n"}
      />
    );
    fireEvent.keyDown(screen.getByLabelText(/Solution code editor/i), {
      key: "Tab",
    });
    expect(onChange).toHaveBeenCalled();

    fireEvent.click(
      screen.getByRole("button", { name: /Reset code to starter template/i })
    );
    expect(onChange).toHaveBeenCalledWith("def solve():\n    return 1\n");

    fireEvent.click(screen.getByRole("button", { name: /Clear code editor/i }));
    expect(onChange).toHaveBeenCalledWith("");

    fireEvent.change(screen.getByLabelText(/Select programming language/i), {
      target: { value: "sql" },
    });
    expect(onLang).toHaveBeenCalledWith("sql");

    // Unavailable state
    rerender(
      <CodeEditor
        value=""
        onChange={onChange}
        language="python"
        supportedLanguages={[]}
        onLanguageChange={onLang}
        starterCode=""
        unavailableMessage="Editor disabled for MCQ problem."
      />
    );
    expect(screen.getByText(/Editor disabled for MCQ problem/i)).toBeInTheDocument();

    // Standalone LanguageSelector empty languages
    rerender(
      <LanguageSelector
        languages={[]}
        selectedLanguage="python"
        onChange={onLang}
      />
    );
    expect(screen.getByText(/No language required/i)).toBeInTheDocument();
  });

  it("renders all 8 ExecutionFeedback states clearly", () => {
    const statuses: ExecutionFeedbackStatus[] = [
      "passed",
      "failed",
      "compilation_error",
      "runtime_error",
      "time_limit_exceeded",
      "memory_limit_exceeded",
      "execution_unavailable",
      "pending_execution",
    ];

    for (const status of statuses) {
      const sample = ILLUSTRATIVE_EXECUTION_FEEDBACK_SAMPLES[status];
      const { unmount } = render(<ExecutionFeedback feedback={sample} />);
      expect(screen.getByText(sample.title)).toBeInTheDocument();
      unmount();
    }
  });

  it("supports confirmation flow and error handling when an execution backend override is provided", async () => {
    const onRun = vi.fn(async () => ILLUSTRATIVE_EXECUTION_FEEDBACK_SAMPLES.passed);
    const onSubmit = vi.fn(async () => ({
      status: "submitted_pending" as const,
      message: "Queued for deterministic grading.",
      jobId: "job_test_01",
    }));

    render(
      <MemoryRouter initialEntries={["/assessments/py-functions-check/workspace"]}>
        <Routes>
          <Route
            path="/assessments/:assessmentId/workspace"
            element={
              <AssessmentWorkspacePage
                executionConnected
                onRunCodeOverride={onRun}
                onSubmitOverride={onSubmit}
              />
            }
          />
        </Routes>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /Run Code/i }));
    await waitFor(() => expect(onRun).toHaveBeenCalledTimes(1));
    expect(
      await screen.findByText(/All sample checks passed \(demo\)/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Submit Assessment/i }));
    expect(
      screen.getByRole("region", { name: /Confirm assessment submission/i })
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Cancel/i }));
    expect(onSubmit).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: /Submit Assessment/i }));
    fireEvent.click(screen.getByRole("button", { name: /Confirm submission/i }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(screen.getByText(/job_test_01/i)).toBeInTheDocument();

    // Direct SubmissionControls error state display check
    render(
      <SubmissionControls
        executionConnected
        submissionState={{
          status: "error",
          message: "Submission failed due to timeout.",
        }}
        onRunCode={vi.fn()}
        onConfirmSubmit={vi.fn()}
      />
    );
    expect(screen.getByText(/Submission failed due to timeout/i)).toBeInTheDocument();
  });
});

describe("Assessment Results Page & All 5 States", () => {
  it("shows honest no_results and results_unavailable by default without fabricating scores", async () => {
    const { unmount } = renderWithAuth("/assessments/py-functions-check/results");
    expect(
      await screen.findByRole("heading", {
        level: 2,
        name: /No evaluation results yet/i,
      })
    ).toBeInTheDocument();
    expect(screen.queryByText(/75 \/ 100/)).not.toBeInTheDocument();
    unmount();

    renderWithAuth("/assessments/dsa-arrays-diagnostic/results");
    expect(
      await screen.findByRole("heading", {
        level: 2,
        name: /Results unavailable/i,
      })
    ).toBeInTheDocument();
  });

  it("renders available (illustrative demo), pending, and failed result states", () => {
    const { rerender } = render(
      <MemoryRouter initialEntries={["/assessments/py-functions-check/results"]}>
        <Routes>
          <Route
            path="/assessments/:assessmentId/results"
            element={
              <AssessmentResultsPage
                resultOverride={ILLUSTRATIVE_DEMO_RESULT_FIXTURE}
              />
            }
          />
        </Routes>
      </MemoryRouter>
    );
    expect(
      screen.getByText(/Illustrative demonstration data:/i)
    ).toBeInTheDocument();
    expect(screen.getByText("75 / 100")).toBeInTheDocument();
    expect(screen.getByText("3 / 4")).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: /Review Debugging Boundary & Edge Cases/i,
      })
    ).toHaveAttribute(
      "href",
      "/learning/python/py-foundations/debugging-edge-cases"
    );

    rerender(
      <MemoryRouter initialEntries={["/assessments/py-functions-check/results"]}>
        <Routes>
          <Route
            path="/assessments/:assessmentId/results"
            element={
              <AssessmentResultsPage
                resultOverride={{
                  assessmentId: "py-functions-check",
                  assessmentTitle: "Python Functions & Edge-Case Verification",
                  state: "evaluation_pending",
                  submissionDate: "2026-12-25",
                  evaluationStatusLabel: "Queued",
                  isIllustrative: true,
                }}
              />
            }
          />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText(/Evaluation in progress/i)).toBeInTheDocument();

    rerender(
      <MemoryRouter initialEntries={["/assessments/py-functions-check/results"]}>
        <Routes>
          <Route
            path="/assessments/:assessmentId/results"
            element={
              <AssessmentResultsPage
                resultOverride={{
                  assessmentId: "py-functions-check",
                  assessmentTitle: "Python Functions & Edge-Case Verification",
                  state: "evaluation_failed",
                  submissionDate: "2026-12-25",
                  evaluationStatusLabel: "Failed",
                  isIllustrative: true,
                  errorDetail: "Worker lease expired.",
                }}
              />
            }
          />
        </Routes>
      </MemoryRouter>
    );
    expect(
      screen.getByRole("alert")
    ).toHaveTextContent(/Worker lease expired/i);
  });
});

describe("DevPreview Routing & Production Auth Protection for Nested Assessments", () => {
  it("renders nested assessment routes inside DevPreviewShell without fake sessions", async () => {
    render(
      <MemoryRouter initialEntries={["/assessments/py-functions-check/workspace"]}>
        <Routes>
          <Route path="/assessments/*" element={<DevPreviewShell />} />
        </Routes>
      </MemoryRouter>
    );

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /Python Functions & Edge-Case Verification/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/PREVIEW MODE — NOT AUTHENTICATED/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Sign Out/i })
    ).not.toBeInTheDocument();
  });

  it("redirects unauthenticated visitors on nested assessment routes to /login", async () => {
    const nestedPaths = [
      "/assessments/py-functions-check",
      "/assessments/py-functions-check/workspace",
      "/assessments/sql-joins-practical/results",
    ];
    for (const path of nestedPaths) {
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
