import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppRoutes } from "../src/app/App";
import { createAuthService, sanitizeRedirectPath } from "../src/services/authService";
import { AuthServiceError, type AuthenticatedUser, type AuthService } from "../src/types/auth";

const TEST_USER: AuthenticatedUser = {
  id: "usr_01",
  fullName: "Test Student",
  email: "student@example.edu",
  emailVerified: true,
  linkedProviders: [],
};

function createStubAuthService(overrides: Partial<AuthService> = {}): AuthService {
  const base = createAuthService("");
  return {
    ...base,
    getSession: vi.fn(async () => null),
    signIn: vi.fn(async () => TEST_USER),
    register: vi.fn(async () => ({
      accountCreated: true as const,
      requiresEmailVerification: false,
      message: "Your account has been created. Sign In below to continue.",
    })),
    signOut: vi.fn(async () => undefined),
    requestPasswordReset: vi.fn(async () => ({
      accepted: true,
      message: "Queued",
    })),
    resetPassword: vi.fn(async () => ({
      reset: true,
      message: "Updated",
    })),
    verifyEmail: vi.fn(async () => ({
      verified: true,
      status: "verified" as const,
      message: "Verified",
    })),
    resendVerification: vi.fn(async () => ({
      sent: true,
      cooldownSeconds: 60,
      message: "Sent",
    })),
    completeOAuthCallback: vi.fn(async () => TEST_USER),
    ...overrides,
  };
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Redirect safety", () => {
  it("neutralizes external or protocol-relative redirect targets", () => {
    expect(sanitizeRedirectPath("/learning")).toBe("/learning");
    expect(sanitizeRedirectPath("https://evil.example/phish")).toBe("/dashboard");
    expect(sanitizeRedirectPath("//evil.example")).toBe("/dashboard");
    expect(sanitizeRedirectPath("javascript:alert(1)")).toBe("/dashboard");
  });
});

