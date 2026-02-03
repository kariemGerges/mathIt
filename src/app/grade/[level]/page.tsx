"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { GRADES, GAMES } from "@/lib/constants";
import { getCurriculum } from "@/lib/curriculum";
import {
  GradeNotFound,
  GradeComingSoon,
  CurriculumQuizSection,
  Grade1Overview,
} from "@/components/grade";

/**
 * Resolves the curriculum quiz game id for a grade level.
 * Only K and 4 have curriculum quizzes in the current app.
 */
function getQuizGameId(level: string): string | null {
  if (level === "K") return "curriculum-quiz-k";
  if (level === "4") return "curriculum-quiz-4";
  return null;
}

/**
 * Grade overview page: /grade/[level].
 *
 * Renders different content by state:
 * - Unknown slug → GradeNotFound
 * - Known grade with curriculum (K, 4) → CurriculumView + CurriculumQuizSection
 * - Known grade not available (2, 3, 5) → GradeComingSoon
 * - Grade 1 (no full curriculum) → Grade1Overview (topics + games)
 */
export default function GradeOverviewPage() {
  const params = useParams();
  const level = (params?.level as string) ?? "1";
  const gradeInfo = GRADES.find((g) => g.slug === level);
  const isGrade1 = level === "1";
  const games = isGrade1 ? GAMES : [];
  const curriculum = getCurriculum(level);

  if (!gradeInfo) {
    return <GradeNotFound />;
  }

  if (curriculum) {
    const quizGameId = getQuizGameId(level);
    return (
      <>
        <section className="border-b border-emerald-200/60 bg-emerald-50/80 px-4 py-10 dark:border-emerald-900/50 dark:bg-emerald-950/40 sm:px-6">
          <div className="mx-auto max-w-4xl">
            <h1
              className="mb-2 text-2xl font-bold tracking-tight text-zinc-900 dark:text-white md:text-3xl"
              style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', system-ui, sans-serif" }}
            >
              {gradeInfo.label} — Indiana Mathematics
            </h1>
            <p className="mb-6 text-zinc-600 dark:text-zinc-400">
              Question games and practice by domain. View the full curriculum index for all learning objectives.
            </p>
            <Link
              href={`/grade/${level}/curriculum`}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-emerald-500 bg-emerald-50 px-6 py-3 text-base font-semibold text-emerald-700 transition hover:bg-emerald-100 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-900/50"
            >
              Curriculum — view all domains & objectives
            </Link>
          </div>
        </section>
        <CurriculumQuizSection curriculum={curriculum} quizGameId={quizGameId} />
      </>
    );
  }

  if (!gradeInfo.available) {
    return <GradeComingSoon gradeInfo={gradeInfo} />;
  }

  return <Grade1Overview gradeInfo={gradeInfo} games={games} />;
}
