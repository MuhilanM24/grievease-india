"use client";

import { Navbar } from "@/components/navbar";
import { StatusBadge } from "@/components/ui";
import { STATUSES } from "@/lib/constants";
import { useAuth } from "@/lib/auth-store";
import { format } from "date-fns";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";

export default function ComplaintDetail() {
  const { id } = useParams<{ id: string }>();
  const { complaints, session } = useAuth();
  const c = complaints.find((x) => x.id === id);
  if (!c) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <p className="p-10 text-center text-slate-500">Complaint not found.</p>
      </div>
    );
  }
  const citizen = session?.kind === "citizen" ? session.user : null;
  const canSee =
    session?.kind === "govt" || (citizen && (citizen.state === c.state || citizen.uid === c.userId));
  if (!canSee && citizen) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <p className="p-10 text-center text-slate-500">This complaint is outside your state.</p>
      </div>
    );
  }

  return (
    <div className="mesh min-h-screen">
      <Navbar />
      <main className="relative z-10 mx-auto max-w-3xl px-4 py-10">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">{c.complaintId}</p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h1 className="font-display text-3xl font-extrabold">{c.title}</h1>
            <StatusBadge status={c.status} />
          </div>
          <p className="mt-2 text-sm text-slate-500">
            {c.location} · {c.district}, {c.state} · {c.department}
          </p>
          <p className="mt-1 text-xs italic text-slate-400">Reported by an anonymous citizen</p>
          <p className="mt-6 leading-relaxed text-slate-700">{c.description}</p>
        </motion.div>
        {c.imageUrls.length > 0 && (
          <div className="mt-6 grid grid-cols-3 gap-3">
            {c.imageUrls.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <motion.img
                key={i}
                src={src}
                alt=""
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08 }}
                className="h-32 w-full rounded-2xl object-cover shadow-sm"
              />
            ))}
          </div>
        )}
        <h2 className="mt-10 font-display text-lg font-bold">Status timeline</h2>
        <ol className="mt-4 space-y-5 border-l-2 border-indigo-100 pl-6">
          {STATUSES.map((s, i) => {
            const ev = [...c.statusHistory].reverse().find((h) => h.status === s);
            const done = !!ev;
            return (
              <motion.li
                key={s}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12 * i }}
                className="relative"
              >
                <span
                  className={`absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full ${done ? "bg-indigo-600 live-dot" : "bg-slate-200"}`}
                />
                <p className={`font-semibold ${done ? "text-slate-900" : "text-slate-400"}`}>{s}</p>
                {ev && (
                  <p className="text-sm text-slate-500">
                    {format(new Date(ev.timestamp), "d MMM yyyy, h:mm a")} — {ev.remark}
                  </p>
                )}
              </motion.li>
            );
          })}
        </ol>
      </main>
    </div>
  );
}
