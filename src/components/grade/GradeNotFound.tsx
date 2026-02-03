"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', system-ui, sans-serif";

export function GradeNotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-2xl border border-emerald-200/80 bg-white p-10 shadow-sm dark:border-emerald-800/50 dark:bg-white/5"
      >
        <h1
          className="mb-2 text-2xl font-bold text-zinc-900 dark:text-white"
          style={{ fontFamily: FONT_STACK }}
        >
          Grade not found
        </h1>
        <p className="mb-8 text-zinc-600 dark:text-zinc-400">
          The grade you’re looking for doesn’t exist or was moved.
        </p>
        <Link
          href="/grades"
          className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-emerald-600"
        >
          Back to Grades
        </Link>
      </motion.div>
    </div>
  );
}
