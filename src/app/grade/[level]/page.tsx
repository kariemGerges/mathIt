"use client";

import { useParams } from "next/navigation";
import { GRADES, GAMES } from "@/lib/constants";
import { getCurriculum } from "@/lib/curriculum";
import { CurriculumView } from "@/components/CurriculumView";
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
        <CurriculumView curriculum={curriculum} />
        <CurriculumQuizSection curriculum={curriculum} quizGameId={quizGameId} />
      </>
    );
  }

  if (!gradeInfo.available) {
    return <GradeComingSoon gradeInfo={gradeInfo} />;
  }

  return <Grade1Overview gradeInfo={gradeInfo} games={games} />;
}
