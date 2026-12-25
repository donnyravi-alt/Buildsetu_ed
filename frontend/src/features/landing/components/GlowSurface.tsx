import type { ComponentPropsWithoutRef, PointerEvent, ReactNode } from "react";
import { useRef } from "react";
import "./glow-surface.css";

export type GlowVariant =
  | "quiet"
  | "brass"
  | "sage"
  | "editorial"
  | "technical"
  | "evidence"
  | "finishing"
  | "domain";

interface GlowSurfaceProps extends ComponentPropsWithoutRef<"article"> {
  variant?: GlowVariant;
  children: ReactNode;
}

/**
 * Reusable surface component with restrained pointer-tracked brass/sage border glow.
 * Updates CSS custom properties directly via DOM ref (zero React re-renders).
 */
export function GlowSurface({
  variant = "quiet",
  className = "",
  children,
  onPointerMove,
  ...rest
}: GlowSurfaceProps) {
  const ref = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (el && e.pointerType === "mouse") {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--glow-x", `${(e.clientX - rect.left).toFixed(1)}px`);
      el.style.setProperty("--glow-y", `${(e.clientY - rect.top).toFixed(1)}px`);
    }
    onPointerMove?.(e);
  };

  return (
    <article
      ref={ref}
      className={`sb-glow sb-glow--${variant} ${className}`.trim()}
      onPointerMove={handlePointerMove}
      {...rest}
    >
      {children}
    </article>
  );
}
