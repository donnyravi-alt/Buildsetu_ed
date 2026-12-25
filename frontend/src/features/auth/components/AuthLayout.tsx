import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { AscendaryLogo } from "../../../components/brand/AscendaryLogo";
import { AmbientNetworkCanvas } from "../../landing/components/AmbientNetworkCanvas";
import { GlowSurface } from "../../landing/components/GlowSurface";
import "./auth.css";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

/**
 * Shared ASCENDARY forest-green authentication stage.
 * Reuses AmbientNetworkCanvas, AscendaryLogo wordmark, and GlowSurface card framing.
 */
export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="asc-auth-shell">
      <AmbientNetworkCanvas />

      <header className="asc-auth-header">
        <Link to="/" aria-label="ASCENDARY home">
          <AscendaryLogo variant="wordmark" tone="light" size="md" />
        </Link>
        <Link className="asc-auth-back" to="/">
          <ArrowLeft size={15} aria-hidden="true" /> Back to home
        </Link>
      </header>

      <main className="asc-auth-center">
        <GlowSurface variant="brass" className="asc-auth-card">
          <h1 className="asc-auth-title">{title}</h1>
          <p className="asc-auth-subtitle">{subtitle}</p>
          {children}
        </GlowSurface>
      </main>

      <p className="asc-auth-legal-note">
        Discover · Develop · Demonstrate · Rise
      </p>
    </div>
  );
}
