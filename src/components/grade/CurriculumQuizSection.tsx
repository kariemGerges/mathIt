"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import type { GradeCurriculum } from "@/lib/curriculum";

/** Props for the curriculum quiz / question games section. */
export interface CurriculumQuizSectionProps {
  /** The grade curriculum (used to list domains for "practice by domain"). */
  curriculum: GradeCurriculum;
  /** Game id for the curriculum quiz (e.g. "curriculum-quiz-k", "curriculum-quiz-4"). Null hides quiz links. */
  quizGameId: string | null;
}

/**
 * Renders the "Question games" block below the curriculum view.
 * Shows links to play the full curriculum quiz, quick quiz (15 questions), and
 * practice by domain. Only quiz links are shown when quizGameId is set.
 */
export function CurriculumQuizSection({ curriculum, quizGameId }: CurriculumQuizSectionProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 pb-12">
      <section className="mt-8 mb-6">
        <h2 className="font-display font-bold text-xl text-slate-800 mb-4">Question games</h2>
        <p className="text-slate-600 mb-4">
          Practice every learning objective with quiz questions. Play the full quiz or by domain.
        </p>
        <div className="flex flex-wrap gap-4 mb-4">
          {quizGameId && (
            <>
              <Link
                href={`/game/${quizGameId}`}
                className="inline-flex items-center px-6 py-3 rounded-xl bg-primary text-white font-semibold shadow-md hover:shadow-lg transition-all"
              >
                Play full curriculum quiz
              </Link>
              <Link
                href={`/game/${quizGameId}?max=15`}
                className="inline-flex items-center px-6 py-3 rounded-xl border-2 border-primary text-primary font-semibold hover:bg-primary/10 transition-all"
              >
                Quick quiz (15 questions)
              </Link>
            </>
          )}
        </div>
        <h3 className="font-semibold text-slate-800 mt-6 mb-2">Practice by domain</h3>
        <ul className="grid gap-2 sm:grid-cols-2">
          {curriculum.domains.map((domain) => (
            <li key={domain.id}>
              <Link
                href={quizGameId ? `/game/${quizGameId}?domain=${domain.id}` : "#"}
                className="block px-4 py-3 rounded-xl border-2 border-primary/30 text-primary font-medium hover:bg-primary/10 transition-all"
              >
                {domain.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Link href="/grades">
        <Button variant="outline">Back to Grades</Button>
      </Link>
    </div>
  );
}
