"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function BackButton({
  fallback = "/",
  label = "Back",
  light = false,
}: {
  fallback?: string;
  label?: string;
  light?: boolean;
}) {
  const router = useRouter();

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.96 }}
      onClick={() => {
        if (typeof window !== "undefined" && window.history.length > 1) {
          router.back();
        } else {
          router.push(fallback);
        }
      }}
      className={cn(
        "inline-flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm font-semibold shadow-sm transition",
        light
          ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
          : "border-slate-200 bg-white text-slate-700 hover:border-indigo-200 hover:text-indigo-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-indigo-400"
      )}
    >
      <ArrowLeft className="h-4 w-4" />
      {label}
    </motion.button>
  );
}
