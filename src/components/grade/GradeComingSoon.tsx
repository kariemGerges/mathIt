"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import type { GradeInfo } from "@/lib/constants";

/** Props for the "grade coming soon" view. */
export interface GradeComingSoonProps {
  /** The grade info (label is shown). */
  gradeInfo: GradeInfo;
}

/**
 * Shown when the grade exists but is not yet available (e.g. Grade 2, 3, 5).
 * Displays the grade label and a message to check back later.
 */
export function GradeComingSoon({ gradeInfo }: GradeComingSoonProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-center">
      <h1 className="font-display font-bold text-3xl text-slate-800 mb-4">{gradeInfo.label}</h1>
      <p className="text-slate-600 mb-6">This grade is coming soon. Check back later!</p>
      <Link href="/grades">
        <Button>Back to Grades</Button>
      </Link>
    </div>
  );
}
