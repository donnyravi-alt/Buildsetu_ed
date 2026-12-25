import {
  AuthServiceError,
  type ApiErrorEnvelope,
  type AuthenticatedUser,
  type AuthService,
  type ForgotPasswordRequest,
  type ForgotPasswordResponse,
  type OAuthProviderConfig,
  type OAuthProviderId,
  type RegisterRequest,
  type RegisterResponse,
  type ResendVerificationResponse,
  type ResetPasswordRequest,
  type SignInRequest,
  type VerifyEmailResponse,
} from "../types/auth";

const DEFAULT_REDIRECT = "/dashboard";

const PROVIDER_CATALOG: readonly OAuthProviderConfig[] = [
  {
    id: "google",
    label: "Continue with Google",
    protocol: "oidc-pkce",
    configured: false,
    unavailableReason:
      "Google OAuth 2.0 / OIDC sign-in requires configured backend client credentials and callback verification.",
  },
  {
    id: "microsoft",
    label: "Continue with Microsoft",
    protocol: "oidc-pkce",
    configured: false,
    unavailableReason:
      "Microsoft identity platform sign-in (personal, work, and school accounts) requires configured backend OIDC integration.",
  },
  {
    id: "github",
    label: "Continue with GitHub",
    protocol: "oauth2-pkce",
    configured: false,
    unavailableReason:
      "GitHub OAuth sign-in requires configured backend OAuth application credentials and verified callback handling.",
  },
];

/**
 * Prevent open redirects: accept only relative internal application paths.
 */
export function sanitizeRedirectPath(
  candidate: string | null | undefined,
  fallback = DEFAULT_REDIRECT
): string {
  if (!candidate) return fallback;
  const trimmed = candidate.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.startsWith("/\\")) {
    return fallback;
  }
  return trimmed;
}

function getApiBaseUrl(): string {
  const configured = import.meta.env.VITE_API_BASE_URL;
  return typeof configured === "string" ? configured.trim().replace(/\/+$/, "") : "";
}

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const prefix = `${name}=`;
  const parts = document.cookie.split(";");
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length));
    }
  }
  return null;
}

async function parseError(res: Response): Promise<AuthServiceError> {
  try {
    const json = (await res.json()) as Partial<ApiErrorEnvelope>;
    if (json?.error?.message) {
      return new AuthServiceError(
        json.error.code || "AUTH_REQUEST_FAILED",
        json.error.message,
        res.status,
        json.error.request_id
      );
    }
  } catch {
    // Fall through to safe normalized error without exposing raw payloads
  }
  return new AuthServiceError(
    "AUTH_REQUEST_FAILED",
    "Unable to complete authentication request right now. Please try again.",
    res.status
  );
}

function assertBackendConfigured(apiBaseUrl: string, capability: string): void {
  if (!apiBaseUrl) {
    throw new AuthServiceError(
      "BACKEND_NOT_CONFIGURED",
      `${capability} is not available yet because the FastAPI authentication backend is not configured in this environment.`,
      503
    );
  }
}

