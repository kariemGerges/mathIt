"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { getProgress } from "@/lib/progress-store";
import type { ProgressState, GradeProgress } from "@/lib/progress-store";
import { Button } from "@/components/ui/Button";

const SKILL_LABELS: Record<string, string> = {
  addition: "Addition",
  subtraction: "Subtraction",
  placeValue: "Place Value",
  time: "Time",
  money: "Money",
};

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m === 0) return `${s} sec`;
  return `${m} min ${s} sec`;
}

export default function ParentDashboardPage() {
  const [progress, setProgress] = useState<ProgressState | null>(null);

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  if (progress === null) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <p className="text-slate-600">Loading progress…</p>
      </div>
    );
  }

  const grade1 = progress.grade1 as GradeProgress | undefined;
  const hasAny = grade1 && Object.keys(grade1).length > 0;
  const totalTime = progress.totalTimeSpent ?? 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display font-bold text-3xl md:text-4xl text-slate-800 mb-2"
      >
        Progress
      </motion.h1>
      <p className="text-slate-600 mb-8">
        Read-only summary of practice on this device. No login required.
      </p>

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8 mb-8"
      >
        <h2 className="font-display font-bold text-xl text-slate-800 mb-4">Grade 1</h2>
        {progress.lastGrade && (
          <p className="text-slate-600 mb-4">Last grade used: {progress.lastGrade}</p>
        )}
        <p className="text-slate-600 mb-4">
          <strong>Total time spent:</strong> {formatTime(totalTime)}
        </p>

        {!hasAny ? (
          <p className="text-slate-500">No games played yet. Start from <Link href="/grade/1" className="text-primary font-semibold underline">Grade 1</Link>.</p>
        ) : (
          <ul className="space-y-4">
            {grade1 && Object.entries(grade1).map(([skill, data]) => (
              <li key={skill} className="flex flex-wrap items-center gap-4 p-4 rounded-xl bg-slate-50">
                <span className="font-semibold text-slate-800">{SKILL_LABELS[skill] ?? skill}</span>
                <span className="text-slate-600">Accuracy: {data.accuracy}%</span>
                <span className="text-slate-600">Time: {formatTime(data.timeSpent)}</span>
                {data.completed && <span className="text-success font-medium">Completed</span>}
              </li>
            ))}
          </ul>
        )}
      </motion.section>

      <Link href="/grades"><Button variant="outline">Back to Grades</Button></Link>
    </div>
  );
}