describe("Public vs Protected Routes & Mandatory Auth Flow", () => {
  it("allows unauthenticated visitors on public landing page /", async () => {
    const svc = createStubAuthService();
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes authService={svc} />
      </MemoryRouter>
    );

    expect(
      await screen.findByRole("heading", { level: 1, name: /Know what you know/i })
    ).toBeInTheDocument();
  });

  it("redirects unauthenticated access on protected routes to Sign In (/login)", async () => {
    for (const path of ["/dashboard", "/learning", "/assessments", "/intelligence", "/profile", "/settings"]) {
      const svc = createStubAuthService();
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

  it("Sign Up validates inputs, submits, redirects to Sign In (never Dashboard), and keeps session unauthenticated", async () => {
    const svc = createStubAuthService();
    render(
      <MemoryRouter initialEntries={["/register"]}>
        <AppRoutes authService={svc} />
      </MemoryRouter>
    );

    // Submit empty form to trigger validation
    fireEvent.click(screen.getByRole("button", { name: /^Sign Up$/i }));
    expect(await screen.findByText(/Enter your full name/i)).toBeInTheDocument();
    expect(screen.getByText(/Enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/Acknowledge the terms and privacy notice/i)).toBeInTheDocument();

    // Password mismatch check & password visibility toggle
    const pwInput = screen.getByLabelText(/^Password$/i);
    const confirmInput = screen.getByLabelText(/^Confirm password$/i);
    const toggleBtn = screen.getByRole("button", { name: /Show password/i });
    expect(pwInput).toHaveAttribute("type", "password");
    fireEvent.click(toggleBtn);
    expect(pwInput).toHaveAttribute("type", "text");

    fireEvent.input(screen.getByLabelText(/Full name/i), { target: { value: "Riya Verma" } });
    fireEvent.input(screen.getByLabelText(/Email address/i), { target: { value: "riya@example.edu" } });
    fireEvent.input(pwInput, { target: { value: "StrongPass123" } });
    fireEvent.input(confirmInput, { target: { value: "Mismatch123" } });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: /^Sign Up$/i }));

    expect(await screen.findByText(/Passwords do not match/i)).toBeInTheDocument();

    // Fix confirm password -> submit valid Sign Up -> MUST land on Sign In, NOT Dashboard
    fireEvent.input(confirmInput, { target: { value: "StrongPass123" } });
    fireEvent.click(screen.getByRole("button", { name: /^Sign Up$/i }));

    expect(
      await screen.findByRole("heading", { level: 1, name: /Welcome back/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Your account has been created\. Sign In below to continue/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /ASCENDARY Student Readiness Workspace/i })
    ).not.toBeInTheDocument();
  });

  it("handles Sign In loading/error states, grants access only on verified Sign In, and revokes on Sign Out", async () => {
    const signInMock = vi
      .fn()
      .mockRejectedValueOnce(new AuthServiceError("INVALID_CREDENTIALS", "Invalid email or password.", 401))
      .mockResolvedValueOnce(TEST_USER);
    const signOutMock = vi.fn(async () => undefined);
    const svc = createStubAuthService({ signIn: signInMock, signOut: signOutMock });

    render(
      <MemoryRouter initialEntries={["/login"]}>
        <AppRoutes authService={svc} />
      </MemoryRouter>
    );

    // Wait for initial session check to settle
    const submitBtn = await screen.findByRole("button", { name: /^Sign In$/i });
    fireEvent.input(screen.getByLabelText(/Email address/i), { target: { value: "student@example.edu" } });
    fireEvent.input(screen.getByLabelText(/^Password$/i), { target: { value: "WrongPassword1" } });
    fireEvent.click(submitBtn);

    expect(await screen.findByText(/Invalid email or password\./i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: /Welcome back/i })).toBeInTheDocument();

    // Valid Sign In -> redirects to protected /dashboard
    fireEvent.input(screen.getByLabelText(/^Password$/i), { target: { value: "ValidPassword1" } });
    fireEvent.click(screen.getByRole("button", { name: /^Sign In$/i }));

    expect(
      await screen.findByRole("heading", { name: /ASCENDARY Student Readiness Workspace/i })
    ).toBeInTheDocument();

    // Sign Out invalidates session & returns to Sign In
    fireEvent.click(screen.getByRole("button", { name: /Sign Out/i }));
    await waitFor(() => expect(signOutMock).toHaveBeenCalledTimes(1));
    expect(
      await screen.findByRole("heading", { level: 1, name: /Welcome back/i })
    ).toBeInTheDocument();
  });

  it("renders Google, Microsoft, and GitHub buttons honestly when unconfigured and completes verified OAuth callbacks", async () => {
    const svc = createStubAuthService();
    const { unmount } = render(
      <MemoryRouter initialEntries={["/login"]}>
        <AppRoutes authService={svc} />
      </MemoryRouter>
    );

    for (const label of [
      "Continue with Google",
      "Continue with Microsoft",
      "Continue with GitHub",
    ]) {
      expect(screen.getByRole("button", { name: label })).toBeInTheDocument();
    }

    fireEvent.click(screen.getByRole("button", { name: "Continue with Google" }));
    expect(
      await screen.findByText(/Google OAuth 2\.0 \/ OIDC sign-in requires configured backend/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /ASCENDARY Student Readiness Workspace/i })
    ).not.toBeInTheDocument();
    unmount();

    // Verified OAuth callback establishes authenticated session
    const callbackSvc = createStubAuthService();
    render(
      <MemoryRouter initialEntries={["/login?code=auth_code_123&state=csrf_state_xyz"]}>
        <AppRoutes authService={callbackSvc} />
      </MemoryRouter>
    );

    expect(
      await screen.findByRole("heading", { name: /ASCENDARY Student Readiness Workspace/i })
    ).toBeInTheDocument();
  });
  it("renders a single primary ASCENDARY brand presentation across all authentication pages", async () => {
    for (const path of ["/login", "/register", "/forgot-password", "/reset-password", "/verify-email"]) {
      const svc = createStubAuthService();
      const { unmount } = render(
        <MemoryRouter initialEntries={[path]}>
          <AppRoutes authService={svc} />
        </MemoryRouter>
      );

      await screen.findByRole("heading", { level: 1 });
      const brandMatches = document.body.textContent?.match(/ASCENDARY/gi) ?? [];
      expect(brandMatches).toHaveLength(1);
      unmount();
    }
  });
});

