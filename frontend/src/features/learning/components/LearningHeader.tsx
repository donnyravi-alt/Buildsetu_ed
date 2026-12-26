import type { ReactNode } from "react";
import { PageHeader } from "../../../components/ui/workspace";

export interface LearningHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
  meta?: ReactNode;
  actions?: ReactNode;
}

/**
 * Shared editorial header wrapper for Learning Workspace pages.
 */
export function LearningHeader({
  eyebrow = "Develop · Learning Workspace",
  title,
  description,
  meta,
  actions,
}: LearningHeaderProps) {
  return (
    <PageHeader
      eyebrow={eyebrow}
      title={title}
      description={description}
      badge={meta}
      actions={actions}
    />
  );
}
