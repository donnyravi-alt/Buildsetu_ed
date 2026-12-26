import type { ReactNode } from "react";
import { PageHeader } from "../../../components/ui/workspace";

export interface IntelligenceHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
  badge?: ReactNode;
  actions?: ReactNode;
}

/**
 * Shared header wrapper reusing PageHeader for uniform Skill Intelligence Centre typography.
 */
export function IntelligenceHeader({
  eyebrow = "Discover · Skill Intelligence Centre",
  title,
  description,
  badge,
  actions,
}: IntelligenceHeaderProps) {
  return (
    <PageHeader
      eyebrow={eyebrow}
      title={title}
      description={description}
      badge={badge}
      actions={actions}
    />
  );
}
