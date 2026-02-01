"use client";

import Link from "next/link";

/**
 * Shown when the grade slug in the URL does not match any known grade.
 * Renders a short message and a link back to the grades list.
 */
export function GradeNotFound() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-center">
      <p className="text-slate-600">Grade not found.</p>
      <Link href="/grades" className="text-primary font-semibold mt-4 inline-block">
        Back to Grades
      </Link>
    </div>
  );
}
