"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md rounded-2xl border border-emerald-200/80 bg-white p-10 shadow-sm dark:border-emerald-800/50 dark:bg-white/5"
      >
        <h1 className="mb-2 text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl">
          Page not found
        </h1>
        <p className="mb-8 text-zinc-600 dark:text-zinc-400">
          The page you’re looking for doesn’t exist or was moved.
        </p>
        <Link
          href="/"
          className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-emerald-600 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        >
          Back to Math IT
        </Link>
      </motion.div>
    </div>
  );
}
