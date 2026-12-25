import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useSearchParams } from "react-router-dom";
import { AuthServiceError } from "../../../types/auth";
import { AuthLayout } from "../components/AuthLayout";
import { PasswordField } from "../components/PasswordField";
import { useAuth } from "../context/useAuth";
import { resetPasswordSchema, type ResetPasswordValues } from "../validation/authSchemas";
import { zodFormResolver } from "../validation/zodResolver";

export function ResetPasswordPage() {
  const { service } = useAuth();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token")?.trim() ?? "";

  const [submitError, setSubmitError] = useState<string | null>(null);
  const [tokenInvalid, setTokenInvalid] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({
    resolver: zodFormResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const onSubmit = async (values: ResetPasswordValues) => {
    if (!token) {
      setTokenInvalid(true);
      return;
    }

    setSubmitError(null);
    setTokenInvalid(false);
    try {
      const res = await service.resetPassword({
        token,
        password: values.password,
      });
      if (res.reset) {
        setResetDone(true);
      } else {
        setTokenInvalid(true);
      }
    } catch (err) {
      if (err instanceof AuthServiceError && (err.status === 400 || err.status === 410)) {
        setTokenInvalid(true);
      } else {
        setSubmitError(
          err instanceof AuthServiceError
            ? err.message
            : "Unable to reset password right now. Please try again."
        );
      }
    }
  };

  return (
    <AuthLayout
      title="Set a new password"
      subtitle="Choose a strong password to secure your account."
    >
      {resetDone ? (
        <div className="asc-auth-form">
          <div className="asc-auth-alert asc-auth-alert--success" role="status">
            Your password has been updated. Sign In using your new password.
          </div>
          <Link className="asc-btn asc-btn--primary" to="/login">
            Continue to Sign In
          </Link>
        </div>
      ) : !token || tokenInvalid ? (
        <div className="asc-auth-form">
          <div className="asc-auth-alert asc-auth-alert--error" role="alert">
            This password reset link is missing, invalid, or has expired. Reset tokens must
            be validated by the backend service.
          </div>
          <Link className="asc-btn asc-btn--primary" to="/forgot-password">
            Request a new reset link
          </Link>
        </div>
      ) : (
        <>
          {submitError && (
            <div className="asc-auth-alert asc-auth-alert--error" role="alert">
              {submitError}
            </div>
          )}

          <form className="asc-auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <PasswordField
              id="reset-password"
              label="New password"
              autoComplete="new-password"
              placeholder="Create a new password"
              hint="Minimum 10 characters with at least one letter and one number."
              error={errors.password?.message}
              {...register("password")}
            />

            <PasswordField
              id="reset-confirm"
              label="Confirm new password"
              autoComplete="new-password"
              placeholder="Re-enter your new password"
              error={errors.confirmPassword?.message}
              {...register("confirmPassword")}
            />

            <button
              type="submit"
              className="asc-btn asc-btn--primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Updating password…" : "Update password"}
            </button>
          </form>
        </>
      )}

      <p className="asc-auth-footer-switch">
        <Link className="asc-auth-link" to="/login">
          Return to Sign In
        </Link>
      </p>
    </AuthLayout>
  );
}
