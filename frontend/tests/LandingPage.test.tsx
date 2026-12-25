import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DashboardShell } from "../src/features/dashboard/DashboardShell";
import { LandingPage } from "../src/features/landing/LandingPage";
import { CinematicIntroSection } from "../src/features/landing/components/CinematicIntroSection";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("ASCENDARY LandingPage", () => {
  it("renders ASCENDARY branding without SkillBridge AI text", () => {
    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    );

    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Know what you know/i
    );
    expect(document.body.textContent).not.toMatch(/SkillBridge/i);
  });

  it("places CinematicIntroSection after HeroSection and LearningComparisonSection between Challenge and Method", () => {
    const { container } = render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    );

    const sections = Array.from(container.querySelectorAll("main > section"));
    expect(sections[0]).toHaveAttribute("id", "top");
    expect(sections[1]).toHaveAttribute("id", "story");
    expect(sections[2]).toHaveAttribute("id", "approach");
    expect(sections[3]).toHaveAttribute("id", "compare");
    expect(sections[4]).toHaveAttribute("id", "method");
    expect(sections[5]).toHaveAttribute("id", "domains");
    expect(sections[6]).toHaveAttribute("id", "get-started");
  });

  it("initializes LearningComparisonSection on WITHOUT ASCENDARY and supports keyboard slider updates", () => {
    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    );

    const slider = screen.getByRole("slider", {
      name: /Compare learning without ASCENDARY and with ASCENDARY/i,
    });
    expect(slider).toHaveAttribute("aria-valuenow", "0");
    expect(screen.getByTestId("compare-with")).toHaveStyle({
      clipPath: "inset(0 100.00% 0 0)",
    });

    fireEvent.keyDown(slider, { key: "ArrowRight", shiftKey: true });
    expect(slider).toHaveAttribute("aria-valuenow", "10");

    fireEvent.keyDown(slider, { key: "End" });
    expect(slider).toHaveAttribute("aria-valuenow", "100");
    expect(screen.getByTestId("compare-with")).toHaveStyle({
      clipPath: "inset(0 0.00% 0 0)",
    });

    fireEvent.keyDown(slider, { key: "Home" });
    expect(slider).toHaveAttribute("aria-valuenow", "0");
  });

  it("renders the four brand philosophy stages and initial domains", () => {
    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    );

    for (const stage of ["Discover", "Develop", "Demonstrate", "Rise"]) {
      expect(
        screen.getByRole("heading", { level: 3, name: stage })
      ).toBeInTheDocument();
    }

    for (const domain of [
      "Python",
      "Data Structures & Algorithms",
      "DBMS",
      "SQL",
    ]) {
      expect(
        screen.getByRole("heading", { level: 3, name: domain })
      ).toBeInTheDocument();
    }
  });

  it("marks decorative network canvas aria-hidden and cleans up listeners", () => {
    const cancelSpy = vi.spyOn(window, "cancelAnimationFrame");
    const { unmount, container } = render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    );

    const network = container.querySelector(".sb-network");
    expect(network).toHaveAttribute("aria-hidden", "true");
    unmount();
    expect(cancelSpy).toHaveBeenCalled();
  });
});

describe("CinematicIntroSection", () => {
  it("renders muted, playsInline, control-free video inside a locally sticky stage with no progress bar and cleans up listeners", () => {
    const removeSpy = vi.spyOn(window, "removeEventListener");
    const { container, unmount } = render(<CinematicIntroSection />);

    expect(container.querySelector(".sb-cinematic__sticky")).toBeInTheDocument();
    expect(container.querySelector(".sb-cinematic__track")).not.toBeInTheDocument();
    expect(container.querySelector(".sb-cinematic__bar")).not.toBeInTheDocument();

    const video = container.querySelector("video") as HTMLVideoElement;
    expect(video).toBeInTheDocument();
    expect(video.muted).toBe(true);
    expect(video.playsInline).toBe(true);
    expect(video.controls).toBe(false);
    expect(video).toHaveAttribute("poster", "/assets/video/ascendary-intro-opening.webp");

    unmount();
    expect(removeSpy).toHaveBeenCalledWith("scroll", expect.any(Function));
  });

  it("renders accessible static fallback chapters when prefers-reduced-motion is enabled", () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("prefers-reduced-motion"),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })) as unknown as typeof window.matchMedia;

    const { container } = render(<CinematicIntroSection />);
    expect(container.querySelector("video")).not.toBeInTheDocument();
    expect(screen.getByText("Discover")).toBeInTheDocument();
    expect(screen.getByText("Rise")).toBeInTheDocument();

    window.matchMedia = originalMatchMedia;
  });
});

describe("ASCENDARY DashboardShell", () => {
  it("renders the light-first workspace shell without fabricated backend data", () => {
    render(
      <MemoryRouter>
        <DashboardShell />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /ASCENDARY Student Readiness Workspace/i,
      })
    ).toBeInTheDocument();
  });
});
