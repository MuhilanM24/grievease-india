"use client";

import { useTheme, type Theme } from "@/lib/theme";
import { Monitor, Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, resolved, setTheme, toggle } = useTheme();

  if (compact) {
    return (
      <motion.button
        type="button"
        whileTap={{ scale: 0.92 }}
        onClick={toggle}
        aria-label="Toggle dark mode"
        className="grid h-11 w-11 place-items-center rounded-2xl border-2 border-indigo-200 bg-white text-indigo-700 shadow-md dark:border-indigo-400 dark:bg-slate-800 dark:text-amber-300"
      >
        {resolved === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </motion.button>
    );
  }

  const opts: { id: Theme; icon: typeof Sun; label: string }[] = [
    { id: "light", icon: Sun, label: "Light" },
    { id: "dark", icon: Moon, label: "Dark" },
    { id: "system", icon: Monitor, label: "Auto" },
  ];

  return (
    <div className="inline-flex items-center gap-1 rounded-2xl border-2 border-indigo-200 bg-white p-1 shadow-md dark:border-indigo-500/50 dark:bg-slate-800">
      {opts.map((o) => {
        const active = theme === o.id;
        const Icon = o.icon;
        return (
          <button
            type="button"
            key={o.id}
            onClick={() => setTheme(o.id)}
            title={o.label}
            className={cn(
              "relative rounded-xl px-2.5 py-1.5 text-xs font-semibold",
              active ? "text-white" : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            )}
          >
            {active && (
              <motion.span
                layoutId="theme-pill"
                className="absolute inset-0 rounded-xl bg-indigo-600"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative inline-flex items-center gap-1">
              <Icon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{o.label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
