"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { recordGameResult } from "@/lib/progress-store";
import { Button } from "@/components/ui/Button";

interface CoinShopProps {
  gameId: string;
  gameName: string;
}

const COINS = [
  { id: "penny", value: 1, label: "1¢", color: "bg-amber-500" },
  { id: "nickel", value: 5, label: "5¢", color: "bg-zinc-400" },
  { id: "dime", value: 10, label: "10¢", color: "bg-emerald-400" },
] as const;

function randomTarget(): number {
  const options = [5, 10, 15, 20, 25, 30, 11, 12, 16, 18, 22];
  return options[Math.floor(Math.random() * options.length)];
}

export function CoinShop({ gameId, gameName }: CoinShopProps) {
  const [target, setTarget] = useState(() => randomTarget());
  const [selected, setSelected] = useState<number[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);
  const [startTime] = useState(() => Date.now());

  const total = selected.reduce((s, v) => s + v, 0);

  const addCoin = useCallback((value: number) => {
    setSelected((s) => [...s, value]);
    setMessage(null);
  }, []);

  const removeCoin = useCallback((index: number) => {
    setSelected((s) => s.filter((_, i) => i !== index));
    setMessage(null);
  }, []);

  const check = useCallback(() => {
    if (total === target) {
      setMessage("Perfect! You matched the amount!");
      setCompleted(true);
      const timeSpent = Math.round((Date.now() - startTime) / 1000);
      recordGameResult("grade1", "money", 1, 1, timeSpent);
    } else if (total < target) {
      setMessage("Add a bit more — you're close!");
    } else {
      setMessage("That's a little too much — try taking one or two coins off.");
    }
  }, [total, target, startTime]);

  const reset = useCallback(() => {
    setTarget(randomTarget());
    setSelected([]);
    setMessage(null);
    setCompleted(false);
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2 md:text-3xl">{gameName}</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">Pick coins to match the value. Pennies = 1¢, Nickels = 5¢, Dimes = 10¢.</p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-2xl border border-emerald-200/80 bg-white p-6 shadow-sm dark:border-emerald-800/50 dark:bg-white/5 md:p-8"
      >
        <p className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">Match this amount:</p>
        <p className="text-4xl font-bold text-emerald-600 dark:text-emerald-400 mb-8">{target}¢</p>

        <div className="flex flex-wrap gap-2 mb-6 min-h-[60px] p-4 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/30">
          {selected.map((value, i) => {
            const coin = COINS.find((c) => c.value === value) ?? COINS[0];
            return (
              <motion.button
                key={`${i}-${value}`}
                type="button"
                layout
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`w-14 h-14 rounded-full ${coin.color} border-2 border-zinc-700/30 flex items-center justify-center text-white font-bold text-sm shadow-md hover:opacity-80`}
                onClick={() => removeCoin(i)}
                aria-label={`Remove ${coin.label} coin`}
              >
                {coin.label}
              </motion.button>
            );
          })}
        </div>
        <p className="text-zinc-600 dark:text-zinc-400 mb-6">Your total: <strong>{total}¢</strong></p>

        <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-2">Click to add coins:</p>
        <div className="flex flex-wrap gap-4 mb-8">
          {COINS.map((coin) => (
            <button
              key={coin.id}
              type="button"
              onClick={() => addCoin(coin.value)}
              className={`w-16 h-16 rounded-full ${coin.color} border-2 border-zinc-700/30 flex flex-col items-center justify-center text-white font-bold shadow-md hover:scale-105 transition-transform`}
              aria-label={`Add ${coin.label}`}
            >
              <span className="text-lg">{coin.label}</span>
            </button>
          ))}
        </div>

        <div className="flex gap-2 flex-wrap">
          <button
            type="button"
            onClick={check}
            disabled={completed}
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-emerald-600 disabled:opacity-50"
          >
            Check
          </button>
          <button
            type="button"
            onClick={() => { setSelected([]); setMessage(null); }}
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-emerald-500 bg-transparent px-6 py-3 font-semibold text-emerald-600 transition hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
          >
            Clear coins
          </button>
          {completed && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-teal-500 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-teal-600"
            >
              Play again
            </button>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {message && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`mt-6 text-lg font-semibold ${completed ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-700 dark:text-zinc-300"}`}
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>

      <Link href="/grade/1" className="mt-8 inline-flex items-center gap-2 font-semibold text-emerald-600 hover:underline dark:text-emerald-400">
        ← Back to Grade 1
      </Link>
    </div>
  );
}
