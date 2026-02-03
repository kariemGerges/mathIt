"use client";

import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { GAMES } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { BuildTheNumber } from "@/components/games/BuildTheNumber";
import { MathRace } from "@/components/games/MathRace";
import { CoinShop } from "@/components/games/CoinShop";
import { CurriculumQuizGame } from "@/components/games/CurriculumQuizGame";

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', system-ui, sans-serif";

const GAME_COMPONENTS: Record<string, React.ComponentType<{ gameId: string; gameName: string }>> = {
  "build-the-number": BuildTheNumber,
  "math-race": MathRace,
  "coin-shop": CoinShop,
  "curriculum-quiz-k": CurriculumQuizGame as React.ComponentType<{ gameId: string; gameName: string }>,
  "curriculum-quiz-4": CurriculumQuizGame as React.ComponentType<{ gameId: string; gameName: string }>,
};

export default function GamePage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const gameId = (params?.gameId as string) ?? "";
  const game = GAMES.find((g) => g.id === gameId);
  const GameComponent = GAME_COMPONENTS[gameId];
  const isQuiz = gameId === "curriculum-quiz-k" || gameId === "curriculum-quiz-4";
  const quizGrade = gameId === "curriculum-quiz-k" ? "K" : gameId === "curriculum-quiz-4" ? "4" : null;
  const scope = isQuiz && quizGrade
    ? {
        domainId: searchParams.get("domain") || undefined,
        skillAreaId: searchParams.get("skill") || undefined,
        subskillId: searchParams.get("subskill") || undefined,
      }
    : undefined;
  const maxQuestions = isQuiz ? parseInt(searchParams.get("max") ?? "0", 10) || undefined : undefined;
  const backSlug = quizGrade ?? "1";

  if (!game || !GameComponent) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md rounded-2xl border border-emerald-200/80 bg-white p-10 text-center shadow-sm dark:border-emerald-800/50 dark:bg-white/5"
        >
          <h1 className="mb-2 text-xl font-bold text-zinc-900 dark:text-white">
            Game not found
          </h1>
          <p className="mb-8 text-zinc-600 dark:text-zinc-400">
            The game you’re looking for doesn’t exist or was moved.
          </p>
          <Link
            href="/grades"
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white transition hover:bg-emerald-600"
          >
            Back to Grades
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero — same pattern as grades / curriculum */}
      <section className="relative overflow-hidden rounded-b-3xl border-b border-emerald-200/60 bg-emerald-50/80 px-4 pb-12 pt-8 dark:border-emerald-900/50 dark:bg-emerald-950/40 sm:px-6">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 dark:opacity-10"
          style={{ backgroundImage: `url(${IMAGES.games})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-50/90 dark:to-emerald-950/80" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <Link
            href={`/grade/${backSlug}`}
            className="mb-6 inline-flex items-center gap-2 font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            ← Back to {quizGrade ? `Grade ${quizGrade}` : "Grade 1"}
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-2 text-2xl font-bold tracking-tight text-zinc-900 dark:text-white md:text-3xl"
            style={{ fontFamily: FONT_STACK }}
          >
            {game.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="text-zinc-600 dark:text-zinc-400"
          >
            {game.description ?? "Play and learn. Aligned with Indiana Math Standards."}
          </motion.p>
        </div>
      </section>

      {/* Game content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="mx-auto max-w-4xl px-4 py-8 sm:px-6"
      >
        <div className="rounded-2xl border border-emerald-200/60 bg-white p-6 shadow-sm dark:border-emerald-800/50 dark:bg-white/5 md:p-8">
          {isQuiz && quizGrade ? (
            <CurriculumQuizGame
              gameId={gameId}
              gameName={game.name}
              grade={quizGrade}
              scope={scope}
              maxQuestions={maxQuestions}
              hideTitle
            />
          ) : (
            <GameComponent gameId={gameId} gameName={game.name} />
          )}
        </div>
      </motion.div>
    </div>
  );
}
