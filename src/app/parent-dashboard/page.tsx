"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { getProgress } from "@/lib/progress-store";
import type { ProgressState, GradeProgress } from "@/lib/progress-store";
import { IMAGES } from "@/lib/images";

const SKILL_LABELS: Record<string, string> = {
  addition: "Addition",
  subtraction: "Subtraction",
  placeValue: "Place Value",
  time: "Time",
  money: "Money",
};

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', system-ui, sans-serif";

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
      <div className="flex min-h-[50vh] items-center justify-center px-4" aria-live="polite">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <div
            className="h-10 w-10 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent"
            aria-hidden
          />
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Loading progress…</p>
        </motion.div>
      </div>
    );
  }

  const grade1 = progress.grade1 as GradeProgress | undefined;
  const hasAny = grade1 && Object.keys(grade1).length > 0;
  const totalTime = progress.totalTimeSpent ?? 0;

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-b-3xl border-b border-emerald-200/60 bg-emerald-50/80 px-4 pb-16 pt-12 dark:border-emerald-900/50 dark:bg-emerald-950/40 sm:px-6">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 dark:opacity-15"
          style={{ backgroundImage: `url(${IMAGES.progressHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-50/90 dark:to-emerald-950/80" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl"
            style={{ fontFamily: FONT_STACK }}
          >
            Progress
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-600 dark:text-zinc-400"
          >
            Read-only summary of practice on this device. No login required.
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="overflow-hidden rounded-2xl border border-emerald-200/80 bg-white shadow-sm dark:border-emerald-800/50 dark:bg-white/5"
        >
          <div className="border-b border-emerald-200/60 p-6 dark:border-emerald-800/50">
            <h2
              className="text-xl font-semibold text-zinc-900 dark:text-white"
              style={{ fontFamily: FONT_STACK }}
            >
              Grade 1
            </h2>
            {progress.lastGrade && (
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Last grade used: {progress.lastGrade}
              </p>
            )}
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              <strong>Total time spent:</strong> {formatTime(totalTime)}
            </p>
          </div>
          <div className="p-6">
            {!hasAny ? (
              <p className="text-zinc-500 dark:text-zinc-400">
                No games played yet. Start from{" "}
                <Link
                  href="/grade/1"
                  className="font-semibold text-emerald-600 underline decoration-emerald-500/50 underline-offset-2 hover:decoration-emerald-500 dark:text-emerald-400"
                >
                  Grade 1
                </Link>
                .
              </p>
            ) : (
              <ul className="space-y-4">
                {grade1 &&
                  Object.entries(grade1).map(([skill, data], i) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.05 }}
                      className="flex flex-wrap items-center gap-4 rounded-xl border border-emerald-200/60 bg-emerald-50/50 p-4 dark:border-emerald-800/50 dark:bg-emerald-950/30"
                    >
                      <span className="font-semibold text-zinc-900 dark:text-white">
                        {SKILL_LABELS[skill] ?? skill}
                      </span>
                      <span className="text-zinc-600 dark:text-zinc-400">
                        Accuracy: {data.accuracy}%
                      </span>
                      <span className="text-zinc-600 dark:text-zinc-400">
                        Time: {formatTime(data.timeSpent)}
                      </span>
                      {data.completed && (
                        <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                          Completed
                        </span>
                      )}
                    </motion.li>
                  ))}
              </ul>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <Link
            href="/grades"
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-emerald-500 bg-transparent px-6 py-3 font-semibold text-emerald-600 transition hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
          >
            Back to Grades
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
