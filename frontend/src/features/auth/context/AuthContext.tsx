import type { ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { defaultAuthService } from "../../../services/authService";
import type {
  AuthenticatedUser,
  AuthService,
  OAuthProviderId,
  RegisterRequest,
  SignInRequest,
} from "../../../types/auth";
import { AuthContext, type AuthStatus } from "./useAuth";

interface AuthProviderProps {
  children: ReactNode;
  service?: AuthService;
}

/**
 * Backend-session-backed authentication provider.
 * Holds session user strictly in React memory (never localStorage or sessionStorage).
 * Uses a monotonic sequence counter so stale initial getSession() calls never overwrite
 * an active signIn / OAuth completion / signOut mutation.
 */
export function AuthProvider({ children, service = defaultAuthService }: AuthProviderProps) {
  const [status, setStatus] = useState<AuthStatus>("checking");
  const [user, setUser] = useState<AuthenticatedUser | null>(null);
  const providers = service.getProviders();
  const mutationSeqRef = useRef(0);
  const hasSignedInRef = useRef(false);

  const runSessionCheck = useCallback(async () => {
    const seq = ++mutationSeqRef.current;
    setStatus("checking");
    try {
      const verifiedUser = await service.getSession();
      if (seq !== mutationSeqRef.current) return null;
      if (verifiedUser) {
        setUser(verifiedUser);
        setStatus("authenticated");
        return verifiedUser;
      }
      setUser(null);
      setStatus("unauthenticated");
      return null;
    } catch {
      if (seq !== mutationSeqRef.current) return null;
      setUser(null);
      setStatus("unauthenticated");
      return null;
    }
  }, [service]);

  useEffect(() => {
    // Child effects (such as OAuth callback completion on mount) run before parent effects;
    // skip initial hydration if sign-in/OAuth already established a session.
    if (hasSignedInRef.current) return;
    void runSessionCheck();
  }, [runSessionCheck]);

  const signIn = useCallback(
    async (payload: SignInRequest) => {
      mutationSeqRef.current += 1;
      hasSignedInRef.current = true;
      const verifiedUser = await service.signIn(payload);
      setUser(verifiedUser);
      setStatus("authenticated");
      return verifiedUser;
    },
    [service]
  );

  const registerAccount = useCallback(
    async (payload: RegisterRequest) => {
      // Strictly never creates an authenticated session on registration
      return service.register(payload);
    },
    [service]
  );

  const startOAuthSignIn = useCallback(
    async (provider: OAuthProviderId, redirectTo: string) => {
      await service.startOAuthSignIn(provider, redirectTo);
    },
    [service]
  );

  const completeOAuthCallback = useCallback(
    async (params: URLSearchParams) => {
      mutationSeqRef.current += 1;
      hasSignedInRef.current = true;
      const verifiedUser = await service.completeOAuthCallback(params);
      setUser(verifiedUser);
      setStatus("authenticated");
      return verifiedUser;
    },
    [service]
  );

  const signOut = useCallback(async () => {
    mutationSeqRef.current += 1;
    hasSignedInRef.current = false;
    try {
      await service.signOut();
    } finally {
      setUser(null);
      setStatus("unauthenticated");
    }
  }, [service]);

  return (
    <AuthContext.Provider
      value={{
        status,
        user,
        providers,
        service,
        signIn,
        registerAccount,
        startOAuthSignIn,
        completeOAuthCallback,
        signOut,
        refreshSession: runSessionCheck,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
