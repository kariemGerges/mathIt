"use client";

import type { GradeCurriculum } from "@/lib/curriculum";
import { DomainBlock } from "./DomainBlock";

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', system-ui, sans-serif";

export interface CurriculumViewProps {
  curriculum: GradeCurriculum;
}

export function CurriculumView({ curriculum }: CurriculumViewProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="space-y-4">
        {curriculum.domains.map((domain, i) => (
          <DomainBlock key={domain.id} domain={domain} index={i} />
        ))}
      </div>
    </div>
  );
}
