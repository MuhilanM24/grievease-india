"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Input, Logo } from "@/components/ui";
import { useAuth } from "@/lib/auth-store";
import { motion } from "framer-motion";
import { ThemeToggle } from "@/components/theme-toggle";
import { BackButton } from "@/components/back-button";

export default function SignupPage() {
  const { signup, googleLogin } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <div className="mesh grid min-h-screen md:grid-cols-2">
      <motion.div
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="relative hidden overflow-hidden bg-gradient-to-br from-indigo-700 via-violet-600 to-orange-500 p-10 text-white md:flex md:flex-col"
      >
        <Logo dark />
        <div className="mt-auto max-w-md">
          <h2 className="font-display text-4xl font-extrabold leading-tight">
            Silent problems become public records.
          </h2>
          <p className="mt-4 text-white/85">Your identity stays private on the community feed. Only the issue is visible.</p>
        </div>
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
          <h1 className="font-display text-2xl font-bold">Create citizen account</h1>
          <form
            className="mt-6 space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              const r = await signup(email, password);
              setBusy(false);
              if (!r.ok) setError(r.error || "");
              else router.push("/profile-setup");
            }}
          >
            <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Input
              label="Password"
              type="password"
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {error && <p className="text-sm text-rose-600">{error}</p>}
            <Button className="btn-shine w-full" type="submit" disabled={busy}>
              {busy ? "Please wait..." : "Sign up"}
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
              if (!r.ok) setError(r.error || "");
              else router.push("/profile-setup");
            }}
          >
            Sign up with Google
          </Button>
          <p className="mt-6 text-center text-sm text-slate-500">
            Already registered?{" "}
            <Link href="/login" className="font-semibold text-indigo-600">
              Login
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
