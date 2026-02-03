/**
 * Progress store — localStorage persistence.
 * Tracks progress per child so parents with multiple kids can tell them apart.
 * Games completed, accuracy %, time spent, and progress per skill per kid.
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

export interface KidProfile {
  id: string;
  name: string;
  progress: ProgressState;
}

/** Root storage: multiple kids + which one is "current" (whose progress we record when playing). */
interface RootState {
  currentKidId: string | null;
  kids: Record<string, { name: string; progress: ProgressState }>;
}

function isLegacyState(obj: unknown): obj is ProgressState {
  if (!obj || typeof obj !== "object") return false;
  const o = obj as Record<string, unknown>;
  return (
    "grade1" in o ||
    "gradeK" in o ||
    "grade4" in o ||
    "lastGrade" in o ||
    "totalTimeSpent" in o
  );
}

function generateKidId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return "k" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function getRoot(): RootState {
  if (typeof window === "undefined") {
    return { currentKidId: null, kids: {} };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { currentKidId: null, kids: {} };
    const parsed = JSON.parse(raw) as unknown;
    if (isLegacyState(parsed)) {
      const migrated: RootState = {
        currentKidId: null,
        kids: {
          [generateKidId()]: {
            name: "My Child",
            progress: parsed as ProgressState,
          },
        },
      };
      setRoot(migrated);
      return migrated;
    }
    const root = parsed as RootState;
    if (!root.kids || typeof root.kids !== "object") {
      return { currentKidId: null, kids: {} };
    }
    return {
      currentKidId: root.currentKidId ?? null,
      kids: root.kids,
    };
  } catch {
    return { currentKidId: null, kids: {} };
  }
}

function setRoot(root: RootState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(root));
  } catch {
    // ignore
  }
}

/** List all kids (for parent dashboard selector). */
export function getKids(): KidProfile[] {
  const root = getRoot();
  return Object.entries(root.kids).map(([id, { name, progress }]) => ({
    id,
    name,
    progress,
  }));
}

/** Add a new child. Returns the new kid's id and sets them as current. */
export function addKid(name: string): string {
  const trimmed = name.trim() || "My Child";
  const root = getRoot();
  const id = generateKidId();
  root.kids[id] = {
    name: trimmed,
    progress: {},
  };
  root.currentKidId = id;
  setRoot(root);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(CURRENT_KID_CHANGED_EVENT, { detail: { id } }));
  }
  return id;
}

/** Fired when setCurrentKid or addKid changes who is "practicing". */
export const CURRENT_KID_CHANGED_EVENT = "math-it-current-kid-changed";

/** Set which child's progress will be recorded when playing games. */
export function setCurrentKid(id: string): void {
  const root = getRoot();
  if (!root.kids[id]) return;
  root.currentKidId = id;
  setRoot(root);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(CURRENT_KID_CHANGED_EVENT, { detail: { id } }));
  }
}

/** Remove a child and their progress. If they were current, clear current. */
export function removeKid(id: string): void {
  const root = getRoot();
  delete root.kids[id];
  if (root.currentKidId === id) {
    root.currentKidId = Object.keys(root.kids)[0] ?? null;
  }
  setRoot(root);
}

/** Id of the child whose progress is being recorded (or null). */
export function getCurrentKidId(): string | null {
  return getRoot().currentKidId;
}

/** Get progress for a specific kid, or the current kid, or empty. */
export function getProgress(kidId?: string): ProgressState {
  const root = getRoot();
  const id = kidId ?? root.currentKidId;
  if (!id || !root.kids[id]) return {};
  return root.kids[id].progress;
}

/** Get the current kid's profile (name + id) if set. */
export function getCurrentKid(): { id: string; name: string } | null {
  const root = getRoot();
  const id = root.currentKidId;
  if (!id || !root.kids[id]) return null;
  return { id, name: root.kids[id].name };
}

type GradeProgressKey = "grade1" | "gradeK" | "grade2" | "grade3" | "grade4" | "grade5";

function writeProgressForKid(kidId: string, updater: (state: ProgressState) => void): void {
  const root = getRoot();
  if (!root.kids[kidId]) return;
  const state = root.kids[kidId].progress;
  updater(state);
  setRoot(root);
}

/** Update progress for a skill after a game/session. Records to current kid only; no-op if no current kid. */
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
  const kidId = getCurrentKidId();
  if (!kidId) return;

  writeProgressForKid(kidId, (state) => {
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
  });
}

/** Merge accuracy (running average). Records to current kid only. */
export function recordGameResult(
  gradeKey: "grade1" | "gradeK" | "grade2" | "grade3" | "grade4" | "grade5",
  skill: Grade1SkillKey | string,
  correct: number,
  total: number,
  timeSpentSeconds: number
): void {
  const kidId = getCurrentKidId();
  if (!kidId) return;

  const state = getProgress(kidId);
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
