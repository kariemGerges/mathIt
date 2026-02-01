"use client";

import type { GradeCurriculum } from "@/lib/curriculum";
import { DomainBlock } from "./DomainBlock";

/** Props for the full curriculum view. */
export interface CurriculumViewProps {
  /** The grade curriculum to display (K–5, with domains and objectives). */
  curriculum: GradeCurriculum;
}

/**
 * Renders the full Indiana Mathematics curriculum for a grade.
 * Shows a title, short description, and each domain as a card with skill areas,
 * subskills, and learning objectives (with standard codes where applicable).
 */
export function CurriculumView({ curriculum }: CurriculumViewProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="font-display font-bold text-2xl md:text-3xl text-slate-800 mb-2">
        {curriculum.label} — Indiana Mathematics
      </h1>
      <p className="text-slate-600 mb-8">
        Complete curriculum. Every learning objective is listed with its Indiana standard code where applicable.
      </p>
      <div className="space-y-2">
        {curriculum.domains.map((domain, i) => (
          <DomainBlock key={domain.id} domain={domain} index={i} />
        ))}
      </div>
    </div>
  );
}
