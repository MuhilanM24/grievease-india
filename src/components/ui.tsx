"use client";

import { cn } from "@/lib/utils";
import type { Status } from "@/lib/constants";
import { CheckCircle2, Clock3, Loader2, ShieldAlert, Send } from "lucide-react";
import { motion } from "framer-motion";

export function Button({
  children,
  className,
  variant = "primary",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "dark" | "outline";
}) {
  const styles = {
    primary:
      "bg-indigo-600 text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-700",
    secondary:
      "bg-orange-500 text-white shadow-lg shadow-orange-500/25 hover:bg-orange-600",
    ghost: "bg-white/70 text-slate-800 hover:bg-white dark:bg-slate-800/70 dark:text-slate-100 dark:hover:bg-slate-800",
    dark: "bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900",
    outline:
      "border border-slate-200 bg-white text-slate-800 hover:border-indigo-200 dark:border-white/10 dark:bg-slate-900 dark:text-slate-100",
  };
  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-semibold transition disabled:opacity-50",
        styles[variant],
        className
      )}
      {...(props as object)}
    >
      {children}
    </motion.button>
  );
}

export function Input({
  label,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label?: string }) {
  return (
    <label className="block space-y-1.5">
      {label && (
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {label}
        </span>
      )}
      <input
        className={cn(
          "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-indigo-500/20 transition focus:border-indigo-400 focus:ring-4 dark:border-white/10 dark:bg-slate-900 dark:text-slate-100",
          className
        )}
        {...props}
      />
    </label>
  );
}

export function Select({
  label,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string }) {
  return (
    <label className="block space-y-1.5">
      {label && (
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {label}
        </span>
      )}
      <select
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-indigo-500/20 transition focus:border-indigo-400 focus:ring-4 dark:border-white/10 dark:bg-slate-900 dark:text-slate-100"
        {...props}
      >
        {children}
      </select>
    </label>
  );
}

export function Textarea({
  label,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }) {
  return (
    <label className="block space-y-1.5">
      {label && (
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {label}
        </span>
      )}
      <textarea
        className="min-h-32 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-indigo-500/20 transition focus:border-indigo-400 focus:ring-4 dark:border-white/10 dark:bg-slate-900 dark:text-slate-100"
        {...props}
      />
    </label>
  );
}

const statusMeta: Record<
  Status,
  { cls: string; icon: typeof Send }
> = {
  Submitted: { cls: "bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-500/15 dark:text-sky-200 dark:ring-sky-500/30", icon: Send },
  "Under Review": { cls: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-200 dark:ring-amber-500/30", icon: Clock3 },
  "In Progress": { cls: "bg-orange-50 text-orange-700 ring-orange-200 dark:bg-orange-500/15 dark:text-orange-200 dark:ring-orange-500/30", icon: Loader2 },
  Resolved: { cls: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-200 dark:ring-emerald-500/30", icon: CheckCircle2 },
  Rejected: { cls: "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-500/15 dark:text-rose-200 dark:ring-rose-500/30", icon: ShieldAlert },
};

export function StatusBadge({ status }: { status: Status }) {
  const m = statusMeta[status];
  const Icon = m.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1",
        m.cls
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {status}
    </span>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-600 to-orange-500 text-sm font-bold text-white shadow-glass">
        GE
      </div>
      <div>
        <p className={cn("font-display text-sm font-bold leading-none", dark ? "text-white" : "text-slate-900 dark:text-white")}>
          GrievEase India
        </p>
        <p className={cn("text-[10px] tracking-wide", dark ? "text-indigo-200" : "text-slate-500 dark:text-slate-400")}>
          Civic tracking, live
        </p>
      </div>
    </div>
  );
}