export function createAuthService(apiBaseUrl = getApiBaseUrl()): AuthService {
  const requestJson = async <T>(path: string, init: RequestInit = {}): Promise<T> => {
    const headers = new Headers(init.headers);
    if (!headers.has("Content-Type") && init.body) {
      headers.set("Content-Type", "application/json");
    }

    const method = (init.method || "GET").toUpperCase();
    if (method !== "GET" && method !== "HEAD") {
      const csrf = readCookie("csrf_token") || readCookie("X-CSRF-Token");
      if (csrf) {
        headers.set("X-CSRF-Token", csrf);
      }
    }

    let response: Response;
    try {
      response = await fetch(`${apiBaseUrl}${path}`, {
        ...init,
        headers,
        credentials: "include",
      });
    } catch {
      throw new AuthServiceError(
        "NETWORK_ERROR",
        "Could not reach the ASCENDARY authentication service. Check your connection and try again.",
        503
      );
    }

    if (!response.ok) {
      throw await parseError(response);
    }
    return (await response.json()) as T;
  };

  return {
    async getSession(): Promise<AuthenticatedUser | null> {
      if (!apiBaseUrl) return null;
      try {
        const res = await requestJson<{ user: AuthenticatedUser }>("/api/v1/auth/me", {
          method: "GET",
        });
        return res.user ?? null;
      } catch (err) {
        if (err instanceof AuthServiceError && (err.status === 401 || err.status === 403)) {
          return null;
        }
        return null;
      }
    },

    async signIn(payload: SignInRequest): Promise<AuthenticatedUser> {
      assertBackendConfigured(apiBaseUrl, "Sign In");
      const res = await requestJson<{ user: AuthenticatedUser }>("/api/v1/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: payload.email.trim(),
          password: payload.password,
        }),
      });
      if (!res?.user) {
        throw new AuthServiceError(
          "INVALID_SESSION_RESPONSE",
          "Authentication succeeded but no valid session profile was returned.",
          500
        );
      }
      return res.user;
    },

    async register(payload: RegisterRequest): Promise<RegisterResponse> {
      assertBackendConfigured(apiBaseUrl, "Account creation");
      return requestJson<RegisterResponse>("/api/v1/auth/register", {
        method: "POST",
        body: JSON.stringify({
          full_name: payload.fullName.trim(),
          email: payload.email.trim(),
          password: payload.password,
          accepted_terms: payload.acceptedTerms,
        }),
      });
    },

    async signOut(): Promise<void> {
      if (!apiBaseUrl) return;
      await requestJson<void>("/api/v1/auth/logout", { method: "POST" });
    },

    async requestPasswordReset(payload: ForgotPasswordRequest): Promise<ForgotPasswordResponse> {
      // Missing backend endpoint in docs/architecture/api-contracts.md; fails closed honestly
      assertBackendConfigured(apiBaseUrl, "Password reset requests");
      return requestJson<ForgotPasswordResponse>("/api/v1/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email: payload.email.trim() }),
      });
    },

    async resetPassword(
      payload: ResetPasswordRequest
    ): Promise<{ reset: boolean; message: string }> {
      assertBackendConfigured(apiBaseUrl, "Password reset confirmation");
      return requestJson<{ reset: boolean; message: string }>("/api/v1/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({
          token: payload.token,
          password: payload.password,
        }),
      });
    },

    async verifyEmail(token: string): Promise<VerifyEmailResponse> {
      assertBackendConfigured(apiBaseUrl, "Email verification");
      return requestJson<VerifyEmailResponse>("/api/v1/auth/verify-email", {
        method: "POST",
        body: JSON.stringify({ token }),
      });
    },

    async resendVerification(email?: string): Promise<ResendVerificationResponse> {
      assertBackendConfigured(apiBaseUrl, "Resending verification emails");
      return requestJson<ResendVerificationResponse>("/api/v1/auth/resend-verification", {
        method: "POST",
        body: JSON.stringify(email ? { email: email.trim() } : {}),
      });
    },

    async startOAuthSignIn(provider: OAuthProviderId, redirectTo: string): Promise<void> {
      const config = PROVIDER_CATALOG.find((p) => p.id === provider);
      if (!apiBaseUrl || !config?.configured) {
        throw new AuthServiceError(
          "OAUTH_PROVIDER_NOT_CONFIGURED",
          config?.unavailableReason ||
            "This social sign-in provider is not configured in the current environment.",
          503
        );
      }
      const safeNext = encodeURIComponent(sanitizeRedirectPath(redirectTo));
      window.location.assign(`${apiBaseUrl}/api/v1/auth/oauth/${provider}?next=${safeNext}`);
    },

    async completeOAuthCallback(params: URLSearchParams): Promise<AuthenticatedUser> {
      assertBackendConfigured(apiBaseUrl, "OAuth callback verification");
      const code = params.get("code");
      const state = params.get("state");
      if (!code || !state) {
        throw new AuthServiceError(
          "INVALID_OAUTH_CALLBACK",
          "Missing OAuth authorization code or state parameter.",
          400
        );
      }
      const res = await requestJson<{ user: AuthenticatedUser }>("/api/v1/auth/oauth/callback", {
        method: "POST",
        body: JSON.stringify({ code, state }),
      });
      if (!res?.user) {
        throw new AuthServiceError(
          "INVALID_SESSION_RESPONSE",
          "OAuth verification failed to establish a valid session.",
          401
        );
      }
      return res.user;
    },

    getProviders(): OAuthProviderConfig[] {
      return PROVIDER_CATALOG.map((p) => ({ ...p }));
    },
  };
}

export const defaultAuthService = createAuthService();
