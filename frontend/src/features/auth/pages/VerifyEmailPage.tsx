import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { AuthServiceError } from "../../../types/auth";
import { AuthLayout } from "../components/AuthLayout";
import { useAuth } from "../context/useAuth";

type VerificationViewState =
  | "verifying"
  | "verified"
  | "pending"
  | "invalid_or_expired";

interface VerifyLocationState {
  notice?: string;
}

export function VerifyEmailPage() {
  const { service } = useAuth();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const token = searchParams.get("token")?.trim() ?? "";
  const modeParam = searchParams.get("mode");
  const routeNotice = (location.state as VerifyLocationState | null)?.notice;

  const [viewState, setViewState] = useState<VerificationViewState>(() => {
    if (token) return "verifying";
    if (modeParam === "invalid") return "invalid_or_expired";
    return "pending";
  });
  const [statusMessage, setStatusMessage] = useState<string | null>(routeNotice ?? null);
  const [resendError, setResendError] = useState<string | null>(null);
  const [resending, setResending] = useState(false);
  const [cooldownSec, setCooldownSec] = useState(0);
  const verifiedOnceRef = useRef(false);

  useEffect(() => {
    if (!token || verifiedOnceRef.current) return;
    verifiedOnceRef.current = true;
    setViewState("verifying");

    void service
      .verifyEmail(token)
      .then((res) => {
        setViewState(res.verified ? "verified" : res.status);
        setStatusMessage(res.message);
      })
      .catch((err) => {
        setViewState("invalid_or_expired");
        setStatusMessage(
          err instanceof AuthServiceError
            ? err.message
            : "This verification link is invalid or has expired."
        );
      });
  }, [service, token]);

  useEffect(() => {
    if (cooldownSec <= 0) return;
    const timer = window.setTimeout(() => setCooldownSec((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldownSec]);

  const handleResend = async () => {
    setResending(true);
    setResendError(null);
    try {
      const res = await service.resendVerification();
      setStatusMessage(res.message);
      if (typeof res.cooldownSeconds === "number" && res.cooldownSeconds > 0) {
        setCooldownSec(res.cooldownSeconds);
      }
    } catch (err) {
      setResendError(
        err instanceof AuthServiceError
          ? err.message
          : "Unable to resend verification email right now."
      );
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthLayout
      title={
        viewState === "verified"
          ? "Email verified"
          : viewState === "invalid_or_expired"
            ? "Verification link invalid"
            : "Verify your email"
      }
      subtitle={
        viewState === "verified"
          ? "Your email address has been confirmed by the backend."
          : "Email verification is confirmed by the backend before you sign in."
      }
    >
      {viewState === "verifying" && (
        <div className="asc-auth-alert asc-auth-alert--info" role="status" aria-busy="true">
          Verifying your confirmation token…
        </div>
      )}

      {viewState === "verified" && (
        <div className="asc-auth-form">
          <div className="asc-auth-alert asc-auth-alert--success" role="status">
            {statusMessage || "Email verified. You may now sign in to your account."}
          </div>
          <Link className="asc-btn asc-btn--primary" to="/login">
            Sign In
          </Link>
        </div>
      )}

      {viewState === "invalid_or_expired" && (
        <div className="asc-auth-form">
          <div className="asc-auth-alert asc-auth-alert--error" role="alert">
            {statusMessage ||
              "This verification link is invalid or expired. Request a fresh verification link once backend email delivery is configured."}
          </div>
          <button
            type="button"
            className="asc-btn asc-btn--primary"
            disabled={resending || cooldownSec > 0}
            onClick={handleResend}
          >
            {resending
              ? "Requesting verification…"
              : cooldownSec > 0
                ? `Resend available in ${cooldownSec}s`
                : "Resend verification email"}
          </button>
          {resendError && (
            <div className="asc-auth-alert asc-auth-alert--error" role="alert">
              {resendError}
            </div>
          )}
        </div>
      )}

      {viewState === "pending" && (
        <div className="asc-auth-form">
          <div className="asc-auth-alert asc-auth-alert--info" role="status">
            {statusMessage ||
              "Verification pending. Open the verification link issued by the backend to activate Sign In."}
          </div>
          <button
            type="button"
            className="asc-btn asc-btn--primary"
            disabled={resending || cooldownSec > 0}
            onClick={handleResend}
          >
            {resending
              ? "Sending…"
              : cooldownSec > 0
                ? `Resend available in ${cooldownSec}s`
                : "Resend verification email"}
          </button>
          {resendError && (
            <div className="asc-auth-alert asc-auth-alert--error" role="alert">
              {resendError}
            </div>
          )}
        </div>
      )}

      <p className="asc-auth-footer-switch">
        <Link className="asc-auth-link" to="/login">
          Go to Sign In
        </Link>
      </p>
    </AuthLayout>
  );
}