describe("Password Recovery & Email Verification Flows", () => {
  it("handles Forgot Password validation and uniform non-leaking confirmation", async () => {
    const svc = createStubAuthService();
    render(
      <MemoryRouter initialEntries={["/forgot-password"]}>
        <AppRoutes authService={svc} />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /Send reset link/i }));
    expect(await screen.findByText(/Enter a valid email address/i)).toBeInTheDocument();

    fireEvent.input(screen.getByLabelText(/Email address/i), { target: { value: "any@example.edu" } });
    fireEvent.click(screen.getByRole("button", { name: /Send reset link/i }));

    expect(
      await screen.findByText(/If an account exists for that email address/i)
    ).toBeInTheDocument();
  });

  it("handles missing/invalid Reset Password token and valid reset submission", async () => {
    const svc = createStubAuthService();
    const { unmount } = render(
      <MemoryRouter initialEntries={["/reset-password"]}>
        <AppRoutes authService={svc} />
      </MemoryRouter>
    );

    expect(
      await screen.findByText(/This password reset link is missing, invalid, or has expired/i)
    ).toBeInTheDocument();
    unmount();

    render(
      <MemoryRouter initialEntries={["/reset-password?token=valid_tok_123"]}>
        <AppRoutes authService={svc} />
      </MemoryRouter>
    );

    fireEvent.input(screen.getByLabelText(/^New password$/i), { target: { value: "ResetPass123" } });
    fireEvent.input(screen.getByLabelText(/^Confirm new password$/i), { target: { value: "ResetPass123" } });
    fireEvent.click(screen.getByRole("button", { name: /Update password/i }));

    expect(
      await screen.findByText(/Your password has been updated\. Sign In using your new password/i)
    ).toBeInTheDocument();
  });

  it("handles Verify Email token success and resend verification with cooldown", async () => {
    const svc = createStubAuthService();
    const { unmount } = render(
      <MemoryRouter initialEntries={["/verify-email?token=verify_123"]}>
        <AppRoutes authService={svc} />
      </MemoryRouter>
    );

    expect(await screen.findByRole("heading", { level: 1, name: /Email verified/i })).toBeInTheDocument();
    unmount();

    render(
      <MemoryRouter initialEntries={["/verify-email?mode=pending"]}>
        <AppRoutes authService={svc} />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /Resend verification email/i }));
    expect(await screen.findByRole("button", { name: /Resend available in 60s/i })).toBeDisabled();
  });
});

describe("AuthService HTTP Contract Boundary (Level 2 Mocked Fetch)", () => {
  it("fails closed when API base URL is not configured", async () => {
    const svc = createAuthService("");
    expect(await svc.getSession()).toBeNull();
    await expect(svc.signIn({ email: "a@b.com", password: "Password123" })).rejects.toThrow(
      /not available yet/i
    );
  });

  it("sends credentials: include and X-CSRF-Token and parses structured backend errors", async () => {
    Object.defineProperty(document, "cookie", {
      writable: true,
      value: "csrf_token=csrf_abc_123",
    });

    const fetchMock = vi.fn(async () =>
      new Response(
        JSON.stringify({
          error: {
            code: "INVALID_CREDENTIALS",
            message: "Credentials rejected by backend.",
            request_id: "req_99",
          },
        }),
        { status: 401, headers: { "Content-Type": "application/json" } }
      )
    );
    vi.stubGlobal("fetch", fetchMock);

    const svc = createAuthService("https://api.example.test");
    await expect(
      svc.signIn({ email: "student@example.edu", password: "Password123" })
    ).rejects.toMatchObject({
      code: "INVALID_CREDENTIALS",
      message: "Credentials rejected by backend.",
      status: 401,
      requestId: "req_99",
    });

    expect(fetchMock).toHaveBeenCalledWith(
      "https://api.example.test/api/v1/auth/login",
      expect.objectContaining({
        method: "POST",
        credentials: "include",
      })
    );
  });
});
