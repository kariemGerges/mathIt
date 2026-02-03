"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  getInitialDifficulty,
  nextDifficulty,
  getAdditionBounds,
  getSubtractionBounds,
  type DifficultyState,
} from "@/lib/difficulty";
import { recordGameResult } from "@/lib/progress-store";
import { Button } from "@/components/ui/Button";

interface MathRaceProps {
  gameId: string;
  gameName: string;
}

const RACE_LANES = 5;

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

type Op = "add" | "sub";

function generateProblem(diff: DifficultyState): { a: number; b: number; op: Op; answer: number } {
  const useAdd = Math.random() > 0.5;
  if (useAdd) {
    const { min, max } = getAdditionBounds(diff.level);
    const a = randomInt(min, max);
    const b = randomInt(0, max - a);
    return { a, b, op: "add", answer: a + b };
  } else {
    const { max } = getSubtractionBounds(diff.level);
    const a = randomInt(1, max);
    const b = randomInt(0, a);
    return { a, b, op: "sub", answer: a - b };
  }
}

export function MathRace({ gameId, gameName }: MathRaceProps) {
  const [diff, setDiff] = useState<DifficultyState>(getInitialDifficulty());
  const [problem, setProblem] = useState(() => generateProblem(getInitialDifficulty()));
  const [position, setPosition] = useState(0);
  const [message, setMessage] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [startTime, setStartTime] = useState(() => Date.now());
  const [finished, setFinished] = useState(false);
  const [input, setInput] = useState("");

  const nextProblem = useCallback(() => {
    setProblem(generateProblem(diff));
    setMessage(null);
    setInput("");
  }, [diff]);

  const submit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const num = parseInt(input.trim(), 10);
      if (Number.isNaN(num)) return;
      setTotalCount((t) => t + 1);
      const correct = num === problem.answer;
      if (correct) {
        setCorrectCount((c) => c + 1);
        setMessage("Correct! You're moving forward!");
        setDiff((d) => nextDifficulty(d, true));
        const nextPos = position + 1;
        setPosition(nextPos);
        if (nextPos >= RACE_LANES) {
          setFinished(true);
          const timeSpent = Math.round((Date.now() - startTime) / 1000);
          recordGameResult("grade1", "addition", correctCount + 1, totalCount + 1, timeSpent);
        }
        nextProblem();
      } else {
        setMessage("Not quite — try again. You've got this!");
        setDiff((d) => nextDifficulty(d, false));
      }
    },
    [input, problem.answer, diff, correctCount, totalCount, startTime, nextProblem, position]
  );

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2 md:text-3xl">{gameName}</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">Answer the problems to move forward. Get {RACE_LANES} right to finish!</p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-2xl border border-emerald-200/80 bg-white p-6 shadow-sm dark:border-emerald-800/50 dark:bg-white/5 md:p-8"
      >
        <div className="mb-8">
          <div className="relative flex justify-between items-center h-20 rounded-xl bg-emerald-50/80 px-4 dark:bg-emerald-950/40">
            {Array.from({ length: RACE_LANES + 1 }).map((_, i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-emerald-200/60 flex-shrink-0 dark:bg-emerald-800/60" aria-hidden />
            ))}
            <motion.div
              className="absolute left-4 w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center text-2xl shadow-lg"
              animate={{ x: position * 64 }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              aria-hidden
            >
              🐢
            </motion.div>
          </div>
          <p className="text-center text-zinc-600 dark:text-zinc-400 mt-2">Progress: {position} / {RACE_LANES}</p>
        </div>

        {finished ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-6"
          >
            <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mb-4">You did it! Great race!</p>
            <button
              type="button"
              onClick={() => {
                const init = getInitialDifficulty();
                setDiff(init);
                setProblem(generateProblem(init));
                setPosition(0);
                setCorrectCount(0);
                setTotalCount(0);
                setFinished(false);
                setMessage(null);
                setInput("");
                setStartTime(Date.now());
              }}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-emerald-600"
            >
              Race again
            </button>
          </motion.div>
        ) : (
          <>
            <p className="text-xl font-semibold text-zinc-900 dark:text-white mb-4">
              {problem.a} {problem.op === "add" ? "+" : "−"} {problem.b} = ?
            </p>
            <form onSubmit={submit} className="flex flex-wrap items-center gap-4">
              <label htmlFor="math-answer" className="sr-only">Your answer</label>
              <input
                id="math-answer"
                type="number"
                inputMode="numeric"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-24 h-14 text-2xl text-center border-2 border-zinc-300 rounded-xl focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-600 dark:bg-zinc-800 dark:focus:border-emerald-500"
                placeholder="?"
                autoFocus
              />
              <button
                type="submit"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-emerald-600"
              >
                Check
              </button>
            </form>
          </>
        )}
      </motion.div>

      <AnimatePresence>
        {message && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-6 text-lg font-semibold text-zinc-700 dark:text-zinc-300"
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
