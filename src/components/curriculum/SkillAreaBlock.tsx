"use client";

import type { SkillArea } from "@/lib/curriculum";
import { SubskillBlock } from "./SubskillBlock";

/** Props for a skill area block (heading + subskills). */
export interface SkillAreaBlockProps {
  /** The skill area to render. */
  area: SkillArea;
}

/**
 * Renders one skill area: its name (with optional standard code) and all
 * subskills. Used inside a domain section.
 */
export function SkillAreaBlock({ area }: SkillAreaBlockProps) {
  return (
    <div className="mb-6">
      <h3 className="font-bold text-primary text-base md:text-lg mb-3">
        {area.name}
        {area.standardCode && (
          <span className="text-slate-500 text-sm font-mono font-normal ml-2">{area.standardCode}</span>
        )}
      </h3>
      <div className="space-y-4">
        {area.subskills.map((sub) => (
          <SubskillBlock key={sub.id} subskill={sub} />
        ))}
      </div>
    </div>
  );
}
