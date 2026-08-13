"use client";

import { Button, Logo } from "@/components/ui";
import { useAuth } from "@/lib/auth-store";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ThemeToggle } from "@/components/theme-toggle";
import { BackButton } from "@/components/back-button";

export default function GovtLogin() {
  const { govtLogin } = useAuth();
  const router = useRouter();
  const [id, setId] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4">
      <div className="orb left-10 top-16 h-52 w-52 bg-indigo-500/30" />
      <div className="orb bottom-10 right-10 h-56 w-56 bg-orange-500/20" />
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/80 p-8 text-white shadow-2xl backdrop-blur-xl"
      >
        <div className="mb-4">
          <BackButton fallback="/" light />
        </div>
        <div className="flex items-start justify-between gap-3">
          <Logo dark />
          <ThemeToggle compact />
        </div>
        <h1 className="mt-6 font-display text-2xl font-bold">Government portal</h1>
        <p className="mt-1 text-sm text-indigo-200">Official use only. Unauthorized access is an offence.</p>
        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const r = govtLogin(id, pass);
            if (!r.ok) setErr(r.error || "");
            else router.push("/govt-dashboard");
          }}
        >
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-indigo-200">Login ID</span>
            <input
              className="w-full rounded-2xl border border-white/10 bg-slate-800 px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-indigo-500/30"
              value={id}
              onChange={(e) => setId(e.target.value)}
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-indigo-200">Password</span>
            <input
              type="password"
              className="w-full rounded-2xl border border-white/10 bg-slate-800 px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-indigo-500/30"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
            />
          </label>
          {err && <p className="text-sm text-rose-300">{err}</p>}
          <Button type="submit" className="btn-shine w-full">
            Secure login
          </Button>
        </form>
        <p className="mt-6 text-center text-xs text-slate-500">
          <Link href="/" className="text-indigo-300">
            Back to citizen site
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
