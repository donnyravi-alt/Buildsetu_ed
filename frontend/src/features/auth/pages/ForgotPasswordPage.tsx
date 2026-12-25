import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { AuthServiceError } from "../../../types/auth";
import { AuthLayout } from "../components/AuthLayout";
import { useAuth } from "../context/useAuth";
import { forgotPasswordSchema, type ForgotPasswordValues } from "../validation/authSchemas";
import { zodFormResolver } from "../validation/zodResolver";

export function ForgotPasswordPage() {
  const { service } = useAuth();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodFormResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: ForgotPasswordValues) => {
    setSubmitError(null);
    setConfirmed(false);
    try {
      await service.requestPasswordReset({ email: values.email });
      setConfirmed(true);
    } catch (err) {
      setSubmitError(
        err instanceof AuthServiceError
          ? err.message
          : "Unable to process password reset requests right now."
      );
    }
  };

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter the email address for your account to request a password reset link."
    >
      {confirmed ? (
        <div className="asc-auth-alert asc-auth-alert--success" role="status">
          If an account exists for that email address, password reset instructions have
          been queued for delivery.
        </div>
      ) : (
        <>
          {submitError && (
            <div className="asc-auth-alert asc-auth-alert--error" role="alert">
              {submitError}
            </div>
          )}

          <form className="asc-auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="asc-field">
              <label className="asc-field__label" htmlFor="forgot-email">
                Email address
              </label>
              <input
                id="forgot-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.edu"
                className="asc-field__input"
                aria-invalid={errors.email ? "true" : "false"}
                aria-describedby={errors.email ? "forgot-email-error" : undefined}
                {...register("email")}
              />
              {errors.email?.message && (
                <p id="forgot-email-error" className="asc-field__error" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="asc-btn asc-btn--primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending request…" : "Send reset link"}
            </button>
          </form>
        </>
      )}

      <p className="asc-auth-footer-switch">
        Remember your password?{" "}
        <Link className="asc-auth-link" to="/login">
          Back to Sign In
        </Link>
      </p>
    </AuthLayout>
  );
}
