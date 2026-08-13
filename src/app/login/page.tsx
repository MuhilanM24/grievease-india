"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Input, Logo } from "@/components/ui";
import { useAuth } from "@/lib/auth-store";
import { motion } from "framer-motion";
import { ThemeToggle } from "@/components/theme-toggle";
import { BackButton } from "@/components/back-button";

export default function LoginPage() {
  const { login, googleLogin } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const afterAuth = async (r: { ok: boolean; error?: string }) => {
    if (!r.ok) {
      setError(r.error || "Failed");
      return;
    }
    router.push("/dashboard");
  };

  return (
    <div className="mesh grid min-h-screen md:grid-cols-2">
      <motion.div
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative hidden overflow-hidden bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-700 p-10 text-white md:flex md:flex-col"
      >
        <Logo dark />
        <div className="mt-auto max-w-md">
          <h2 className="font-display text-4xl font-extrabold leading-tight">Every pothole deserves a paper trail.</h2>
          <p className="mt-4 text-indigo-100">
            Sign in to file grievances, upvote neighbourhood issues, and track live officer updates — only for your state.
          </p>
        </div>
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-orange-400/30 blur-3xl" />
        <div className="pointer-events-none absolute bottom-10 left-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
      </motion.div>
      <div className="flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
          className="w-full max-w-md rounded-3xl border border-slate-100 bg-white/90 p-8 shadow-card backdrop-blur dark:border-white/10 dark:bg-slate-900/80"
        >
          <div className="mb-4 flex items-center justify-between">
            <BackButton fallback="/" />
            <ThemeToggle compact />
          </div>
          <h1 className="font-display text-2xl font-bold">Welcome back</h1>
          <p className="mt-1 text-sm text-slate-500">Citizen login</p>
          <form
            className="mt-6 space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              const r = await login(email, password);
              setBusy(false);
              await afterAuth(r);
            }}
          >
            <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            {error && <p className="text-sm text-rose-600">{error}</p>}
            <Button className="btn-shine w-full" type="submit" disabled={busy}>
              {busy ? "Please wait..." : "Login"}
            </Button>
          </form>
          <Button
            variant="outline"
            className="mt-3 w-full"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              setError("");
              const r = await googleLogin();
              setBusy(false);
              await afterAuth(r);
            }}
          >
            Continue with Google
          </Button>
          <p className="mt-6 text-center text-sm text-slate-500">
            New here?{" "}
            <Link href="/signup" className="font-semibold text-indigo-600">
              Create an account
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
