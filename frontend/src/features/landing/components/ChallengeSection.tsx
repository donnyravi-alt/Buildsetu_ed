import type { GlowVariant } from "./GlowSurface";
import { GlowSurface } from "./GlowSurface";

const CHALLENGE_PILLARS: ReadonlyArray<{
  title: string;
  description: string;
  variant: GlowVariant;
  className: string;
}> = [
  {
    title: "Baseline",
    description:
      "Replace guesswork with a structured view of what you already know and what needs attention.",
    variant: "quiet",
    className: "sb-pillar-card sb-pillar-card--quiet",
  },
  {
    title: "Focus",
    description:
      "Spend study hours on meaningful skill gaps rather than repeating concepts you have mastered.",
    variant: "brass",
    className: "sb-pillar-card sb-pillar-card--brass",
  },
  {
    title: "Evidence",
    description:
      "Verify progress through real code and query execution instead of passive completion checklists.",
    variant: "sage",
    className: "sb-pillar-card sb-pillar-card--sage",
  },
];

export function ChallengeSection() {
  return (
    <section className="sb-intro sb-section" id="approach">
      <div className="sb-intro__grid">
        <h2>
          Effort is important
          <br />
          <span className="sb-accent-line">Direction changes everything</span>
        </h2>
        <div className="sb-intro__copy">
          <p>
            Students spend hours learning, practising, and preparing. Without a
            reliable picture of what they actually understand, it is hard to know
            where to focus next.
          </p>
          <p>
            ASCENDARY turns that uncertainty into a structured path forward,
            grounded in objective evidence of what you can build and solve.
          </p>
        </div>
      </div>

      <div className="sb-pillar-grid">
        {CHALLENGE_PILLARS.map((pillar) => (
          <GlowSurface
            key={pillar.title}
            variant={pillar.variant}
            className={pillar.className}
          >
            <span className="sb-pillar-card__accent" aria-hidden="true" />
            <h3>{pillar.title}</h3>
            <p>{pillar.description}</p>
          </GlowSurface>
        ))}
      </div>
    </section>
  );
}
