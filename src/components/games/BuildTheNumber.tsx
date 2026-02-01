"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { recordGameResult } from "@/lib/progress-store";
import { Button } from "@/components/ui/Button";

interface BuildTheNumberProps {
  gameId: string;
  gameName: string;
}

/** Pick random target 11–99 for place value practice. */
function randomTarget(): number {
  return Math.floor(Math.random() * 89) + 11;
}

export function BuildTheNumber({ gameId, gameName }: BuildTheNumberProps) {
  const [target, setTarget] = useState(() => randomTarget());
  const [tens, setTens] = useState(0);
  const [ones, setOnes] = useState(0);
  const [message, setMessage] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);
  const [startTime] = useState(() => Date.now());

  const total = tens * 10 + ones;

  const check = useCallback(() => {
    if (total === target) {
      setMessage("You built it! Great job!");
      setCompleted(true);
      const timeSpent = Math.round((Date.now() - startTime) / 1000);
      recordGameResult("grade1", "placeValue", 1, 1, timeSpent);
    } else {
      setMessage("Not quite — try adding or taking away blocks. You can do it!");
    }
  }, [total, target, startTime]);

  const reset = useCallback(() => {
    setTarget(randomTarget());
    setTens(0);
    setOnes(0);
    setMessage(null);
    setCompleted(false);
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="font-display font-bold text-2xl md:text-3xl text-slate-800 mb-6">{gameName}</h1>
      <p className="text-slate-600 mb-8">Drag tens and ones blocks to build the number.</p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-2xl border-2 border-primary/20 p-6 md:p-8 shadow-lg"
      >
        <p className="text-lg font-semibold text-slate-800 mb-2">Build this number:</p>
        <p className="text-4xl font-bold text-primary mb-8">{target}</p>

        {/* Place value building area: show tens and ones user has selected */}
        <div className="flex flex-wrap gap-3 mb-6 min-h-[80px] p-4 bg-slate-50 rounded-xl" data-dropzone>
          {Array.from({ length: tens }).map((_, i) => (
            <motion.div
              key={`t-${i}`}
              layout
              className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg"
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("type", "ten");
                e.dataTransfer.setData("index", String(i));
              }}
            >
              10
            </motion.div>
          ))}
          {Array.from({ length: ones }).map((_, i) => (
            <motion.div
              key={`o-${i}`}
              layout
              className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center text-white font-bold"
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("type", "one");
                e.dataTransfer.setData("index", String(i));
              }}
            >
              1
            </motion.div>
          ))}
        </div>
        <p className="text-slate-600 mb-6">Total: <strong>{total}</strong></p>

        {/* Pool: click to add tens or ones (up to 9 each) */}
        <p className="text-sm font-semibold text-slate-700 mb-2">Click to add blocks:</p>
        <div className="flex gap-4 mb-8">
          <button
            type="button"
            onClick={() => setTens((t) => Math.min(9, t + 1))}
            disabled={tens >= 9}
            className="w-20 h-20 bg-primary/80 hover:bg-primary disabled:opacity-50 rounded-xl flex flex-col items-center justify-center text-white font-bold text-lg transition-colors shadow-md"
            aria-label="Add ten block"
          >
            <span>10</span>
            <span className="text-xs font-normal opacity-90">Tens</span>
          </button>
          <button
            type="button"
            onClick={() => setOnes((o) => Math.min(9, o + 1))}
            disabled={ones >= 9}
            className="w-20 h-20 bg-accent/80 hover:bg-accent disabled:opacity-50 rounded-xl flex flex-col items-center justify-center text-white font-bold transition-colors shadow-md"
            aria-label="Add one block"
          >
            <span>1</span>
            <span className="text-xs font-normal opacity-90">Ones</span>
          </button>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button onClick={check} disabled={completed}>Check</Button>
          <Button variant="outline" onClick={() => { setTens(0); setOnes(0); setMessage(null); }}>
            Clear blocks
          </Button>
          {completed && (
            <Button variant="secondary" onClick={reset}>Play again</Button>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {message && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`mt-6 text-lg font-semibold ${completed ? "text-success" : "text-slate-700"}`}
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>

      <Link href="/grade/1" className="mt-8 inline-block text-primary font-semibold hover:underline">
        ← Back to Grade 1
      </Link>
    </div>
  );
}
