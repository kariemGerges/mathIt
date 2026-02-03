"use client";

import type { Subskill } from "@/lib/curriculum";
import { ObjectiveItem } from "./ObjectiveItem";

/** Props for a subskill block (name + list of learning objectives). */
export interface SubskillBlockProps {
  /** The subskill to render. */
  subskill: Subskill;
}

/**
 * Renders one subskill: its name (with optional standard code) and a list of
 * learning objectives. Uses a left border for visual hierarchy.
 */
export function SubskillBlock({ subskill }: SubskillBlockProps) {
  return (
    <div className="ml-4 border-l-2 border-emerald-200 pl-4 dark:border-emerald-800/60">
      <h4 className="mb-2 font-semibold text-zinc-900 text-sm dark:text-white md:text-base">
        {subskill.name}
        {subskill.standardCode && (
          <span className="ml-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">{subskill.standardCode}</span>
        )}
      </h4>
      <ul className="space-y-1.5">
        {subskill.objectives.map((obj) => (
          <ObjectiveItem key={obj.id} obj={obj} />
        ))}
      </ul>
    </div>
  );
}
