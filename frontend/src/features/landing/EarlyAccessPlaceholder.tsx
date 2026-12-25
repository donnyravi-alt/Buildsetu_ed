import { Link } from "react-router-dom";
import { AscendaryLogo } from "../../components/brand/AscendaryLogo";

export function EarlyAccessPlaceholder() {
  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center px-6 py-16 text-ivory"
      style={{
        background:
          "radial-gradient(ellipse at 50% 35%, rgba(68, 111, 83, 0.22), transparent 55%), linear-gradient(160deg, #0b201a 0%, #102e26 55%, #153d32 100%)",
      }}
    >
      <div
        className="w-full max-w-lg rounded-[10px] border p-9 text-center"
        style={{
          borderColor: "rgba(233, 223, 201, 0.16)",
          background: "rgba(16, 46, 38, 0.68)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
        }}
      >
        <div className="flex justify-center">
          <AscendaryLogo variant="wordmark" tone="light" size="md" showTagline />
        </div>
        <h1 className="mt-7 font-display text-2xl font-semibold tracking-tight text-ivory">
          Access ASCENDARY
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ivory/75">
          Sign In with an existing account or Sign Up to prepare for diagnostics.
          Protected workspace access requires a backend-verified session.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/login"
            className="rounded-lg bg-sand px-5 py-2.5 text-sm font-semibold text-forest-deep transition hover:bg-[#f3ead8]"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className="rounded-lg border px-5 py-2.5 text-sm font-semibold text-ivory transition hover:border-sand/60 hover:text-sand"
            style={{ borderColor: "rgba(233, 223, 201, 0.34)" }}
          >
            Sign Up
          </Link>
        </div>
        <div className="mt-6">
          <Link
            to="/"
            className="text-xs font-medium text-sand/80 underline underline-offset-4 hover:text-ivory"
          >
            Back to landing page
          </Link>
        </div>
      </div>
    </main>
  );
}
