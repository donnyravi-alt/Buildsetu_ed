import "./landing-page.css";
import { AmbientNetworkCanvas } from "./components/AmbientNetworkCanvas";
import { ChallengeSection } from "./components/ChallengeSection";
import { CinematicIntroSection } from "./components/CinematicIntroSection";
import { CursorRippleLayer } from "./components/CursorRippleLayer";
import { FinalCtaSection } from "./components/FinalCtaSection";
import { HeroSection } from "./components/HeroSection";
import { LandingFooter } from "./components/LandingFooter";
import { LearningComparisonSection } from "./components/LearningComparisonSection";
import { MethodSection } from "./components/MethodSection";
import { SkillDomainsSection } from "./components/SkillDomainsSection";

export function LandingPage() {
  return (
    <main className="skillbridge-landing">
      <AmbientNetworkCanvas />
      <CursorRippleLayer />
      <HeroSection />
      <CinematicIntroSection />
      <ChallengeSection />
      <LearningComparisonSection />
      <MethodSection />
      <SkillDomainsSection />
      <FinalCtaSection />
      <LandingFooter />
    </main>
  );
}
