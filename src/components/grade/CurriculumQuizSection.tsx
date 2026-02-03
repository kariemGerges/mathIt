"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { GradeCurriculum } from "@/lib/curriculum";

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', system-ui, sans-serif";

export interface CurriculumQuizSectionProps {
  curriculum: GradeCurriculum;
  quizGameId: string | null;
}

export function CurriculumQuizSection({ curriculum, quizGameId }: CurriculumQuizSectionProps) {
  return (
    <section className="border-t border-emerald-200/60 bg-emerald-50/50 px-4 py-12 dark:border-emerald-900/50 dark:bg-emerald-950/30 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2
            className="mb-2 text-xl font-semibold text-zinc-900 dark:text-white"
            style={{ fontFamily: FONT_STACK }}
          >
            Question games
          </h2>
          <p className="mb-6 text-zinc-600 dark:text-zinc-400">
            Practice every learning objective with quiz questions. Play the full quiz or by domain.
          </p>
          <div className="mb-8 flex flex-wrap gap-4">
            {quizGameId && (
              <>
                <Link
                  href={`/game/${quizGameId}`}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white shadow-md shadow-emerald-500/30 transition hover:bg-emerald-600"
                >
                  Play full curriculum quiz
                </Link>
                <Link
                  href={`/game/${quizGameId}?max=15`}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-emerald-500 bg-transparent px-6 py-3 font-semibold text-emerald-600 transition hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
                >
                  Quick quiz (15 questions)
                </Link>
              </>
            )}
          </div>
          <h3 className="mb-3 font-semibold text-zinc-900 dark:text-white">
            Practice by domain
          </h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {curriculum.domains.map((domain, i) => (
              <motion.li
                key={domain.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.04 }}
              >
                <Link
                  href={quizGameId ? `/game/${quizGameId}?domain=${domain.id}` : "#"}
                  className="block rounded-xl border border-emerald-200/80 bg-white px-4 py-3 font-medium text-emerald-700 transition hover:border-emerald-400 hover:bg-emerald-50 dark:border-emerald-800/50 dark:bg-white/5 dark:text-emerald-300 dark:hover:bg-emerald-950/50"
                >
                  {domain.name}
                </Link>
              </motion.li>
            ))}
          </ul>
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
      </div>
    </section>
  );
}
