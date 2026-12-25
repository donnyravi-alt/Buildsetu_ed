import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { sanitizeRedirectPath } from "../../../services/authService";
import { AuthServiceError, type OAuthProviderId } from "../../../types/auth";
import { AuthLayout } from "../components/AuthLayout";
import { PasswordField } from "../components/PasswordField";
import { SocialAuthProviders } from "../components/SocialAuthProviders";
import { useAuth } from "../context/useAuth";
import { signInSchema, type SignInValues } from "../validation/authSchemas";
import { zodFormResolver } from "../validation/zodResolver";

interface LoginLocationState {
  notice?: string;
}

export function LoginPage() {
  const { providers, signIn, startOAuthSignIn, completeOAuthCallback } = useAuth();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  const nextTarget = sanitizeRedirectPath(searchParams.get("next"), "/dashboard");
  const routeNotice = (location.state as LoginLocationState | null)?.notice;

  const [submitError, setSubmitError] = useState<string | null>(null);
  const [providerError, setProviderError] = useState<string | null>(null);
  const [processingOAuth, setProcessingOAuth] = useState(false);
  const handledCallbackRef = useRef(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({
    resolver: zodFormResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  // Process OAuth callback only if both code & state exist, once per mount (prevent replay)
  useEffect(() => {
    const hasCode = searchParams.has("code");
    const hasState = searchParams.has("state");
    if (!hasCode || !hasState || handledCallbackRef.current) return;

    handledCallbackRef.current = true;
    setProcessingOAuth(true);
    setProviderError(null);

    void completeOAuthCallback(searchParams)
      .then(() => {
        navigate(nextTarget, { replace: true });
      })
      .catch((err) => {
        setProviderError(
          err instanceof AuthServiceError
            ? err.message
            : "OAuth sign-in verification failed. Please sign in again."
        );
      })
      .finally(() => {
        setProcessingOAuth(false);
      });
  }, [completeOAuthCallback, navigate, nextTarget, searchParams]);

  const onSubmit = async (values: SignInValues) => {
    setSubmitError(null);
    setProviderError(null);
    try {
      await signIn(values);
      navigate(nextTarget, { replace: true });
    } catch (err) {
      setSubmitError(
        err instanceof AuthServiceError
          ? err.message
          : "Unable to sign in right now. Please try again."
      );
    }
  };

  const handleProviderClick = async (providerId: OAuthProviderId) => {
    setSubmitError(null);
    setProviderError(null);
    try {
      await startOAuthSignIn(providerId, nextTarget);
    } catch (err) {
      setProviderError(
        err instanceof AuthServiceError
          ? err.message
          : "Unable to start social sign-in in this environment."
      );
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue your diagnostic learning path and verified progress."
    >
      {routeNotice && (
        <div className="asc-auth-alert asc-auth-alert--success" role="status">
          {routeNotice}
        </div>
      )}

      {submitError && (
        <div className="asc-auth-alert asc-auth-alert--error" role="alert">
          {submitError}
        </div>
      )}

      {providerError && (
        <div className="asc-auth-alert asc-auth-alert--info" role="alert">
          {providerError}
        </div>
      )}

      <form className="asc-auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="asc-field">
          <label className="asc-field__label" htmlFor="signin-email">
            Email address
          </label>
          <input
            id="signin-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.edu"
            className="asc-field__input"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "signin-email-error" : undefined}
            {...register("email")}
          />
          {errors.email?.message && (
            <p id="signin-email-error" className="asc-field__error" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        <PasswordField
          id="signin-password"
          label="Password"
          autoComplete="current-password"
          placeholder="Enter your password"
          error={errors.password?.message}
          labelAction={
            <Link className="asc-auth-link" to="/forgot-password">
              Forgot password?
            </Link>
          }
          {...register("password")}
        />

        <button
          type="submit"
          className="asc-btn asc-btn--primary"
          disabled={isSubmitting || processingOAuth}
        >
          {isSubmitting ? "Signing in…" : processingOAuth ? "Verifying sign in…" : "Sign In"}
        </button>
      </form>

      <div className="asc-auth-divider" aria-hidden="true">
        <span>or continue with</span>
      </div>

      <SocialAuthProviders
        providers={providers}
        disabled={isSubmitting || processingOAuth}
        onSelectProvider={handleProviderClick}
      />

      <p className="asc-auth-footer-switch">
        Don’t have an account?{" "}
        <Link className="asc-auth-link" to="/register">
          Sign Up
        </Link>
      </p>
    </AuthLayout>
  );
}
