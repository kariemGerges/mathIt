"use client";

import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import { GAMES } from "@/lib/constants";
import { BuildTheNumber } from "@/components/games/BuildTheNumber";
import { MathRace } from "@/components/games/MathRace";
import { CoinShop } from "@/components/games/CoinShop";
import { CurriculumQuizGame } from "@/components/games/CurriculumQuizGame";
import { Button } from "@/components/ui/Button";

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
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <p className="text-slate-600">Game not found.</p>
        <Link href="/grades" className="mt-4 inline-block"><Button>Back to Grades</Button></Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <Link href={`/grade/${backSlug}`} className="text-primary font-semibold hover:underline">
          ← Back to {quizGrade ? `Grade ${quizGrade}` : "Grade 1"}
        </Link>
      </div>
      {isQuiz && quizGrade ? (
        <CurriculumQuizGame
          gameId={gameId}
          gameName={game.name}
          grade={quizGrade}
          scope={scope}
          maxQuestions={maxQuestions}
        />
      ) : (
        <GameComponent gameId={gameId} gameName={game.name} />
      )}
    </div>
  );
}
