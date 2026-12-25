import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { AuthServiceError, type OAuthProviderId } from "../../../types/auth";
import { AuthLayout } from "../components/AuthLayout";
import { PasswordField } from "../components/PasswordField";
import { SocialAuthProviders } from "../components/SocialAuthProviders";
import { useAuth } from "../context/useAuth";
import { signUpSchema, type SignUpValues } from "../validation/authSchemas";
import { zodFormResolver } from "../validation/zodResolver";

export function RegisterPage() {
  const { providers, registerAccount, startOAuthSignIn } = useAuth();
  const navigate = useNavigate();

  const [submitError, setSubmitError] = useState<string | null>(null);
  const [providerError, setProviderError] = useState<string | null>(null);
  const [showLegalNote, setShowLegalNote] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodFormResolver(signUpSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptedTerms: false,
    },
  });

  const onSubmit = async (values: SignUpValues) => {
    setSubmitError(null);
    setProviderError(null);
    try {
      const result = await registerAccount({
        fullName: values.fullName,
        email: values.email,
        password: values.password,
        acceptedTerms: values.acceptedTerms,
      });

      // Mandatory rule: registration NEVER creates an active session or enters /dashboard
      if (result.requiresEmailVerification) {
        navigate(`/verify-email?mode=pending`, {
          replace: true,
          state: { notice: result.message },
        });
        return;
      }

      navigate("/login", {
        replace: true,
        state: {
          notice:
            result.message ||
            "Your account has been created. Sign In below to continue.",
        },
      });
    } catch (err) {
      setSubmitError(
        err instanceof AuthServiceError
          ? err.message
          : "Unable to create your account right now. Please try again."
      );
    }
  };

  const handleProviderClick = async (providerId: OAuthProviderId) => {
    setSubmitError(null);
    setProviderError(null);
    try {
      await startOAuthSignIn(providerId, "/dashboard");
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
      title="Create your account"
      subtitle="Start preparing for diagnostics across Python, DSA, DBMS, and SQL."
    >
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
          <label className="asc-field__label" htmlFor="signup-name">
            Full name
          </label>
          <input
            id="signup-name"
            type="text"
            autoComplete="name"
            placeholder="Aarav Sharma"
            className="asc-field__input"
            aria-invalid={errors.fullName ? "true" : "false"}
            aria-describedby={errors.fullName ? "signup-name-error" : undefined}
            {...register("fullName")}
          />
          {errors.fullName?.message && (
            <p id="signup-name-error" className="asc-field__error" role="alert">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div className="asc-field">
          <label className="asc-field__label" htmlFor="signup-email">
            Email address
          </label>
          <input
            id="signup-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.edu"
            className="asc-field__input"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "signup-email-error" : undefined}
            {...register("email")}
          />
          {errors.email?.message && (
            <p id="signup-email-error" className="asc-field__error" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        <PasswordField
          id="signup-password"
          label="Password"
          autoComplete="new-password"
          placeholder="Create a strong password"
          hint="Minimum 10 characters with at least one letter and one number."
          error={errors.password?.message}
          {...register("password")}
        />

        <PasswordField
          id="signup-confirm"
          label="Confirm password"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <div className="asc-field">
          <label className="asc-checkbox-row" htmlFor="signup-terms">
            <input
              id="signup-terms"
              type="checkbox"
              aria-invalid={errors.acceptedTerms ? "true" : "false"}
              aria-describedby={errors.acceptedTerms ? "signup-terms-error" : undefined}
              {...register("acceptedTerms")}
            />
            <span>
              I acknowledge the{" "}
              <button
                type="button"
                className="asc-auth-link"
                onClick={() => setShowLegalNote((prev) => !prev)}
                style={{ background: "none", border: 0, padding: 0, cursor: "pointer" }}
              >
                Terms &amp; Privacy notice
              </button>
              .
            </span>
          </label>
          {showLegalNote && (
            <p className="asc-field__hint" role="note">
              Legal Terms of Service and Privacy Policy documents are pending publication
              for pilot launch.
            </p>
          )}
          {errors.acceptedTerms?.message && (
            <p id="signup-terms-error" className="asc-field__error" role="alert">
              {errors.acceptedTerms.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="asc-btn asc-btn--primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating account…" : "Sign Up"}
        </button>
      </form>

      <div className="asc-auth-divider" aria-hidden="true">
        <span>or sign in with</span>
      </div>

      <SocialAuthProviders
        providers={providers}
        disabled={isSubmitting}
        onSelectProvider={handleProviderClick}
      />

      <p className="asc-auth-footer-switch">
        Already have an account?{" "}
        <Link className="asc-auth-link" to="/login">
          Sign In
        </Link>
      </p>
    </AuthLayout>
  );
}
