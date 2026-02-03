"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  getKids,
  getProgress,
  addKid,
  setCurrentKid,
  removeKid,
  getCurrentKidId,
  type ProgressState,
  type GradeProgress,
  type KidProfile,
} from "@/lib/progress-store";
import { IMAGES } from "@/lib/images";

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', system-ui, sans-serif";

const GRADE_LABELS: Record<string, string> = {
  gradeK: "Kindergarten",
  grade1: "Grade 1",
  grade2: "Grade 2",
  grade3: "Grade 3",
  grade4: "Grade 4",
  grade5: "Grade 5",
};

const SKILL_LABELS_GRADE1: Record<string, string> = {
  addition: "Addition",
  subtraction: "Subtraction",
  placeValue: "Place Value",
  time: "Time",
  money: "Money",
};

/** Turn kebab-case or id into a readable label. */
function skillLabel(gradeKey: string, skillKey: string): string {
  if (gradeKey === "grade1" && SKILL_LABELS_GRADE1[skillKey]) {
    return SKILL_LABELS_GRADE1[skillKey];
  }
  return skillKey
    .split(/[-_]/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  if (m === 0) return `${s} sec`;
  if (s === 0) return `${m} min`;
  return `${m} min ${s} sec`;
}

const GRADE_KEYS = ["gradeK", "grade1", "grade4"] as const;

export default function ParentDashboardPage() {
  const [kids, setKids] = useState<KidProfile[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [newName, setNewName] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [mounted, setMounted] = useState(false);

  const refresh = useCallback(() => {
    setKids(getKids());
    const current = getCurrentKidId();
    setSelectedId(current ?? getKids()[0]?.id ?? null);
  }, []);

  useEffect(() => {
    setMounted(true);
    refresh();
  }, [refresh]);

  useEffect(() => {
    if (!mounted) return;
    refresh();
  }, [mounted, refresh]);

  const selectedKid = kids.find((k) => k.id === selectedId);
  const progress = selectedKid ? selectedKid.progress : ({} as ProgressState);
  const totalTime = progress.totalTimeSpent ?? 0;
  const hasAnyProgress = GRADE_KEYS.some(
    (gk) => progress[gk] && Object.keys(progress[gk] as GradeProgress).length > 0
  );

  const handleAddKid = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newName.trim();
    if (!name) return;
    const id = addKid(name);
    setNewName("");
    setShowAddForm(false);
    refresh();
    setSelectedId(id);
  };

  const handleSelectKid = (id: string) => {
    setCurrentKid(id);
    setSelectedId(id);
    refresh();
  };

  const handleRemoveKid = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (kids.length <= 1) return;
    removeKid(id);
    refresh();
    if (selectedId === id) {
      setSelectedId(getKids()[0]?.id ?? null);
    }
  };

  if (!mounted) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center px-4" aria-live="polite">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <div
            className="h-10 w-10 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent"
            aria-hidden
          />
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Loading…</p>
        </motion.div>
      </div>
    );
  }

  // No kids yet — show name entry
  if (kids.length === 0) {
    return (
      <div className="min-h-screen">
        <section className="relative overflow-hidden rounded-b-3xl border-b border-emerald-200/60 bg-emerald-50/80 px-4 pb-16 pt-12 dark:border-emerald-900/50 dark:bg-emerald-950/40 sm:px-6">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 dark:opacity-15"
            style={{ backgroundImage: `url(${IMAGES.progressHero})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-50/90 dark:to-emerald-950/80" />
          <div className="relative z-10 mx-auto max-w-4xl">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl"
              style={{ fontFamily: FONT_STACK }}
            >
              Progress
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-zinc-600 dark:text-zinc-400"
            >
              Enter your child’s name so we can track their practice. If you have more than one
              child, you can add each one and switch between them here.
            </motion.p>
          </div>
        </section>

        <section className="mx-auto max-w-md px-4 py-12 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-emerald-200/80 bg-white p-8 shadow-sm dark:border-emerald-800/50 dark:bg-white/5"
          >
            <h2 className="mb-2 text-xl font-semibold text-zinc-900 dark:text-white">
              Who is practicing?
            </h2>
            <p className="mb-6 text-sm text-zinc-600 dark:text-zinc-400">
              Enter a name to get started. This name is only stored on this device.
            </p>
            <form onSubmit={handleAddKid} className="space-y-4">
              <label htmlFor="kid-name" className="sr-only">
                Child’s name
              </label>
              <input
                id="kid-name"
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Emma"
                className="w-full rounded-xl border-2 border-emerald-200/80 bg-white px-4 py-3 text-zinc-900 placeholder-zinc-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-emerald-800/50 dark:bg-zinc-900 dark:text-white dark:placeholder-zinc-500"
                autoFocus
              />
              <button
                type="submit"
                disabled={!newName.trim()}
                className="w-full rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-emerald-600 disabled:opacity-50 disabled:pointer-events-none"
              >
                Add and view progress
              </button>
            </form>
          </motion.div>
          <p className="mt-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
            No account needed. Data stays on this device.
          </p>
        </section>
      </div>
    );
  }

  // Has kids — show selector and selected kid’s progress
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden rounded-b-3xl border-b border-emerald-200/60 bg-emerald-50/80 px-4 pb-12 pt-8 dark:border-emerald-900/50 dark:bg-emerald-950/40 sm:px-6">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 dark:opacity-15"
          style={{ backgroundImage: `url(${IMAGES.progressHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-50/90 dark:to-emerald-950/80" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl"
            style={{ fontFamily: FONT_STACK }}
          >
            Progress
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6 text-zinc-600 dark:text-zinc-400"
          >
            Select a child to view their practice. Games record to the selected child.
          </motion.p>

          {/* Kid selector */}
          <div className="flex flex-wrap items-center gap-2">
            {kids.map((k) => (
              <div key={k.id} className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleSelectKid(k.id)}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                    selectedId === k.id
                      ? "bg-emerald-500 text-white shadow-md"
                      : "bg-white/80 text-zinc-700 hover:bg-emerald-100 dark:bg-white/10 dark:text-zinc-300 dark:hover:bg-emerald-900/50"
                  }`}
                >
                  {k.name}
                </button>
                {kids.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => handleRemoveKid(k.id, e)}
                    className="rounded-lg p-1.5 text-zinc-400 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/30 dark:hover:text-red-400"
                    title={`Remove ${k.name}`}
                    aria-label={`Remove ${k.name}`}
                  >
                    <span className="sr-only">Remove</span>
                    <span aria-hidden>×</span>
                  </button>
                )}
              </div>
            ))}
            {!showAddForm ? (
              <button
                type="button"
                onClick={() => setShowAddForm(true)}
                className="rounded-xl border-2 border-dashed border-emerald-400 px-4 py-2 text-sm font-medium text-emerald-700 hover:border-emerald-500 hover:bg-emerald-50 dark:border-emerald-600 dark:text-emerald-300 dark:hover:bg-emerald-900/40"
              >
                + Add child
              </button>
            ) : (
              <form
                onSubmit={handleAddKid}
                className="flex flex-wrap items-center gap-2"
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setShowAddForm(false);
                }}
              >
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Name"
                  className="w-32 rounded-lg border-2 border-emerald-300 bg-white px-3 py-1.5 text-sm text-zinc-900 focus:border-emerald-500 focus:outline-none dark:border-emerald-700 dark:bg-zinc-900 dark:text-white"
                  autoFocus
                />
                <button
                  type="submit"
                  disabled={!newName.trim()}
                  className="rounded-lg bg-emerald-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-600 disabled:opacity-50"
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="rounded-lg px-3 py-1.5 text-sm text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
                >
                  Cancel
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <AnimatePresence mode="wait">
          {selectedKid && (
            <motion.div
              key={selectedKid.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              {/* Summary card */}
              <div className="rounded-2xl border border-emerald-200/80 bg-white p-6 shadow-sm dark:border-emerald-800/50 dark:bg-white/5">
                <h2 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-white">
                  {selectedKid.name}'s summary
                </h2>
                <div className="flex flex-wrap gap-6 text-sm">
                  <div>
                    <span className="text-zinc-500 dark:text-zinc-400">Total time</span>
                    <p className="font-semibold text-zinc-900 dark:text-white">
                      {formatTime(totalTime)}
                    </p>
                  </div>
                  {progress.lastGrade && (
                    <div>
                      <span className="text-zinc-500 dark:text-zinc-400">Last grade used</span>
                      <p className="font-semibold text-zinc-900 dark:text-white">
                        {GRADE_LABELS[progress.lastGrade] ?? progress.lastGrade}
                      </p>
                    </div>
                  )}
                </div>
                <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                  Games record to <strong>{selectedKid.name}</strong> when they play. Switch the
                  child above to change who gets credit.
                </p>
              </div>

              {!hasAnyProgress ? (
                <div className="rounded-2xl border border-emerald-200/60 bg-emerald-50/50 p-8 text-center dark:border-emerald-800/50 dark:bg-emerald-950/20">
                  <p className="text-zinc-600 dark:text-zinc-400">
                    No games played yet. Have {selectedKid.name} start from{" "}
                    <Link
                      href="/grades"
                      className="font-semibold text-emerald-600 underline decoration-emerald-500/50 underline-offset-2 hover:decoration-emerald-500 dark:text-emerald-400"
                    >
                      Grades
                    </Link>{" "}
                    and play a game — progress will show here.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {GRADE_KEYS.map((gradeKey) => {
                    const gradeData = progress[gradeKey] as GradeProgress | undefined;
                    if (!gradeData || Object.keys(gradeData).length === 0) return null;
                    const gradeLabel = GRADE_LABELS[gradeKey] ?? gradeKey;
                    return (
                      <motion.div
                        key={gradeKey}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="overflow-hidden rounded-2xl border border-emerald-200/80 bg-white shadow-sm dark:border-emerald-800/50 dark:bg-white/5"
                      >
                        <div className="border-b border-emerald-200/60 bg-emerald-50/50 px-6 py-4 dark:border-emerald-800/50 dark:bg-emerald-950/30">
                          <h3 className="font-semibold text-zinc-900 dark:text-white">
                            {gradeLabel}
                          </h3>
                        </div>
                        <ul className="divide-y divide-emerald-100 dark:divide-emerald-900/50">
                          {Object.entries(gradeData).map(([skill, data], i) => (
                            <motion.li
                              key={skill}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.03 }}
                              className="flex flex-wrap items-center gap-4 px-6 py-4 sm:flex-nowrap"
                            >
                              <span className="w-full font-medium text-zinc-900 dark:text-white sm:w-48">
                                {skillLabel(gradeKey, skill)}
                              </span>
                              <div className="flex flex-wrap items-center gap-4 text-sm">
                                <span className="flex items-center gap-1.5">
                                  <span className="text-zinc-500 dark:text-zinc-400">
                                    Accuracy
                                  </span>
                                  <span className="font-semibold text-zinc-900 dark:text-white">
                                    {data.accuracy}%
                                  </span>
                                </span>
                                <span className="flex items-center gap-1.5">
                                  <span className="text-zinc-500 dark:text-zinc-400">Time</span>
                                  <span className="font-medium text-zinc-900 dark:text-white">
                                    {formatTime(data.timeSpent)}
                                  </span>
                                </span>
                                {data.gamesPlayed != null && data.gamesPlayed > 0 && (
                                  <span className="text-zinc-500 dark:text-zinc-400">
                                    {data.gamesPlayed} game{data.gamesPlayed !== 1 ? "s" : ""}
                                  </span>
                                )}
                                {data.completed && (
                                  <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                                    Completed
                                  </span>
                                )}
                              </div>
                              <div className="w-full flex-1 sm:w-auto">
                                <div
                                  className="h-2 rounded-full bg-emerald-100 dark:bg-emerald-900/50"
                                  role="presentation"
                                >
                                  <div
                                    className="h-full rounded-full bg-emerald-500 transition-all"
                                    style={{ width: `${Math.min(100, data.accuracy)}%` }}
                                  />
                                </div>
                              </div>
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
                    );
                  })}
                </div>
              )}

              <div>
                <Link
                  href="/grades"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-emerald-500 bg-transparent px-6 py-3 font-semibold text-emerald-600 transition hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
                >
                  Back to Grades
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
