"use client";

import type { Complaint } from "@/lib/types";
import { StatusBadge } from "./ui";
import { MapPin, Building2, ThumbsUp, ImageIcon } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { format } from "date-fns";

export function ComplaintCard({
  c,
  href,
  onUpvote,
  index = 0,
}: {
  c: Complaint;
  href: string;
  onUpvote?: () => void;
  index?: number;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, type: "spring", stiffness: 240, damping: 22 }}
      whileHover={{ y: -6 }}
      className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card dark:border-white/10 dark:bg-slate-900"
    >
      <div className="relative h-36 overflow-hidden bg-gradient-to-br from-indigo-100 via-white to-orange-100">
        {c.imageUrls[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <motion.img
            src={c.imageUrls[0]}
            alt=""
            className="h-full w-full object-cover"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.45 }}
          />
        ) : (
          <div className="grid h-full place-items-center text-indigo-300">
            <ImageIcon className="h-10 w-10" />
          </div>
        )}
        <div className="absolute left-3 top-3">
          <StatusBadge status={c.status} />
        </div>
      </div>
      <div className="space-y-3 p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
          {c.complaintId}
        </p>
        <h3 className="font-display text-base font-bold leading-snug text-slate-900 dark:text-white">{c.title}</h3>
        <p className="line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{c.description}</p>
        <div className="flex flex-wrap gap-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {c.district}, {c.state}
          </span>
          <span className="inline-flex items-center gap-1">
            <Building2 className="h-3.5 w-3.5" />
            {c.department}
          </span>
        </div>
        <p className="text-xs italic text-slate-400">Reported by an anonymous citizen</p>
        <div className="flex items-center justify-between pt-1">
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={onUpvote}
            className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-indigo-50 dark:bg-slate-800 dark:text-slate-200"
          >
            <ThumbsUp className="h-3.5 w-3.5" /> {c.upvotes} facing this
          </motion.button>
          <span className="text-[11px] text-slate-400">{format(new Date(c.createdAt), "d MMM yyyy")}</span>
        </div>
        <Link
          href={href}
          className="block rounded-xl bg-slate-900 py-2 text-center text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          View details
        </Link>
      </div>
    </motion.article>
  );
}
