import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { AscendaryLogo } from "../../../components/brand/AscendaryLogo";
import { IntelligenceNetwork } from "./IntelligenceNetwork";

export function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <section className="sb-hero" id="top">
      <div className="sb-grain" aria-hidden="true" />
      <header className="sb-nav">
        <a className="sb-brand" href="#top" aria-label="ASCENDARY home">
          <AscendaryLogo variant="wordmark" tone="light" size="md" />
        </a>

        <nav className="sb-nav__links" aria-label="Main navigation">
          <a href="#method">How it works</a>
          <a href="#domains">Skill domains</a>
          <a href="#approach">Our approach</a>
          <Link to="/dashboard">Dashboard preview</Link>
        </nav>

        <div className="sb-nav__actions">
          <Link className="sb-nav__cta" to="/early-access">
            Get started <ArrowUpRight className="sb-arrow" aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="sb-nav__toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="sb-mobile-menu"
          aria-label="Mobile navigation"
        >
          <a href="#method" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#domains" onClick={() => setMenuOpen(false)}>Skill domains</a>
          <a href="#approach" onClick={() => setMenuOpen(false)}>Our approach</a>
          <Link to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard preview</Link>
          <Link to="/early-access" onClick={() => setMenuOpen(false)}>Get started</Link>
        </nav>
      )}

      <div className="sb-hero__content">
        <h1>
          Know what you know
          <br />
          <span className="sb-accent-line">Discover what’s next</span>
        </h1>
        <p className="sb-hero__description">
          A clearer way to understand your technical skills across Python, DSA,
          DBMS, and SQL — closing the gaps that matter through measurable practice.
        </p>
        <div className="sb-hero__actions">
          <Link className="sb-button sb-button--sand" to="/early-access">
            Explore your skills <ArrowUpRight className="sb-arrow" aria-hidden="true" />
          </Link>
          <a className="sb-text-link sb-text-link--light" href="#story">
            Watch the story <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="sb-hero__proof">
          <span className="sb-proof-line" aria-hidden="true" />
          Discover · Develop · Demonstrate · Rise
        </div>
      </div>

      <IntelligenceNetwork />
    </section>
  );
}
