"use client";

import { Navbar } from "@/components/navbar";
import { ComplaintCard } from "@/components/complaint-card";
import { useAuth } from "@/lib/auth-store";
import { useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";

export default function MyComplaints() {
  const { session, ready, complaints } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!ready) return;
    if (!session || session.kind !== "citizen") router.replace("/login");
  }, [ready, session, router]);
  const user = session?.kind === "citizen" ? session.user : null;
  const mine = useMemo(() => complaints.filter((c) => user && c.userId === user.uid), [complaints, user]);
  if (!user) return null;
  return (
    <div className="mesh min-h-screen">
      <Navbar />
      <main className="relative z-10 mx-auto max-w-6xl px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-extrabold">My complaints</h1>
          <p className="mt-1 text-sm text-slate-500">Live tracking — officer updates appear here instantly.</p>
        </motion.div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {mine.map((c, i) => (
            <ComplaintCard key={c.id} c={c} index={i} href={`/complaint/${c.id}`} />
          ))}
        </div>
        {mine.length === 0 && <p className="mt-12 text-center text-slate-500">Nothing filed yet.</p>}
      </main>
    </div>
  );
}
