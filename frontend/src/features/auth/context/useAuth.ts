import { createContext, useContext } from "react";
import type {
  AuthenticatedUser,
  AuthService,
  OAuthProviderConfig,
  OAuthProviderId,
  RegisterRequest,
  RegisterResponse,
  SignInRequest,
} from "../../../types/auth";

export type AuthStatus = "checking" | "authenticated" | "unauthenticated";

export interface AuthContextValue {
  status: AuthStatus;
  user: AuthenticatedUser | null;
  providers: OAuthProviderConfig[];
  service: AuthService;
  signIn: (payload: SignInRequest) => Promise<AuthenticatedUser>;
  registerAccount: (payload: RegisterRequest) => Promise<RegisterResponse>;
  startOAuthSignIn: (provider: OAuthProviderId, redirectTo: string) => Promise<void>;
  completeOAuthCallback: (params: URLSearchParams) => Promise<AuthenticatedUser>;
  signOut: () => Promise<void>;
  refreshSession: () => Promise<AuthenticatedUser | null>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}

export function useOptionalAuth(): AuthContextValue | null {
  return useContext(AuthContext);
}
