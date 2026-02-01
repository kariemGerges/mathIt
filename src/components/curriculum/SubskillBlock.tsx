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
    <div className="ml-4 pl-4 border-l-2 border-slate-200">
      <h4 className="font-semibold text-slate-800 text-sm md:text-base mb-2">
        {subskill.name}
        {subskill.standardCode && (
          <span className="text-slate-500 text-xs font-mono ml-2">{subskill.standardCode}</span>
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
