export interface AscendaryLogoProps {
  /** "wordmark" for dark/compact surfaces; "reference" renders the supplied brand sheet on light surfaces. */
  variant?: "wordmark" | "reference";
  tone?: "light" | "dark";
  size?: "sm" | "md";
  showTagline?: boolean;
  className?: string;
}

/** Reserved asset paths for future final SVG vector exports. */
export const ASCENDARY_BRAND_ASSETS = {
  markSvg: "/assets/brand/ascendary-mark.svg",
  fullSvg: "/assets/brand/ascendary-logo.svg",
  referenceImage: "/assets/brand/ascendary-logo-reference.jpg",
} as const;

export function AscendaryLogo({
  variant = "wordmark",
  tone = "light",
  size = "md",
  showTagline = false,
  className = "",
}: AscendaryLogoProps) {
  if (variant === "reference") {
    return (
      <span className={`inline-flex items-center ${className}`}>
        <img
          src={ASCENDARY_BRAND_ASSETS.referenceImage}
          alt="ASCENDARY — Discover, Develop, Demonstrate, Rise"
          className={size === "sm" ? "h-8 w-auto object-contain" : "h-10 w-auto object-contain"}
        />
      </span>
    );
  }

  const textColor = tone === "light" ? "text-[#F7F5EF]" : "text-[#153D32]";
  const taglineColor = tone === "light" ? "text-[#B7CDB9]" : "text-[#68746D]";
  const titleSize = size === "sm" ? "text-[15px]" : "text-[18px]";

  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span
        className={`font-display font-extrabold tracking-[0.14em] uppercase ${titleSize} ${textColor}`}
      >
        ASCENDARY
      </span>
      {showTagline && (
        <span
          className={`mt-1 font-mono text-[8px] tracking-[0.14em] uppercase ${taglineColor}`}
        >
          Discover · Develop · Demonstrate · Rise
        </span>
      )}
    </span>
  );
}
