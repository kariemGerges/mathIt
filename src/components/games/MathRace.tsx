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

const RACE_LANES = 5; // correct answers to finish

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
      <h1 className="font-display font-bold text-2xl md:text-3xl text-slate-800 mb-2">{gameName}</h1>
      <p className="text-slate-600 mb-6">Answer the problems to move forward. Get {RACE_LANES} right to finish!</p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-2xl border-2 border-primary/20 p-6 md:p-8 shadow-lg"
      >
        {/* Race track: character moves forward on correct answers */}
        <div className="mb-8">
          <div className="relative flex justify-between items-center h-20 bg-slate-100 rounded-xl px-4">
            {Array.from({ length: RACE_LANES + 1 }).map((_, i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-slate-300/50 flex-shrink-0" aria-hidden />
            ))}
            <motion.div
              className="absolute left-4 w-12 h-12 rounded-full bg-primary flex items-center justify-center text-2xl shadow-lg"
              animate={{ x: position * 64 }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              aria-hidden
            >
              🐢
            </motion.div>
          </div>
          <p className="text-center text-slate-600 mt-2">Progress: {position} / {RACE_LANES}</p>
        </div>

        {finished ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-6"
          >
            <p className="text-2xl font-bold text-success mb-4">You did it! Great race!</p>
            <Button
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
            >
              Race again
            </Button>
          </motion.div>
        ) : (
          <>
            <p className="text-xl font-semibold text-slate-800 mb-4">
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
                className="w-24 h-14 text-2xl text-center border-2 border-slate-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20"
                placeholder="?"
                autoFocus
              />
              <Button type="submit">Check</Button>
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
            className="mt-6 text-lg font-semibold text-slate-700"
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
