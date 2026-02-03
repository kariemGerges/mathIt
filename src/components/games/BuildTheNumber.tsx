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
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6 md:text-3xl">{gameName}</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8">Drag tens and ones blocks to build the number.</p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-2xl border border-emerald-200/80 bg-white p-6 shadow-sm dark:border-emerald-800/50 dark:bg-white/5 md:p-8"
      >
        <p className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">Build this number:</p>
        <p className="text-4xl font-bold text-emerald-600 dark:text-emerald-400 mb-8">{target}</p>

        <div className="flex flex-wrap gap-3 mb-6 min-h-[80px] p-4 bg-emerald-50/50 rounded-xl dark:bg-emerald-950/30" data-dropzone>
          {Array.from({ length: tens }).map((_, i) => (
            <motion.div
              key={`t-${i}`}
              layout
              className="w-14 h-14 rounded-lg flex items-center justify-center bg-emerald-500 text-white font-bold text-lg shadow-md"
              draggable
              onDragStart={(e) => {
                const ev = e as unknown as React.DragEvent;
                ev.dataTransfer.setData("type", "ten");
                ev.dataTransfer.setData("index", String(i));
              }}
            >
              10
            </motion.div>
          ))}
          {Array.from({ length: ones }).map((_, i) => (
            <motion.div
              key={`o-${i}`}
              layout
              className="w-12 h-12 rounded-lg flex items-center justify-center bg-teal-500 text-white font-bold shadow-md"
              draggable
              onDragStart={(e) => {
                const ev = e as unknown as React.DragEvent;
                ev.dataTransfer.setData("type", "one");
                ev.dataTransfer.setData("index", String(i));
              }}
            >
              1
            </motion.div>
          ))}
        </div>
        <p className="text-zinc-600 dark:text-zinc-400 mb-6">Total: <strong>{total}</strong></p>

        <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-2">Click to add blocks:</p>
        <div className="flex gap-4 mb-8">
          <button
            type="button"
            onClick={() => setTens((t) => Math.min(9, t + 1))}
            disabled={tens >= 9}
            className="w-20 h-20 rounded-xl flex flex-col items-center justify-center bg-emerald-500 text-white font-bold text-lg transition shadow-md hover:bg-emerald-600 disabled:opacity-50 disabled:pointer-events-none"
            aria-label="Add ten block"
          >
            <span>10</span>
            <span className="text-xs font-normal opacity-90">Tens</span>
          </button>
          <button
            type="button"
            onClick={() => setOnes((o) => Math.min(9, o + 1))}
            disabled={ones >= 9}
            className="w-20 h-20 rounded-xl flex flex-col items-center justify-center bg-teal-500 text-white font-bold transition shadow-md hover:bg-teal-600 disabled:opacity-50 disabled:pointer-events-none"
            aria-label="Add one block"
          >
            <span>1</span>
            <span className="text-xs font-normal opacity-90">Ones</span>
          </button>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button
            type="button"
            onClick={check}
            disabled={completed}
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-emerald-600 disabled:opacity-50"
          >
            Check
          </button>
          <button
            type="button"
            onClick={() => { setTens(0); setOnes(0); setMessage(null); }}
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-emerald-500 bg-transparent px-6 py-3 font-semibold text-emerald-600 transition hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
          >
            Clear blocks
          </button>
          {completed && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-teal-500 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-teal-600"
            >
              Play again
            </button>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {message && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`mt-6 text-lg font-semibold ${completed ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-700 dark:text-zinc-300"}`}
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>

      <Link href="/grade/1" className="mt-8 inline-flex items-center gap-2 font-semibold text-emerald-600 hover:underline dark:text-emerald-400">
        ← Back to Grade 1
      </Link>
    </div>
  );
}
