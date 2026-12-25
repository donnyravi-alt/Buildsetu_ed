import { useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { AscendaryLogo } from "../../../components/brand/AscendaryLogo";
import "./forest-footer.css";

interface PineSpec {
  x: number;
  baseY: number;
  h: number;
  w: number;
}

/** Deterministic spruce/pine silhouette polygon with layered jagged boughs */
function buildPinePath(x: number, baseY: number, h: number, w: number): string {
  const tiers = 5;
  const pts: string[] = [`M${(x - w * 0.14).toFixed(1)},${(baseY + 8).toFixed(1)}`];
  // Left side rising to tip
  for (let i = 0; i < tiers; i += 1) {
    const t = i / tiers;
    const outerY = baseY - h * (0.14 + t * 0.72);
    const outerW = w * (1 - t * 0.76);
    const innerY = baseY - h * (0.28 + t * 0.62);
    const innerW = w * (0.56 - t * 0.44);
    pts.push(`L${(x - outerW).toFixed(1)},${outerY.toFixed(1)}`);
    pts.push(`L${(x - innerW).toFixed(1)},${innerY.toFixed(1)}`);
  }
  // Tip
  pts.push(`L${x.toFixed(1)},${(baseY - h).toFixed(1)}`);
  // Right side descending back to base
  for (let i = tiers - 1; i >= 0; i -= 1) {
    const t = i / tiers;
    const innerY = baseY - h * (0.28 + t * 0.62);
    const innerW = w * (0.56 - t * 0.44);
    const outerY = baseY - h * (0.14 + t * 0.72);
    const outerW = w * (1 - t * 0.76);
    pts.push(`L${(x + innerW).toFixed(1)},${innerY.toFixed(1)}`);
    pts.push(`L${(x + outerW).toFixed(1)},${outerY.toFixed(1)}`);
  }
  pts.push(`L${(x + w * 0.14).toFixed(1)},${(baseY + 8).toFixed(1)}Z`);
  return pts.join(" ");
}

function seedRange(seed: number, i: number): number {
  const s = Math.sin(seed * 127.1 + i * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/** Generate ridge baseline height for a given x in [0, 1440] */
function buildRidgeTrees(
  count: number,
  seed: number,
  baseFn: (x: number) => number,
  minH: number,
  maxH: number,
  minW: number,
  maxW: number
): PineSpec[] {
  const trees: PineSpec[] = [];
  for (let i = 0; i < count; i += 1) {
    const jitter = (seedRange(seed, i) - 0.5) * (1440 / count) * 0.85;
    const x = Math.max(-20, Math.min(1460, (i / (count - 1)) * 1440 + jitter));
    const h = minH + seedRange(seed + 11, i) * (maxH - minH);
    const w = minW + seedRange(seed + 23, i) * (maxW - minW);
    trees.push({ x, baseY: baseFn(x), h, w });
  }
  return trees;
}

export function LandingFooter() {
  const footerRef = useRef<HTMLElement | null>(null);
  const farRef = useRef<SVGSVGElement | null>(null);
  const midRef = useRef<SVGSVGElement | null>(null);
  const nearRef = useRef<SVGSVGElement | null>(null);

  const layers = useMemo(() => {
    const farBase = (x: number) =>
      152 + Math.sin(x * 0.0042 + 0.4) * 28 + Math.cos(x * 0.0095) * 14;
    const midBase = (x: number) =>
      194 + Math.sin(x * 0.0051 + 1.8) * 32 + Math.cos(x * 0.011 + 0.5) * 14;
    const nearBase = (x: number) =>
      238 + Math.cos(x * 0.0048 + 0.6) * 28 + Math.sin(x * 0.012) * 10;
    const foreBase = (x: number) =>
      278 + Math.sin(x * 0.006 + 2.3) * 16;

    const ridgePath = (fn: (x: number) => number) => {
      const pts: string[] = ["M0,340"];
      for (let x = 0; x <= 1440; x += 40) {
        pts.push(`L${x},${fn(x).toFixed(1)}`);
      }
      pts.push("L1440,340 Z");
      return pts.join(" ");
    };

    const nearTrees = buildRidgeTrees(34, 7, nearBase, 46, 98, 16, 28);
    const foreTrees = buildRidgeTrees(26, 19, foreBase, 72, 134, 22, 38);

    return {
      distantRidge: ridgePath(farBase),
      midRidge: ridgePath(midBase),
      nearRidge: ridgePath(nearBase),
      foreRidge: ridgePath(foreBase),
      nearTreePaths: nearTrees.map((t) => buildPinePath(t.x, t.baseY + 8, t.h, t.w)),
      foreTreePaths: foreTrees.map((t) => buildPinePath(t.x, t.baseY + 12, t.h, t.w)),
    };
  }, []);

  // Subtle GPU-composited scroll parallax across distant/middle/near forest ridges
  useEffect(() => {
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = footerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top > vh || rect.bottom < 0) return;

      const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
      const shift = (1 - progress) * 18;
      if (farRef.current) farRef.current.style.transform = `translate3d(0, ${(shift * 0.85).toFixed(1)}px, 0)`;
      if (midRef.current) midRef.current.style.transform = `translate3d(0, ${(shift * 0.5).toFixed(1)}px, 0)`;
      if (nearRef.current) nearRef.current.style.transform = `translate3d(0, ${(shift * 0.22).toFixed(1)}px, 0)`;
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  return (
    <footer ref={footerRef} className="sb-forest-footer">
      <div className="sb-forest-footer__inner">
        <div className="sb-forest-footer__brand">
          <a className="sb-brand" href="#top" aria-label="ASCENDARY home">
            <AscendaryLogo variant="wordmark" tone="light" size="md" showTagline />
          </a>
          <p>
            A structured technical readiness platform helping CSE/IT students
            understand what they know, build real capability, and rise with
            measurable direction.
          </p>
        </div>

        <nav className="sb-forest-footer__col" aria-label="Footer navigation">
          <h3>Explore</h3>
          <ul>
            <li><a href="#approach">Our approach</a></li>
            <li><a href="#compare">Compare learning</a></li>
            <li><a href="#method">How it works</a></li>
            <li><a href="#domains">Skill domains</a></li>
          </ul>
        </nav>

        <div className="sb-forest-footer__col">
          <h3>Product</h3>
          <ul>
            <li><Link to="/dashboard">Dashboard preview</Link></li>
            <li><Link to="/early-access">Early access</Link></li>
            <li><a href="#story">Watch the story</a></li>
            <li><a href="#top">Back to top ↑</a></li>
          </ul>
        </div>
      </div>

      {/* Four monotone forest layers deepening from distant ridge to dark pine foreground */}
      <div className="sb-forest-footer__landscape" aria-hidden="true">
        {/* Layer 1: Distant ridge (lightest, still darker than main #102e26 ground) */}
        <svg
          ref={farRef}
          className="sb-forest-footer__svg"
          viewBox="0 0 1440 340"
          preserveAspectRatio="xMidYMax slice"
        >
          <path d={layers.distantRidge} fill="#0e2a22" />
        </svg>

        {/* Layer 2: Middle forest ridge */}
        <svg
          ref={midRef}
          className="sb-forest-footer__svg"
          viewBox="0 0 1440 340"
          preserveAspectRatio="xMidYMax slice"
        >
          <path d={layers.midRidge} fill="#0a2019" />
        </svg>

        {/* Layer 3: Near pine forest */}
        <svg
          ref={nearRef}
          className="sb-forest-footer__svg"
          viewBox="0 0 1440 340"
          preserveAspectRatio="xMidYMax slice"
        >
          <path d={layers.nearRidge} fill="#071812" />
          {layers.nearTreePaths.map((d, idx) => (
            <path key={`near-${idx}`} d={d} fill="#071812" />
          ))}
        </svg>

        {/* Layer 4: Foreground pine forest (darkest depth anchor) */}
        <svg
          className="sb-forest-footer__svg"
          viewBox="0 0 1440 340"
          preserveAspectRatio="xMidYMax slice"
        >
          <path d={layers.foreRidge} fill="#040d0a" />
          {layers.foreTreePaths.map((d, idx) => (
            <path key={`fore-${idx}`} d={d} fill="#040d0a" />
          ))}
        </svg>
      </div>

      <div className="sb-forest-footer__base">
        <span>Discover · Develop · Demonstrate · Rise</span>
        <small>© {new Date().getFullYear()} ASCENDARY</small>
      </div>
    </footer>
  );
}
