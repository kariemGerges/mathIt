/**
 * Adaptive difficulty: 2 incorrect in a row → easier; 3 correct in a row → harder.
 * Tracks streak and current level; used by games (e.g. Math Race).
 */

export type DifficultyLevel = "easy" | "medium" | "hard";

export interface DifficultyState {
  level: DifficultyLevel;
  correctStreak: number;
  incorrectStreak: number;
}

const INITIAL: DifficultyState = {
  level: "medium",
  correctStreak: 0,
  incorrectStreak: 0,
};

/** Easiest: e.g. add/sub within 5. Medium: within 10. Hard: within 20. */
export function getAdditionBounds(level: DifficultyLevel): { min: number; max: number } {
  switch (level) {
    case "easy":
      return { min: 0, max: 5 };
    case "hard":
      return { min: 0, max: 20 };
    default:
      return { min: 0, max: 10 };
  }
}

export function getSubtractionBounds(level: DifficultyLevel): { min: number; max: number } {
  const add = getAdditionBounds(level);
  return { min: 0, max: add.max };
}

/** After an answer: update streak and optionally change level. */
export function nextDifficulty(
  state: DifficultyState,
  correct: boolean
): DifficultyState {
  if (correct) {
    const incorrectStreak = 0;
    const correctStreak = state.correctStreak + 1;
    let level = state.level;
    if (correctStreak >= 3 && state.level === "medium") level = "hard";
    else if (correctStreak >= 3 && state.level === "easy") level = "medium";
    return { level, correctStreak, incorrectStreak };
  } else {
    const correctStreak = 0;
    const incorrectStreak = state.incorrectStreak + 1;
    let level = state.level;
    if (incorrectStreak >= 2 && state.level === "hard") level = "medium";
    else if (incorrectStreak >= 2 && state.level === "medium") level = "easy";
    return { level, correctStreak, incorrectStreak };
  }
}

export function getInitialDifficulty(): DifficultyState {
  return { ...INITIAL };
}
