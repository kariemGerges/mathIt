"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { GameDef, GradeInfo } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', system-ui, sans-serif";

const GRADE_1_TOPICS = [
  "Addition within 20",
  "Subtraction within 20",
  "Place value (tens & ones)",
  "Time (hour & half-hour)",
  "Money (pennies, nickels, dimes)",
];

export interface Grade1OverviewProps {
  gradeInfo: GradeInfo;
  games: GameDef[];
}

export function Grade1Overview({ gradeInfo, games }: Grade1OverviewProps) {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-b-3xl border-b border-emerald-200/60 bg-emerald-50/80 px-4 pb-12 pt-10 dark:border-emerald-900/50 dark:bg-emerald-950/40 sm:px-6">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 dark:opacity-10"
          style={{ backgroundImage: `url(${IMAGES.games})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-50/90 dark:to-emerald-950/80" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl"
            style={{ fontFamily: FONT_STACK }}
          >
            {gradeInfo.label}
          </motion.h1>
          {gradeInfo.description && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-zinc-600 dark:text-zinc-400"
            >
              {gradeInfo.description}
            </motion.p>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        {/* Topics */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-12 rounded-2xl border border-emerald-200/80 bg-white p-6 shadow-sm dark:border-emerald-800/50 dark:bg-white/5 md:p-8"
        >
          <h2
            className="mb-4 text-xl font-semibold text-zinc-900 dark:text-white"
            style={{ fontFamily: FONT_STACK }}
          >
            Topics
          </h2>
          <ul className="space-y-2">
            {GRADE_1_TOPICS.map((topic, i) => (
              <motion.li
                key={topic}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.04 }}
                className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                {topic}
              </motion.li>
            ))}
          </ul>
        </motion.section>

        {/* Games */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <h2
            className="mb-4 text-xl font-semibold text-zinc-900 dark:text-white"
            style={{ fontFamily: FONT_STACK }}
          >
            Games
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {games.map((game, i) => (
              <motion.li
                key={game.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.06 }}
                whileHover={{ y: -4 }}
              >
                <Link
                  href={`/game/${game.id}`}
                  className="group block rounded-2xl border border-emerald-200/80 bg-white p-6 shadow-sm transition hover:border-emerald-400 hover:bg-emerald-50 hover:shadow-md dark:border-emerald-800/50 dark:bg-white/5 dark:hover:border-emerald-600 dark:hover:bg-emerald-950/40"
                >
                  <span className="font-semibold text-zinc-900 dark:text-white">
                    {game.name}
                  </span>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
                    {game.description}
                  </p>
                  <span className="mt-3 inline-flex items-center text-sm font-medium text-emerald-600 dark:text-emerald-400 group-hover:underline">
                    Play →
                  </span>
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.section>
      </div>
    </div>
  );
}
