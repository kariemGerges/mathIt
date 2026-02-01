/**
 * Indiana K–5 Math — constants for grades, games, and skills.
 * Expandable for K–5; Grade 1 is fully implemented in MVP.
 */

export type GradeLevel = "K" | "1" | "2" | "3" | "4" | "5";

export interface GradeInfo {
  id: GradeLevel;
  label: string;
  slug: string;
  available: boolean;
  description?: string;
}

export const GRADES: GradeInfo[] = [
  { id: "K", label: "Kindergarten", slug: "K", available: true, description: "Full Indiana curriculum: counting, operations, base ten, measurement, geometry." },
  { id: "1", label: "Grade 1", slug: "1", available: true, description: "Addition, subtraction, place value, time, and money. Play games now." },
  { id: "2", label: "Grade 2", slug: "2", available: false },
  { id: "3", label: "Grade 3", slug: "3", available: false },
  { id: "4", label: "Grade 4", slug: "4", available: true, description: "Full Indiana curriculum: operations, base ten, fractions, measurement, geometry, data." },
  { id: "5", label: "Grade 5", slug: "5", available: false },
];

/** Grade 1 skill keys for progress tracking */
export type Grade1SkillKey = "addition" | "subtraction" | "placeValue" | "time" | "money";

/** Game definitions: id, name, skill (optional for curriculum quiz), grade */
export interface GameDef {
  id: string;
  name: string;
  skill?: Grade1SkillKey;
  grade: GradeLevel;
  description: string;
}

export const GAMES: GameDef[] = [
  {
    id: "build-the-number",
    name: "Build the Number",
    skill: "placeValue",
    grade: "1",
    description: "Drag tens and ones blocks to build the number.",
  },
  {
    id: "math-race",
    name: "Math Race",
    skill: "addition",
    grade: "1",
    description: "Answer addition and subtraction to move forward!",
  },
  {
    id: "coin-shop",
    name: "Coin Shop",
    skill: "money",
    grade: "1",
    description: "Pick the right coins to match the value.",
  },
  {
    id: "curriculum-quiz-k",
    name: "Curriculum Quiz — Kindergarten",
    grade: "K",
    description: "Practice every Kindergarten objective with questions covering the full curriculum.",
  },
  {
    id: "curriculum-quiz-4",
    name: "Curriculum Quiz — Grade 4",
    grade: "4",
    description: "Practice every Grade 4 objective with questions covering the full curriculum.",
  },
];

export const STORAGE_KEY = "indiana-math-k5-progress";
