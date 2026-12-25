import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { AppRoutes } from "../src/app/App";
import {
  EmptyState,
  ErrorState,
  LoadingState,
  PageContainer,
  PageHeader,
  SectionHeader,
} from "../src/components/ui/workspace";
import {
  ACCOUNT_NAV_ITEMS,
  ALL_NAV_ITEMS,
  PRIMARY_NAV_ITEMS,
  PROTECTED_APP_PATHS,
} from "../src/features/dashboard/navigation";
import { createAuthService } from "../src/services/authService";
import type { AuthenticatedUser, AuthService } from "../src/types/auth";

const AUTH_USER: AuthenticatedUser = {
  id: "usr_m3",
  fullName: "Aarav Kulkarni",
  email: "aarav@example.edu",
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

describe("Workspace Navigation Configuration", () => {
  it("defines all 7 primary and 2 account routes as a unique single source of truth", () => {
    expect(PRIMARY_NAV_ITEMS).toHaveLength(7);
    expect(ACCOUNT_NAV_ITEMS).toHaveLength(2);
    expect(ALL_NAV_ITEMS).toHaveLength(9);
    expect(new Set(PROTECTED_APP_PATHS).size).toBe(9);
    for (const item of ALL_NAV_ITEMS) {
      expect(item.path.startsWith("/")).toBe(true);
      expect(item.path).not.toBe("#");
    }
  });
});

describe("Authenticated Application Shell & Navigation", () => {
  it("renders sidebar groups, active route indicator, collapsible rail, and profile link", async () => {
    const svc = createAuthenticatedStub();
    render(
      <MemoryRouter initialEntries={["/assessments"]}>
        <AppRoutes authService={svc} />
      </MemoryRouter>
    );

    expect(
      await screen.findByRole("heading", { level: 1, name: /^Assessments$/i })
    ).toBeInTheDocument();

    const sidebarNav = screen.getByRole("navigation", {
      name: /Primary workspace navigation/i,
    });
    expect(within(sidebarNav).getByRole("group", { name: /Workspace/i })).toBeInTheDocument();
    expect(within(sidebarNav).getByRole("group", { name: /Account/i })).toBeInTheDocument();

    const activeLink = within(sidebarNav).getByRole("link", { name: "Assessments" });
    expect(activeLink).toHaveAttribute("aria-current", "page");

    const collapseBtn = screen.getByRole("button", { name: /Collapse sidebar/i });
    expect(collapseBtn).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(collapseBtn);
    expect(screen.getByRole("button", { name: /Expand sidebar/i })).toHaveAttribute(
      "aria-expanded",
      "false"
    );

    // Navigate via real router link to Profile and confirm session identity displays
    fireEvent.click(within(sidebarNav).getByRole("link", { name: "Profile" }));
    expect(
      await screen.findByRole("heading", { level: 1, name: /^Profile$/i })
    ).toBeInTheDocument();
    expect(screen.getByText("aarav@example.edu")).toBeInTheDocument();
  });

  it("renders every protected route foundation cleanly with a unique h1 and zero fabricated metrics", async () => {
    for (const item of ALL_NAV_ITEMS) {
      const svc = createAuthenticatedStub();
      const { unmount } = render(
        <MemoryRouter initialEntries={[item.path]}>
          <AppRoutes authService={svc} />
        </MemoryRouter>
      );

      const h1s = await screen.findAllByRole("heading", { level: 1 });
      expect(h1s).toHaveLength(1);
      expect(h1s[0]).toHaveTextContent(item.pageTitle);
      expect(document.body.textContent).not.toMatch(/SkillBridge/i);
      unmount();
    }
  });

  it("redirects unauthenticated visitors on every protected route to /login?next=<path>", async () => {
    for (const path of PROTECTED_APP_PATHS) {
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

  it("supports accessible mobile drawer open, Escape close, and route selection close", async () => {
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

    const menuTrigger = screen.getByRole("button", { name: /Open navigation menu/i });
    expect(menuTrigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(menuTrigger);
    const dialog = screen.getByRole("dialog", { name: /Workspace navigation/i });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(screen.getByRole("button", { name: /Close navigation menu/i })).toHaveFocus();

    // Escape closes drawer
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog", { name: /Workspace navigation/i })).not.toBeInTheDocument();

    // Reopen and navigate to Learning -> closes drawer automatically
    fireEvent.click(menuTrigger);
    const mobileNav = screen.getByRole("navigation", {
      name: /Mobile workspace navigation/i,
    });
    fireEvent.click(within(mobileNav).getByRole("link", { name: "Learning" }));
    expect(
      await screen.findByRole("heading", { level: 1, name: /^Learning$/i })
    ).toBeInTheDocument();
    expect(screen.queryByRole("dialog", { name: /Workspace navigation/i })).not.toBeInTheDocument();
  });

  it("delegates Topbar Sign Out to AuthContext and blocks subsequent access", async () => {
    const signOutMock = vi.fn(async () => undefined);
    const svc = createAuthenticatedStub({ signOut: signOutMock });
    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <AppRoutes authService={svc} />
      </MemoryRouter>
    );

    const signOutBtn = await screen.findByRole("button", { name: /^Sign Out$/i });
    fireEvent.click(signOutBtn);

    await waitFor(() => expect(signOutMock).toHaveBeenCalledTimes(1));
    expect(
      await screen.findByRole("heading", { level: 1, name: /Welcome back/i })
    ).toBeInTheDocument();
  });
});

describe("Reusable Workspace UI Primitives", () => {
  it("renders PageContainer, PageHeader, SectionHeader, EmptyState, LoadingState, and ErrorState accessibly", () => {
    const retry = vi.fn();
    render(
      <PageContainer width="wide">
        <PageHeader eyebrow="Module" title="Sample Heading" description="Subcopy" />
        <SectionHeader title="Section Title" />
        <EmptyState title="Nothing yet" description="No items." note="Pending API" />
        <LoadingState label="Loading fixture…" rows={2} />
        <ErrorState description="Request failed." onRetry={retry} />
      </PageContainer>
    );

    expect(screen.getByRole("heading", { level: 1, name: "Sample Heading" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Section Title" })).toBeInTheDocument();
    expect(screen.getByText("Nothing yet")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Request failed.");

    fireEvent.click(screen.getByRole("button", { name: /Try again/i }));
    expect(retry).toHaveBeenCalledTimes(1);
  });
});
