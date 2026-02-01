"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const HERO_BG =
  "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1920&q=80";

const IMAGES = {
  standards:
    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=600&q=80",
  noAccount:
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80",
  safeSimple:
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80",
  parents:
    "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80",
  gradesPreview:
    "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80",
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-4 py-20 text-center sm:px-6">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${HERO_BG})` }}
        />
        <div className="absolute inset-0 bg-emerald-900/75 dark:bg-emerald-950/85" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="mb-4 inline-block rounded-full border border-emerald-400/40 bg-white/10 px-4 py-1.5 text-sm font-medium text-emerald-100 backdrop-blur-sm"
              style={{
                fontFamily:
                  "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif",
              }}
            >
              Kindergarten through 5th grade, aligned to Indiana standards
            </span>
            <h1
              className="mb-5 text-4xl font-bold tracking-tight text-white drop-shadow-sm sm:text-5xl md:text-6xl lg:text-7xl"
              style={{
                fontFamily:
                  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', system-ui, sans-serif",
              }}
            >
              Math IT
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-emerald-50/95 sm:text-xl">
              Learn math the fun way. Pick a grade, play games, and build skills
              — no login required.
            </p>
            <motion.div
              className="flex flex-col items-center justify-center gap-4 sm:flex-row"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <Link
                href="/grades"
                className="inline-flex min-h-[52px] min-w-[44px] items-center justify-center rounded-xl bg-white px-8 py-4 text-base font-semibold text-emerald-700 shadow-lg shadow-black/20 transition hover:bg-emerald-50 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-900"
              >
                Start learning
              </Link>
              
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features / value props */}
      <section
        className="border-t border-emerald-200/60 bg-emerald-50/50 px-4 py-16 dark:border-emerald-900/50 dark:bg-emerald-950/30 sm:px-6"
        style={{
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif",
        }}
      >
        <div className="mx-auto max-w-5xl">
          <motion.h2
            className="mb-10 text-center text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-3xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Why Math IT?
          </motion.h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                title: "Standards-aligned",
                body: "Games and practice match Indiana math standards for kindergarten through 5th grade so learning stays on track.",
                image: IMAGES.standards,
                imageAlt: "Books and learning materials aligned to standards",
                icon: (
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                ),
              },
              {
                title: "No account needed",
                body: "Pick a grade and play. Progress is saved on this device so you can pick up anytime.",
                image: IMAGES.noAccount,
                imageAlt: "Child learning and studying",
                icon: (
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                ),
              },
              {
                title: "Safe & simple",
                body: "Built for parents and caregivers. Check the Progress page anytime to see how your child is doing.",
                image: IMAGES.safeSimple,
                imageAlt: "Children learning together in a safe environment",
                icon: (
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-7 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-7 0h6"
                  />
                ),
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="overflow-hidden rounded-2xl border border-emerald-200/80 bg-white/80 shadow-sm backdrop-blur-sm dark:border-emerald-800/50 dark:bg-white/5"
              >
                <div className="relative h-40 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent dark:from-zinc-900/60" />
                </div>
                <div className="p-6">
                  <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden>
                      {item.icon}
                    </svg>
                  </span>
                  <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* See what you'll learn — visual section */}
      <section className="border-t border-emerald-200/60 bg-white px-4 py-16 dark:border-emerald-900/50 dark:bg-zinc-900/50 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <motion.div
            className="overflow-hidden rounded-2xl border border-emerald-200/60 bg-emerald-50/50 shadow-lg dark:border-emerald-800/50 dark:bg-emerald-950/30"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid min-h-[280px] grid-cols-1 md:grid-cols-2">
              <div className="relative min-h-[200px] md:min-h-0">
                <img
                  src={IMAGES.gradesPreview}
                  alt="Math concepts and numbers — kindergarten through 5th grade"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-emerald-900/40 dark:bg-emerald-950/60" />
              </div>
              <div className="flex flex-col justify-center px-6 py-8 md:px-10">
                <h2
                  className="mb-3 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white"
                  style={{
                    fontFamily:
                      "-apple-system, BlinkMacSystemFont, 'SF Pro Display', system-ui, sans-serif",
                  }}
                >
                  See what you&apos;ll learn
                </h2>
                <p className="mb-6 text-zinc-600 dark:text-zinc-400">
                  From counting and shapes to place value and operations — pick a
                  grade and explore games built for kindergarten through 5th
                  grade.
                </p>
                <Link
                  href="/grades"
                  className="inline-flex w-fit min-h-[44px] items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 text-base font-semibold text-white shadow-md shadow-emerald-500/30 transition hover:bg-emerald-600 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                >
                  Browse grades
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* For parents CTA */}
      <section className="border-t border-emerald-200/60 bg-emerald-50/50 px-4 py-16 dark:border-emerald-900/50 dark:bg-emerald-950/20 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <motion.div
            className="overflow-hidden rounded-2xl border border-emerald-200/80 bg-white shadow-lg dark:border-emerald-800/50 dark:bg-zinc-900/50"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="flex flex-col justify-center px-6 py-10 md:px-10 md:py-12">
                <h2
                  className="mb-4 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-3xl"
                  style={{
                    fontFamily:
                      "-apple-system, BlinkMacSystemFont, 'SF Pro Display', system-ui, sans-serif",
                  }}
                >
                  For parents & caregivers
                </h2>
                <p className="mb-8 text-zinc-600 dark:text-zinc-400">
                  Math IT helps your child practice math from kindergarten
                  through 5th grade at home. Games cover addition, subtraction,
                  place value, time, and money. Progress is saved on this device
                  — check the{" "}
                  <Link
                    href="/parent-dashboard"
                    className="font-semibold text-emerald-600 underline decoration-emerald-500/50 underline-offset-2 hover:decoration-emerald-500 dark:text-emerald-400"
                  >
                    Progress
                  </Link>{" "}
                  page anytime. No account needed — safe, simple, and free.
                </p>
                <Link
                  href="/parent-dashboard"
                  className="inline-flex min-h-[48px] w-fit items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 text-base font-semibold text-white shadow-md shadow-emerald-500/30 transition hover:bg-emerald-600 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                >
                  View progress
                </Link>
              </div>
              <div className="relative min-h-[260px] bg-emerald-100 md:min-h-0 dark:bg-emerald-950/50">
                <img
                  src={IMAGES.parents}
                  alt="Parent and child learning together"
                  className="absolute inset-0 h-full w-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.onerror = null;
                    target.src = IMAGES.noAccount;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white via-white/60 to-transparent dark:from-zinc-900 dark:via-zinc-900/80 dark:to-transparent md:bg-gradient-to-l" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
