"use client";

import Link from "next/link";
import { Button, Logo } from "@/components/ui";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  MapPinned,
  Radio,
  EyeOff,
  ArrowRight,
  Landmark,
} from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion";
import { ThemeToggle } from "@/components/theme-toggle";

const features = [
  {
    icon: MapPinned,
    title: "State-locked feeds",
    body: "A Tamil Nadu citizen only sees Tamil Nadu issues. No noise from other states.",
  },
  {
    icon: EyeOff,
    title: "Absolute anonymity",
    body: "Public cards show the problem and photo proof — never your name, phone, or address.",
  },
  {
    icon: Radio,
    title: "Live status tracking",
    body: "When an officer updates a file, your timeline moves instantly — like a delivery tracker.",
  },
  {
    icon: ShieldCheck,
    title: "Auto department routing",
    body: "Pick a category. We route Water to Water Resources, Roads to PWD, and so on.",
  },
];

const steps = [
  "Create a citizen account and set your state.",
  "File a grievance with photo proof. Your identity stays private.",
  "Your complaint is routed to the right department.",
  "Track official status updates on a live timeline.",
];

export default function Landing() {
  return (
    <div className="mesh min-h-screen">
      <div className="orb left-[-80px] top-24 h-56 w-56 bg-indigo-400/30" />
      <div className="orb right-[-40px] top-40 h-48 w-48 bg-orange-400/25" style={{ animationDelay: "1.4s" }} />
      <div className="orb bottom-10 left-1/3 h-40 w-40 bg-emerald-400/20" style={{ animationDelay: "2.2s" }} />

      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-10 mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-5"
      >
        <Logo />
        <div className="flex flex-wrap items-center justify-end gap-2">
          <ThemeToggle />
          <Link href="/govt-login" className="hidden text-sm font-medium text-slate-500 transition hover:text-indigo-400 dark:text-slate-400 sm:block">
            Officials
          </Link>
          <Link href="/login" className="text-sm font-semibold text-slate-700 transition hover:text-indigo-600">
            Login
          </Link>
          <Link href="/signup">
            <Button className="btn-shine">File a grievance</Button>
          </Link>
        </div>
      </motion.header>

      <section className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-10 md:grid-cols-2 md:pt-16">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.p
            variants={fadeUp}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100 shadow-sm dark:bg-slate-900/80 dark:text-indigo-300 dark:ring-indigo-500/30"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 live-dot" />
            Built for Indian civic accountability
          </motion.p>
          <motion.h1 variants={fadeUp} className="font-display text-4xl font-extrabold leading-[1.08] text-slate-900 md:text-6xl">
            Your voice, heard.
            <span className="mt-1 block bg-gradient-to-r from-indigo-600 via-violet-500 to-orange-500 bg-clip-text text-transparent">
              Your issues, resolved.
            </span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-5 max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-300">
            GrievEase India connects citizens with local authorities. File with photo proof,
            stay anonymous on the public feed, and watch live status updates from the ward office.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Link href="/signup">
              <Button className="btn-shine px-6 py-3">
                Start as citizen <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/govt-login">
              <Button variant="outline" className="px-6 py-3">
                <Landmark className="h-4 w-4" /> Government portal
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 28, rotate: 1 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="glass rounded-3xl p-8 shadow-glass"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">How it works</p>
            <ol className="mt-5 space-y-4">
              {steps.map((step, i) => (
                <motion.li
                  key={step}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.12 }}
                  className="group flex gap-3"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-500 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition group-hover:scale-110">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-sm font-medium text-slate-700 dark:text-slate-200">{step}</p>
                </motion.li>
              ))}
            </ol>
          </motion.div>
        </motion.div>
      </section>

      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative z-10 mx-auto grid max-w-6xl gap-4 px-4 pb-24 md:grid-cols-2 lg:grid-cols-4"
      >
        {features.map((f) => (
          <motion.div
            key={f.title}
            variants={fadeUp}
            whileHover={{ y: -8, scale: 1.02 }}
            className="rounded-2xl border border-slate-100 bg-white/90 p-5 shadow-card dark:border-white/10 dark:bg-slate-900/80"
          >
            <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
              <f.icon className="h-5 w-5" />
            </div>
            <h3 className="font-display font-bold">{f.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{f.body}</p>
          </motion.div>
        ))}
      </motion.section>
    </div>
  );
}
