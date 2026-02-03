"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GRADES } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', system-ui, sans-serif";

export default function GradesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-b-3xl border-b border-emerald-200/60 bg-emerald-50/80 px-4 pb-16 pt-12 dark:border-emerald-900/50 dark:bg-emerald-950/40 sm:px-6">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 dark:opacity-10"
          style={{ backgroundImage: `url(${IMAGES.gradesHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-50/90 dark:to-emerald-950/80" />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-3 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl"
            style={{ fontFamily: FONT_STACK }}
          >
            Choose a Grade
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-zinc-600 dark:text-zinc-400"
          >
            Select a grade to see topics and games. Kindergarten through 5th grade.
          </motion.p>
        </div>
      </section>

      {/* Grade cards */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GRADES.map((grade, i) => (
            <motion.li
              key={grade.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
              whileHover={{ y: -4 }}
            >
              {grade.available ? (
                <Link
                  href={`/grade/${grade.slug}`}
                  className="group flex min-h-[140px] flex-col justify-center rounded-2xl border border-emerald-200/80 bg-white p-6 shadow-sm transition hover:border-emerald-400 hover:bg-emerald-50 hover:shadow-md dark:border-emerald-800/60 dark:bg-white/5 dark:hover:border-emerald-600 dark:hover:bg-emerald-950/40"
                >
                  <span
                    className="font-semibold text-zinc-900 dark:text-white"
                    style={{ fontFamily: FONT_STACK }}
                  >
                    {grade.label}
                  </span>
                  {grade.description && (
                    <span className="mt-1 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
                      {grade.description}
                    </span>
                  )}
                  <span className="mt-3 inline-flex items-center text-sm font-medium text-emerald-600 dark:text-emerald-400 group-hover:underline">
                    Play now →
                  </span>
                </Link>
              ) : (
                <div className="flex min-h-[140px] flex-col justify-center rounded-2xl border border-zinc-200 bg-zinc-50/80 p-6 dark:border-zinc-700 dark:bg-zinc-800/40">
                  <span
                    className="font-semibold text-zinc-700 dark:text-zinc-300"
                    style={{ fontFamily: FONT_STACK }}
                  >
                    {grade.label}
                  </span>
                  <span className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                    Coming soon
                  </span>
                </div>
              )}
            </motion.li>
          ))}
        </ul>
      </section>
    </div>
  );
}
