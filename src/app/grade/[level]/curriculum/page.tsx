"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { getCurriculum } from "@/lib/curriculum";
import { CurriculumView } from "@/components/CurriculumView";
import { GRADES } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', system-ui, sans-serif";

export default function GradeCurriculumPage() {
  const params = useParams();
  const level = (params?.level as string) ?? "";
  const curriculum = getCurriculum(level);
  const gradeInfo = GRADES.find((g) => g.slug === level);

  if (!curriculum || !gradeInfo) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-emerald-200/80 bg-white p-10 shadow-sm dark:border-emerald-800/50 dark:bg-white/5"
        >
          <p className="mb-6 text-zinc-600 dark:text-zinc-400">
            Curriculum not available for this grade.
          </p>
          <Link
            href="/grades"
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white transition hover:bg-emerald-600"
          >
            Back to Grades
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-12">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-b-3xl border-b border-emerald-200/60 bg-emerald-50/80 px-4 pb-12 pt-8 dark:border-emerald-900/50 dark:bg-emerald-950/40 sm:px-6">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 dark:opacity-10"
          style={{ backgroundImage: `url(${IMAGES.curriculum})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-50/90 dark:to-emerald-950/80" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <Link
            href={`/grade/${level}`}
            className="mb-6 inline-flex items-center gap-2 font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            ← Back to {gradeInfo.label}
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-2 text-2xl font-bold tracking-tight text-zinc-900 dark:text-white md:text-3xl"
            style={{ fontFamily: FONT_STACK }}
          >
            {curriculum.label} — Curriculum
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-600 dark:text-zinc-400"
          >
            Indiana Mathematics. Every learning objective with its standard code.
          </motion.p>
        </div>
      </section>

      <CurriculumView curriculum={curriculum} />

      <div className="mx-auto max-w-4xl px-4 mt-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Link
            href={`/grade/${level}`}
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-emerald-500 bg-transparent px-6 py-3 font-semibold text-emerald-600 transition hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
          >
            Back to {gradeInfo.label}
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
