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
    <li className="flex gap-2 text-sm text-zinc-700 dark:text-zinc-300 md:text-base">
      <span className="shrink-0 text-emerald-500">•</span>
      <span>{obj.text}</span>
      {obj.standardCode && (
        <span className="shrink-0 font-mono text-xs text-zinc-500 dark:text-zinc-400" title="Indiana standard">
          {obj.standardCode}
        </span>
      )}
    </li>
  );
}
