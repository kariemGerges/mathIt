"use client";

import { motion } from "framer-motion";
import type { Domain } from "@/lib/curriculum";
import { SkillAreaBlock } from "./SkillAreaBlock";

/** Props for a domain section card. */
export interface DomainBlockProps {
  /** The domain to render (e.g. "Number Sense", "Algebra"). */
  domain: Domain;
  /** Index used for staggered entrance animation. */
  index: number;
}

/**
 * Renders one curriculum domain as a card: title and all skill areas.
 * Uses a staggered fade-in animation based on index.
 */
export function DomainBlock({ domain, index }: DomainBlockProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8 mb-8"
    >
      <h2 className="font-display font-bold text-xl md:text-2xl text-slate-800 mb-6 pb-2 border-b-2 border-primary/20">
        {domain.name}
      </h2>
      <div className="space-y-6">
        {domain.skillAreas.map((area) => (
          <SkillAreaBlock key={area.id} area={area} />
        ))}
      </div>
    </motion.section>
  );
}
