/**
 * Indiana Mathematics Curriculum — types.
 * Single source of truth structure: Domain → Skill Area → Subskill → Learning Objective.
 */

export interface LearningObjective {
  id: string;
  text: string;
  /** Indiana standard code when applicable (e.g. K.NS.1, 4.C.2) */
  standardCode?: string;
}

export interface Subskill {
  id: string;
  name: string;
  standardCode?: string;
  objectives: LearningObjective[];
}

export interface SkillArea {
  id: string;
  name: string;
  standardCode?: string;
  subskills: Subskill[];
}

export interface Domain {
  id: string;
  name: string;
  skillAreas: SkillArea[];
}

export interface GradeCurriculum {
  grade: "K" | "1" | "2" | "3" | "4" | "5";
  label: string;
  domains: Domain[];
}
