/**
 * Progress store — localStorage persistence.
 * Tracks games completed, accuracy %, time spent, and progress per skill.
 * No backend; read/write from client only.
 */

import { STORAGE_KEY } from "./constants";
import type { Grade1SkillKey } from "./constants";

export interface SkillProgress {
  completed: boolean;
  accuracy: number;
  timeSpent: number; // seconds
  gamesPlayed?: number;
}

export interface GradeProgress {
  [skill: string]: SkillProgress;
}

export interface ProgressState {
  grade1?: GradeProgress;
  grade2?: GradeProgress;
  gradeK?: GradeProgress;
  grade3?: GradeProgress;
  grade4?: GradeProgress;
  grade5?: GradeProgress;
  lastGrade?: string;
  totalTimeSpent?: number;
}

function getStorage(): ProgressState {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as ProgressState;
  } catch {
    return {};
  }
}

function setStorage(state: ProgressState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

/** Get full progress state (for parent dashboard and hooks). */
export function getProgress(): ProgressState {
  return getStorage();
}

type GradeProgressKey = "grade1" | "gradeK" | "grade2" | "grade3" | "grade4" | "grade5";

/** Update progress for a skill after a game/session. */
export function updateSkillProgress(
  gradeKey: GradeProgressKey,
  skill: Grade1SkillKey | string,
  payload: {
    completed?: boolean;
    accuracy?: number;
    timeSpent?: number;
    gamesPlayed?: number;
  }
): void {
  const state = getStorage();
  if (!state[gradeKey]) state[gradeKey] = {};
  const gradeObj = state[gradeKey] as GradeProgress;
  const current = gradeObj[skill] ?? {
    completed: false,
    accuracy: 0,
    timeSpent: 0,
    gamesPlayed: 0,
  };
  gradeObj[skill] = {
    completed: payload.completed ?? current.completed,
    accuracy: payload.accuracy ?? current.accuracy,
    timeSpent: (current.timeSpent || 0) + (payload.timeSpent || 0),
    gamesPlayed: (current.gamesPlayed || 0) + (payload.gamesPlayed ?? 1),
  };
  state.lastGrade = gradeKey;
  state.totalTimeSpent = (state.totalTimeSpent || 0) + (payload.timeSpent || 0);
  setStorage(state);
}

/** Merge accuracy (running average). */
export function recordGameResult(
  gradeKey: "grade1" | "gradeK" | "grade2" | "grade3" | "grade4" | "grade5",
  skill: Grade1SkillKey | string,
  correct: number,
  total: number,
  timeSpentSeconds: number
): void {
  const state = getStorage();
  const grade = state[gradeKey];
  const current = grade?.[skill];
  const prevAccuracy = current?.accuracy ?? 0;
  const prevGames = current?.gamesPlayed ?? 0;
  const newAccuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
  const combinedAccuracy =
    prevGames === 0
      ? newAccuracy
      : Math.round((prevAccuracy * prevGames + newAccuracy) / (prevGames + 1));
  updateSkillProgress(gradeKey, skill, {
    completed: true,
    accuracy: combinedAccuracy,
    timeSpent: timeSpentSeconds,
    gamesPlayed: 1,
  });
}
