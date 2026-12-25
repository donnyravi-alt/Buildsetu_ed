import { GlowSurface } from "./GlowSurface";

const INITIAL_DOMAINS = [
  {
    title: "Python",
    description: "Build fluency in the language behind modern software and AI.",
    focus: "Syntax, functions, scripting, and problem solving",
  },
  {
    title: "Data Structures & Algorithms",
    description: "Develop the reasoning skills required to solve unfamiliar problems.",
    focus: "Arrays, trees, graphs, and algorithmic complexity",
  },
  {
    title: "DBMS",
    description: "Understand how data is modelled, stored, queried, and protected.",
    focus: "Relational design, normalization, and transactions",
  },
  {
    title: "SQL",
    description: "Turn structured data into clear, reliable answers.",
    focus: "Joins, aggregation, subqueries, and query reasoning",
  },
] as const;

export function SkillDomainsSection() {
  return (
    <section className="sb-domains sb-section" id="domains">
      <div className="sb-domains__heading">
        <h2>
          Build depth in the
          <br />
          <span className="sb-accent-line">fundamentals</span>
        </h2>
        <p>
          Start with core computer science domains. Strengthen your foundation
          one concept at a time.
        </p>
      </div>
      <div className="sb-domain-grid">
        {INITIAL_DOMAINS.map((domain) => (
          <GlowSurface
            key={domain.title}
            variant="domain"
            className="sb-domain-card"
          >
            <h3>{domain.title}</h3>
            <p>{domain.description}</p>
            <span className="sb-domain-card__focus">{domain.focus}</span>
          </GlowSurface>
        ))}
      </div>
      <p className="sb-domain-note">
        Initial starting scope for CSE/IT students. Additional domains can be
        introduced as the platform grows.
      </p>
    </section>
  );
}
