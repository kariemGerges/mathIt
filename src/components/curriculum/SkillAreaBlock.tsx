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
      <h3 className="mb-3 font-bold text-emerald-700 text-base dark:text-emerald-400 md:text-lg">
        {area.name}
        {area.standardCode && (
          <span className="ml-2 font-mono text-sm font-normal text-zinc-500 dark:text-zinc-400">{area.standardCode}</span>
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
