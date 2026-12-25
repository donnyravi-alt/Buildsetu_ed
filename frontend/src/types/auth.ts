export type OAuthProviderId = "google" | "microsoft" | "github";

export interface AuthenticatedUser {
  id: string;
  fullName: string;
  email: string;
  emailVerified: boolean;
  linkedProviders: OAuthProviderId[];
}

export interface OAuthProviderConfig {
  id: OAuthProviderId;
  label: string;
  protocol: "oidc-pkce" | "oauth2-pkce";
  configured: boolean;
  unavailableReason: string;
}

export interface ApiErrorEnvelope {
  error: {
    code: string;
    message: string;
    request_id?: string;
  };
}

export class AuthServiceError extends Error {
  readonly code: string;
  readonly status: number;
  readonly requestId?: string;

  constructor(code: string, message: string, status = 400, requestId?: string) {
    super(message);
    this.name = "AuthServiceError";
    this.code = code;
    this.status = status;
    this.requestId = requestId;
  }
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  acceptedTerms: boolean;
}

export interface RegisterResponse {
  accountCreated: true;
  requiresEmailVerification: boolean;
  message: string;
}

export interface SignInRequest {
  email: string;
  password: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ForgotPasswordResponse {
  accepted: boolean;
  message: string;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
}

export interface VerifyEmailResponse {
  verified: boolean;
  status: "verified" | "pending" | "invalid_or_expired";
  message: string;
}

export interface ResendVerificationResponse {
  sent: boolean;
  cooldownSeconds?: number;
  message: string;
}

export interface AuthService {
  getSession(): Promise<AuthenticatedUser | null>;
  signIn(payload: SignInRequest): Promise<AuthenticatedUser>;
  register(payload: RegisterRequest): Promise<RegisterResponse>;
  signOut(): Promise<void>;
  requestPasswordReset(payload: ForgotPasswordRequest): Promise<ForgotPasswordResponse>;
  resetPassword(payload: ResetPasswordRequest): Promise<{ reset: boolean; message: string }>;
  verifyEmail(token: string): Promise<VerifyEmailResponse>;
  resendVerification(email?: string): Promise<ResendVerificationResponse>;
  startOAuthSignIn(provider: OAuthProviderId, redirectTo: string): Promise<void>;
  completeOAuthCallback(params: URLSearchParams): Promise<AuthenticatedUser>;
  getProviders(): OAuthProviderConfig[];
}
