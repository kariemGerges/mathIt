"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { getCurrentKid, CURRENT_KID_CHANGED_EVENT } from "@/lib/progress-store";

const nav = [
  { href: "/", label: "Home" },
  { href: "/grades", label: "Grades" },
  { href: "/parent-dashboard", label: "Progress" },
];

export function Header() {
  const pathname = usePathname();
  const [currentKid, setCurrentKid] = useState<{ id: string; name: string } | null>(null);

  useEffect(() => {
    setCurrentKid(getCurrentKid());
    const onKidChanged = () => setCurrentKid(getCurrentKid());
    window.addEventListener(CURRENT_KID_CHANGED_EVENT, onKidChanged);
    return () => window.removeEventListener(CURRENT_KID_CHANGED_EVENT, onKidChanged);
  }, [pathname]);

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-white/20 bg-white/65 dark:bg-zinc-950/65 supports-[backdrop-filter]:bg-white/50 dark:supports-[backdrop-filter]:bg-zinc-950/50 backdrop-blur-2xl backdrop-saturate-150"
      style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', system-ui, sans-serif" }}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-6">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 outline-none transition-opacity hover:opacity-90 focus-visible:opacity-90"
            aria-label="Math IT — Home"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25"
              aria-hidden
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </span>
            <span className="text-[1.0625rem] font-semibold tracking-tight text-zinc-900 dark:text-white">
              Math IT
            </span>
          </Link>
          {currentKid && (
            <Link
              href="/parent-dashboard"
              className="hidden rounded-lg bg-emerald-100/80 px-2.5 py-1 text-xs font-medium text-emerald-800 hover:bg-emerald-200/80 dark:bg-emerald-900/50 dark:text-emerald-200 sm:block"
              title="Change who is practicing"
            >
              Practicing as: {currentKid.name}
            </Link>
          )}
        </div>

        <nav
          className="relative flex items-center gap-1 rounded-full bg-emerald-50/90 p-1.5 dark:bg-emerald-950/60"
          aria-label="Main navigation"
        >
          {/* Sliding glass pill — animates between Home / Grades / Progress */}
          {nav.map(({ href, label }) => {
            const active =
              pathname === href ||
              (href !== "/" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={`relative flex min-h-[40px] min-w-[44px] items-center justify-center rounded-full px-4 text-[0.8125rem] font-semibold transition-colors duration-200 ${
                  active
                    ? "text-white"
                    : "text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="nav-glass-pill"
                    className="absolute inset-0 rounded-full border border-emerald-400/50 bg-gradient-to-b from-emerald-500 to-teal-600 shadow-md shadow-emerald-500/30 backdrop-blur-sm dark:border-emerald-400/30 dark:from-emerald-500 dark:to-teal-700 dark:shadow-emerald-900/40"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                    }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
