import { CheckCircle2, Compass, Layers, TrendingUp } from "lucide-react";
import type { GlowVariant } from "./GlowSurface";
import { GlowSurface } from "./GlowSurface";

const METHOD_STEPS: ReadonlyArray<{
  stage: string;
  title: string;
  description: string;
  variant: GlowVariant;
  className: string;
  icon: typeof Compass;
}> = [
  {
    stage: "Discover",
    title: "Assess where you stand",
    description:
      "Pinpoint strengths and priority gaps through structured, domain-specific diagnostics.",
    variant: "editorial",
    className: "sb-step-card sb-step-card--editorial",
    icon: Compass,
  },
  {
    stage: "Develop",
    title: "Learn with intention",
    description:
      "Convert identified gaps into focused study actions and deliberate hands-on practice.",
    variant: "technical",
    className: "sb-step-card sb-step-card--technical",
    icon: Layers,
  },
  {
    stage: "Demonstrate",
    title: "Verify real ability",
    description:
      "Prove what you know through objective, repeatable Python and SQL evaluation.",
    variant: "evidence",
    className: "sb-step-card sb-step-card--evidence",
    icon: CheckCircle2,
  },
  {
    stage: "Rise",
    title: "Move with clarity",
    description:
      "Use verified evidence of progress to decide what to strengthen and showcase next.",
    variant: "finishing",
    className: "sb-step-card sb-step-card--finishing",
    icon: TrendingUp,
  },
];

export function MethodSection() {
  return (
    <section className="sb-method sb-section" id="method">
      <div className="sb-method__layout">
        <div className="sb-method__heading">
          <h2>
            Progress with
            <br />
            <span className="sb-accent-line">purpose</span>
          </h2>
          <p>
            Four connected stages — Discover, Develop, Demonstrate, Rise —
            designed as one continuous loop toward measurable technical readiness.
          </p>
          <p className="sb-method__note">
            Every cycle begins with honest diagnosis and closes with objective
            proof of improvement.
          </p>
        </div>

        <div className="sb-method__steps">
          {METHOD_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <GlowSurface
                key={step.stage}
                variant={step.variant}
                className={step.className}
              >
                <div className="sb-step-card__head">
                  <h3 className="sb-step-card__stage">{step.stage}</h3>
                  <Icon size={16} className="sb-step-card__icon" aria-hidden="true" />
                </div>
                <p className="sb-step-card__lead">{step.title}</p>
                <p>{step.description}</p>
              </GlowSurface>
            );
          })}
        </div>
      </div>
    </section>
  );
}
