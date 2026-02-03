"use client";

import { motion } from "framer-motion";
import type { Domain } from "@/lib/curriculum";
import { SkillAreaBlock } from "./SkillAreaBlock";

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', system-ui, sans-serif";

export interface DomainBlockProps {
  domain: Domain;
  index: number;
}

export function DomainBlock({ domain, index }: DomainBlockProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="overflow-hidden rounded-2xl border border-emerald-200/80 bg-white shadow-sm dark:border-emerald-800/50 dark:bg-white/5"
    >
      <h2
        className="border-b border-emerald-200/60 bg-emerald-50/50 px-6 py-4 text-xl font-bold text-zinc-900 dark:border-emerald-800/50 dark:bg-emerald-950/30 dark:text-white md:text-2xl"
        style={{ fontFamily: FONT_STACK }}
      >
        {domain.name}
      </h2>
      <div className="space-y-6 p-6 md:p-8">
        {domain.skillAreas.map((area) => (
          <SkillAreaBlock key={area.id} area={area} />
        ))}
      </div>
    </motion.section>
  );
}
