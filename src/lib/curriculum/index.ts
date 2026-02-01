/**
 * Indiana Mathematics Curriculum — index.
 * Single source of truth for K and Grade 4. Expandable for Grades 1, 2, 3, 5.
 */

import type { GradeCurriculum } from "./curriculum-types";
import { kindergartenCurriculum } from "./kindergarten";
import { grade4Curriculum } from "./grade4";

const curriculumByGrade: Record<string, GradeCurriculum> = {
  K: kindergartenCurriculum,
  "4": grade4Curriculum,
};

/** Get full curriculum for a grade. Returns undefined if not yet implemented. */
export function getCurriculum(grade: string): GradeCurriculum | undefined {
  return curriculumByGrade[grade];
}

/** Get all grades that have curriculum data. */
export function getCurriculumGrades(): string[] {
  return Object.keys(curriculumByGrade);
}

export type { GradeCurriculum, Domain, SkillArea, Subskill, LearningObjective } from "./curriculum-types";
export { kindergartenCurriculum, grade4Curriculum };
