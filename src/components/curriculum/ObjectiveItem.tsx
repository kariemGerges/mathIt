"use client";

import type { LearningObjective } from "@/lib/curriculum";

/** Props for a single learning objective row. */
export interface ObjectiveItemProps {
  /** The learning objective to display. */
  obj: LearningObjective;
}

/**
 * Renders one learning objective as a bullet row.
 * Shows the objective text and optional Indiana standard code (e.g. K.NS.1).
 */
export function ObjectiveItem({ obj }: ObjectiveItemProps) {
  return (
    <li className="flex gap-2 text-slate-700 text-sm md:text-base">
      <span className="text-slate-400 shrink-0">•</span>
      <span>{obj.text}</span>
      {obj.standardCode && (
        <span className="text-slate-500 text-xs shrink-0 font-mono" title="Indiana standard">
          {obj.standardCode}
        </span>
      )}
    </li>
  );
}
