import type { ReactNode } from "react";

export type PageContainerWidth = "default" | "wide" | "full";

export interface PageContainerProps {
  children: ReactNode;
  /** Controls horizontal measure so split-pane modules (e.g. Assessments) fit cleanly. */
  width?: PageContainerWidth;
  className?: string;
}

const WIDTH_CLASSES: Record<PageContainerWidth, string> = {
  default: "max-w-[1240px]",
  wide: "max-w-[1520px]",
  full: "max-w-none",
};

/**
 * Shared content container for authenticated workspace views.
 * Applies a consistent 4px/8px horizontal and vertical padding scale across viewports.
 */
export function PageContainer({
  children,
  width = "default",
  className = "",
}: PageContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8 ${WIDTH_CLASSES[width]} ${className}`}
    >
      {children}
    </div>
  );
}
