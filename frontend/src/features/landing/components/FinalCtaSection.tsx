import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export function FinalCtaSection() {
  return (
    <section className="sb-cta sb-section" id="get-started">
      <h2>
        Your growth deserves
        <br />
        <span className="sb-accent-line">a clear direction</span>
      </h2>
      <p>
        Start by understanding where you are. Build from there with intention.
      </p>
      <Link className="sb-button sb-button--sand" to="/early-access">
        Get early access <ArrowUpRight className="sb-arrow" aria-hidden="true" />
      </Link>
    </section>
  );
}
