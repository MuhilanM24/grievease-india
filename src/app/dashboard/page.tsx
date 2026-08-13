"use client";

import { Navbar } from "@/components/navbar";
import { ComplaintCard } from "@/components/complaint-card";
import { Button } from "@/components/ui";
import { useAuth } from "@/lib/auth-store";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function Dashboard() {
  const { session, ready, complaints, upvote } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<"mine" | "feed">("feed");

  useEffect(() => {
    if (!ready) return;
    if (!session || session.kind !== "citizen") router.replace("/login");
    else if (!session.user.profileComplete) router.replace("/profile-setup");
  }, [ready, session, router]);

  const user = session?.kind === "citizen" ? session.user : null;
  const mine = useMemo(() => complaints.filter((c) => user && c.userId === user.uid), [complaints, user]);
  const feed = useMemo(() => complaints.filter((c) => user && c.state === user.state), [complaints, user]);

  if (!user) return null;
  const list = tab === "mine" ? mine : feed;

  return (
    <div className="mesh min-h-screen">
      <Navbar />
      <main className="relative z-10 mx-auto max-w-6xl px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="text-sm text-slate-500">Namaste, {user.name.split(" ")[0] || "citizen"}</p>
            <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white md:text-4xl">{user.state} civic feed</h1>
            <p className="mt-1 text-sm text-slate-500">Filtered to your state. Identities stay hidden on public cards.</p>
          </div>
          <Link href="/file-complaint">
            <Button className="btn-shine">
              <Plus className="h-4 w-4" /> File complaint
            </Button>
          </Link>
        </motion.div>

        <div className="relative mt-6 flex gap-2 rounded-2xl bg-white/80 p-1 shadow-sm ring-1 ring-slate-100 backdrop-blur dark:bg-slate-900/80 dark:ring-white/10">
          {(["feed", "mine"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`relative z-10 flex-1 rounded-xl px-4 py-2 text-sm font-semibold ${tab === t ? "text-white" : "text-slate-600 dark:text-slate-300"}`}
            >
              {tab === t && (
                <motion.span
                  layoutId="dash-tab"
                  className="absolute inset-0 rounded-xl bg-indigo-600 shadow-lg shadow-indigo-600/25"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">
                {t === "feed" ? `Community feed (${feed.length})` : `My complaints (${mine.length})`}
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {list.map((c, i) => (
              <ComplaintCard key={c.id} c={c} index={i} href={`/complaint/${c.id}`} onUpvote={() => upvote(c.id)} />
            ))}
          </motion.div>
        </AnimatePresence>
        {list.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-16 rounded-3xl border border-dashed border-slate-200 bg-white/80 p-12 text-center text-slate-500 dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-400"
          >
            {tab === "mine"
              ? "You have not filed a complaint yet."
              : "No public complaints in your state yet. Be the first."}
          </motion.div>
        )}
      </main>
    </div>
  );
}
