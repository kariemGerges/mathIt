"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { getCurriculum } from "@/lib/curriculum";
import {
  buildQuizQuestions,
  type CurriculumQuestion,
  type QuizScope,
} from "@/lib/curriculum-questions";
import { Button } from "@/components/ui/Button";

interface CurriculumQuizGameProps {
  gameId: string;
  gameName: string;
  grade: "K" | "4";
  scope?: QuizScope;
  maxQuestions?: number;
  /** When true, the page hero already shows the game name — skip the duplicate title inside the card */
  hideTitle?: boolean;
}

function normalizeAnswer(
  user: string,
  correct: string | number,
  type: "multiple-choice" | "fill-in"
): boolean {
  const u = user.trim().toLowerCase();
  const c = typeof correct === "number" ? String(correct) : correct.trim().toLowerCase();
  if (type === "multiple-choice") return u === c;
  if (typeof correct === "number") {
    const num = parseInt(u, 10);
    if (!Number.isNaN(num)) return num === correct;
  }
  if (c.includes("+")) {
    const cParts = c.split("+").map((x) => x.trim()).sort();
    const uParts = u.split("+").map((x) => x.trim()).sort();
    if (cParts.length === uParts.length && cParts.every((p, i) => p === uParts[i])) return true;
  }
  return u === c;
}

export function CurriculumQuizGame({
  gameName,
  grade,
  scope,
  maxQuestions = 0,
  hideTitle = false,
}: CurriculumQuizGameProps) {
  const curriculum = getCurriculum(grade);
  const questions = useMemo(() => {
    if (!curriculum) return [];
    return buildQuizQuestions(curriculum, scope, maxQuestions > 0 ? maxQuestions : undefined);
  }, [curriculum, scope, maxQuestions]);

  const [index, setIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [finished, setFinished] = useState(false);

  const q = questions[index] ?? null;
  const isLast = index >= questions.length - 1 && questions.length > 0;

  const submit = useCallback(() => {
    if (!q) return;
    const correct = normalizeAnswer(userAnswer, q.correctAnswer, q.type);
    setScore((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
    setFeedback(correct ? "correct" : "wrong");
    if (isLast) {
      setFinished(true);
    } else {
      setTimeout(() => {
        setIndex((i) => i + 1);
        setUserAnswer("");
        setFeedback(null);
      }, 1200);
    }
  }, [q, userAnswer, isLast]);

  const tryAgain = useCallback(() => {
    setIndex(0);
    setUserAnswer("");
    setFeedback(null);
    setScore({ correct: 0, total: 0 });
    setFinished(false);
  }, []);

  if (!curriculum || questions.length === 0) {
    return (
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">{gameName}</h1>
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">No questions available for this selection.</p>
        <Link
          href={`/grade/${grade}`}
          className="inline-flex items-center gap-2 font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
        >
          ← Back to {curriculum?.label ?? `Grade ${grade}`}
        </Link>
      </div>
    );
  }

  const scopeLabel = scope?.domainId
    ? curriculum.domains.find((d) => d.id === scope.domainId)?.name ?? ""
    : "";

  return (
    <div className="max-w-2xl mx-auto">
      {!hideTitle && (
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2 md:text-3xl">{gameName}</h1>
      )}
      <p className={`text-zinc-600 dark:text-zinc-400 ${hideTitle ? "mb-4" : "mb-6"}`}>
        {curriculum.label}
        {scopeLabel ? ` — ${scopeLabel}` : ""}. Answer each question. Every objective is covered.
      </p>

      <div className="mb-4 flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
        <span>
          Question {index + 1} of {questions.length}
        </span>
        <span>
          Score: {score.correct} / {score.total}
        </span>
      </div>

      {finished ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-6 text-center shadow-sm dark:border-emerald-800/50 dark:bg-emerald-950/30 md:p-8"
        >
          <p className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Quiz complete!</p>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-6">
            You got {score.correct} out of {score.total} correct.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              type="button"
              onClick={tryAgain}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-emerald-600"
            >
              Try again
            </button>
            <Link href={`/grade/${grade}`}>
              <span className="inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-emerald-500 bg-transparent px-6 py-3 font-semibold text-emerald-600 transition hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/50">
                Back to {curriculum.label}
              </span>
            </Link>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          className="rounded-2xl border border-emerald-200/80 bg-white p-6 shadow-sm dark:border-emerald-800/50 dark:bg-white/5 md:p-8"
        >
          {q && (
            <>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-2">
                {q.skillAreaName} · {q.subskillName}
              </p>
              <p className="text-xl font-semibold text-zinc-900 dark:text-white mb-6">{q.questionText}</p>

              {q.type === "multiple-choice" && q.options && (
                <ul className="space-y-3 mb-6">
                  {q.options.map((opt) => (
                    <li key={opt}>
                      <button
                        type="button"
                        onClick={() => {
                          setUserAnswer(opt);
                          setFeedback(null);
                        }}
                        className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all ${
                          userAnswer === opt
                            ? "border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"
                            : "border-zinc-200 hover:border-emerald-300 dark:border-zinc-700 dark:hover:border-emerald-700"
                        }`}
                      >
                        {opt}
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {q.type === "fill-in" && (
                <div className="mb-6">
                  <label htmlFor="quiz-answer" className="sr-only">
                    Your answer
                  </label>
                  <input
                    id="quiz-answer"
                    type="text"
                    inputMode="text"
                    value={userAnswer}
                    onChange={(e) => {
                      setUserAnswer(e.target.value);
                      setFeedback(null);
                    }}
                    onKeyDown={(e) => e.key === "Enter" && submit()}
                    className="w-full max-w-xs px-4 py-3 text-lg border-2 border-zinc-300 rounded-xl focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-600 dark:bg-zinc-800 dark:focus:border-emerald-500"
                    placeholder="Type your answer..."
                  />
                </div>
              )}

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={submit}
                  disabled={
                    (q.type === "multiple-choice" && !userAnswer) ||
                    (q.type === "fill-in" && !userAnswer.trim())
                  }
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-emerald-600 disabled:opacity-50 disabled:pointer-events-none"
                >
                  {isLast ? "Finish" : "Check & Next"}
                </button>
              </div>

              <AnimatePresence>
                {feedback && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`mt-4 text-lg font-semibold ${
                      feedback === "correct" ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"
                    }`}
                  >
                    {feedback === "correct"
                      ? "Correct!"
                      : `Not quite. The correct answer is: ${q.correctAnswer}`}
                  </motion.p>
                )}
              </AnimatePresence>
            </>
          )}
        </motion.div>
      )}

      <Link
        href={`/grade/${grade}`}
        className="mt-8 inline-flex items-center gap-2 font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
      >
        ← Back to {curriculum.label}
      </Link>
    </div>
  );
}
