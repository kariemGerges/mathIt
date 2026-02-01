"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { GameDef, GradeInfo } from "@/lib/constants";

/** Grade 1 topic list (for display on the overview). */
const GRADE_1_TOPICS = [
  "Addition within 20",
  "Subtraction within 20",
  "Place value (tens & ones)",
  "Time (hour & half-hour)",
  "Money (pennies, nickels, dimes)",
];

/** Props for the Grade 1 overview (topics + games). */
export interface Grade1OverviewProps {
  /** Grade info for title and description. */
  gradeInfo: GradeInfo;
  /** Games to show (e.g. Grade 1 games from constants). */
  games: GameDef[];
}

/**
 * Renders the Grade 1 overview: animated title, optional description,
 * topics list, and a grid of game cards. Used when the grade has no full
 * curriculum view (e.g. Grade 1 in the current app).
 */
export function Grade1Overview({ gradeInfo, games }: Grade1OverviewProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display font-bold text-3xl md:text-4xl text-slate-800 mb-2"
      >
        {gradeInfo.label}
      </motion.h1>
      {gradeInfo.description && (
        <p className="text-slate-600 mb-8">{gradeInfo.description}</p>
      )}

      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-slate-800 mb-4">Topics</h2>
        <ul className="list-disc list-inside text-slate-600 space-y-2">
          {GRADE_1_TOPICS.map((topic, i) => (
            <motion.li
              key={topic}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
            >
              {topic}
            </motion.li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display font-bold text-xl text-slate-800 mb-4">Games</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {games.map((game, i) => (
            <motion.li
              key={game.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.08 }}
            >
              <Link
                href={`/game/${game.id}`}
                className="block p-6 rounded-2xl bg-white border-2 border-primary text-primary shadow-md hover:shadow-lg hover:bg-primary hover:text-white transition-all"
              >
                <span className="font-display font-bold text-lg">{game.name}</span>
                <p className="text-sm mt-2 opacity-90">{game.description}</p>
                <span className="text-sm mt-2 inline-block">Play →</span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </section>
    </div>
  );
}
