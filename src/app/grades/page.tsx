"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GRADES } from "@/lib/constants";

export default function GradesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display font-bold text-3xl md:text-4xl text-slate-800 mb-2"
      >
        Choose a Grade
      </motion.h1>
      <p className="text-slate-600 mb-10">Select a grade to see topics and games.</p>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GRADES.map((grade, i) => (
          <motion.li
            key={grade.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            {grade.available ? (
              <Link
                href={`/grade/${grade.slug}`}
                className="block p-6 rounded-2xl bg-white border-2 border-primary text-primary shadow-md hover:shadow-lg hover:bg-primary hover:text-white transition-all min-h-[120px] flex flex-col justify-center"
              >
                <span className="font-display font-bold text-xl">{grade.label}</span>
                <span className="text-sm mt-1 opacity-90">Play now →</span>
              </Link>
            ) : (
              <div className="block p-6 rounded-2xl bg-slate-100 border-2 border-slate-200 text-slate-500 min-h-[120px] flex flex-col justify-center">
                <span className="font-display font-bold text-xl">{grade.label}</span>
                <span className="text-sm mt-1">Coming Soon</span>
              </div>
            )}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
