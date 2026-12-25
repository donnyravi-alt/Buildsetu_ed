import type { ReactNode } from "react";

export type PageContainerWidth = "default" | "wide" | "full";

export interface PageContainerProps {
  children: ReactNode;
  /** Controls horizontal measure so future split-pane modules (e.g. Assessments) fit cleanly. */
  width?: PageContainerWidth;
  className?: string;
}

const WIDTH_CLASSES: Record<PageContainerWidth, string> = {
  default: "max-w-[1240px]",
  wide: "max-w-[1480px]",
  full: "max-w-none",
};

/**
 * Shared content container for authenticated workspace views.
 * Provides consistent horizontal padding, vertical rhythm, and measure across viewports.
 */
export function PageContainer({
  children,
  width = "default",
  className = "",
}: PageContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-4 py-6 sm:px-6 sm:py-8 lg:px-8 ${WIDTH_CLASSES[width]} ${className}`}
    >
      {children}
    </div>
  );
}
