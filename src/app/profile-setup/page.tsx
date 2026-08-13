"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button, Input, Select, Textarea } from "@/components/ui";
import { useAuth } from "@/lib/auth-store";
import { INDIAN_STATES } from "@/lib/constants";
import { Navbar } from "@/components/navbar";
import { motion } from "framer-motion";

export default function ProfileSetup() {
  const { session, ready, completeProfile } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    state: "Tamil Nadu",
    district: "",
    city: "",
    address: "",
  });
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!ready) return;
    if (!session || session.kind !== "citizen") router.replace("/login");
    else if (session.user.profileComplete) router.replace("/dashboard");
    else setForm((f) => ({ ...f, name: session.user.name || "" }));
  }, [ready, session, router]);

  return (
    <div className="mesh min-h-screen">
      <Navbar />
      <div className="mx-auto max-w-xl px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-slate-100 bg-white/90 p-8 shadow-card backdrop-blur dark:border-white/10 dark:bg-slate-900/80"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Step 2 of 2</p>
          <h1 className="mt-1 font-display text-2xl font-bold">Complete your civic profile</h1>
          <p className="mt-1 text-sm text-slate-500">
            Your state locks the community feed. Contact details stay private.
          </p>
          <form
            className="mt-6 grid gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!/^\d{10}$/.test(form.mobile)) {
                setErr("Enter a valid 10-digit mobile number.");
                return;
              }
              completeProfile(form);
              router.push("/dashboard");
            }}
          >
            <Input label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <Input label="Mobile number" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} required />
            <Select label="State / UT" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })}>
              {INDIAN_STATES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </Select>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="District" value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} required />
              <Input label="City / town" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required />
            </div>
            <Textarea label="Full address (private)" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
            {err && <p className="text-sm text-rose-600">{err}</p>}
            <Button type="submit" className="btn-shine w-full">
              Save & enter dashboard
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
