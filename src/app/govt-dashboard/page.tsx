"use client";

import { Button, Select, StatusBadge, Textarea } from "@/components/ui";
import { INDIAN_STATES, STATUSES, type Status } from "@/lib/constants";
import { useAuth } from "@/lib/auth-store";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Landmark, LogOut } from "lucide-react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeToggle } from "@/components/theme-toggle";
import { BackButton } from "@/components/back-button";

export default function GovtDashboard() {
  const { session, ready, complaints, updateStatus, logout } = useAuth();
  const router = useRouter();
  const [stateF, setStateF] = useState("All");
  const [statusF, setStatusF] = useState("All");
  const [active, setActive] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState<Status>("Under Review");
  const [remark, setRemark] = useState("");

  useEffect(() => {
    if (!ready) return;
    if (session?.kind !== "govt") router.replace("/govt-login");
  }, [ready, session, router]);

  const list = useMemo(() => {
    return complaints.filter((c) => {
      if (stateF !== "All" && c.state !== stateF) return false;
      if (statusF !== "All" && c.status !== statusF) return false;
      return true;
    });
  }, [complaints, stateF, statusF]);

  const stats = {
    total: complaints.length,
    pending: complaints.filter((c) => c.status === "Submitted" || c.status === "Under Review").length,
    progress: complaints.filter((c) => c.status === "In Progress").length,
    resolved: complaints.filter((c) => c.status === "Resolved").length,
  };

  const current = complaints.find((c) => c.id === active);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-4">
        <div className="flex items-center gap-3">
          <BackButton fallback="/govt-login" light />
          <div className="flex items-center gap-2 font-display font-bold">
            <Landmark className="h-5 w-5 text-orange-400" />
            GrievEase Official console
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle compact />
          <button
            className="inline-flex items-center gap-2 text-sm text-slate-400"
            onClick={() => {
              logout();
              router.push("/");
            }}
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            ["Total filed", stats.total],
            ["Pending", stats.pending],
            ["In progress", stats.progress],
            ["Resolved", stats.resolved],
          ].map(([label, value]) => (
            <motion.div
              key={String(label)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-white/10 bg-slate-900 p-4"
            >
              <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
              <p className="font-display text-3xl font-extrabold">{value}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          <Select label="Filter by state" value={stateF} onChange={(e) => setStateF(e.target.value)}>
            <option>All</option>
            {INDIAN_STATES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Select>
          <Select label="Filter by status" value={statusF} onChange={(e) => setStatusF(e.target.value)}>
            <option>All</option>
            {STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Select>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Issue</th>
                <th className="px-4 py-3">State</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {list.map((c) => (
                <tr key={c.id} className="bg-slate-900/40">
                  <td className="px-4 py-3 font-mono text-xs text-indigo-300">{c.complaintId}</td>
                  <td className="px-4 py-3">
                    <p className="font-semibold">{c.title}</p>
                    <p className="text-xs text-slate-400">{c.department}</p>
                  </td>
                  <td className="px-4 py-3 text-slate-300">
                    {c.district}, {c.state}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={c.status} />
                  </td>
                  <td className="px-4 py-3">
                    <Button variant="secondary" className="text-xs" onClick={() => setActive(c.id)}>
                      Update status
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <AnimatePresence>
        {current ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, y: 16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="w-full max-w-lg rounded-3xl bg-white p-6 text-slate-900 shadow-2xl dark:bg-slate-900 dark:text-slate-100"
            >
              <h2 className="font-display text-xl font-bold">Update live status</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {current.complaintId} - {current.title}
              </p>
              <div className="mt-4 space-y-3">
                <Select label="New status" value={newStatus} onChange={(e) => setNewStatus(e.target.value as Status)}>
                  {STATUSES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </Select>
                <Textarea
                  label="Official remarks"
                  value={remark}
                  onChange={(e) => setRemark(e.target.value)}
                  placeholder="Assigned to Ward officer"
                />
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <Button variant="outline" onClick={() => setActive(null)}>
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    updateStatus(current.id, newStatus, remark || "Status updated by official.");
                    setRemark("");
                    setActive(null);
                  }}
                >
                  Publish live
                </Button>
              </div>
              <Link href={`/complaint/${current.id}`} className="mt-3 block text-center text-xs text-indigo-600">
                Open full file
              </Link>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
