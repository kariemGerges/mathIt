"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { GradeInfo } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', system-ui, sans-serif";

export interface GradeComingSoonProps {
  gradeInfo: GradeInfo;
}

export function GradeComingSoon({ gradeInfo }: GradeComingSoonProps) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-emerald-200/80 bg-white shadow-lg dark:border-emerald-800/50 dark:bg-white/5"
      >
        <div className="relative h-40 overflow-hidden bg-emerald-100 dark:bg-emerald-950/50">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
            style={{ backgroundImage: `url(${IMAGES.comingSoon})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent dark:from-white/5" />
        </div>
        <div className="p-8 text-center">
          <h1
            className="mb-3 text-2xl font-bold text-zinc-900 dark:text-white"
            style={{ fontFamily: FONT_STACK }}
          >
            {gradeInfo.label}
          </h1>
          <p className="mb-8 text-zinc-600 dark:text-zinc-400">
            This grade is coming soon. Check back later!
          </p>
          <Link
            href="/grades"
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-emerald-600"
          >
            Back to Grades
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
