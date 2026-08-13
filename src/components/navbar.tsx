"use client";

import Link from "next/link";
import { Button, Logo } from "./ui";
import { useAuth } from "@/lib/auth-store";
import { LogOut, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { ThemeToggle } from "./theme-toggle";
import { BackButton } from "./back-button";

export function Navbar() {
  const { session, logout } = useAuth();
  const user = session?.kind === "citizen" ? session.user : null;
  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-30 border-b border-white/50 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-3">
          <BackButton fallback={user ? "/dashboard" : "/"} />
          <Link href={user ? "/dashboard" : "/"}>
            <Logo />
          </Link>
        </div>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
          {user && (
            <>
              <Link href="/dashboard" className="transition hover:text-indigo-600">
                Dashboard
              </Link>
              <Link href="/feed" className="transition hover:text-indigo-600">
                Community
              </Link>
              <Link href="/my-complaints" className="transition hover:text-indigo-600">
                My complaints
              </Link>
            </>
          )}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle compact />
          {user ? (
            <>
              <Link href="/file-complaint">
                <Button className="btn-shine hidden sm:inline-flex">
                  <Plus className="h-4 w-4" /> File complaint
                </Button>
              </Link>
              <motion.div
                whileHover={{ scale: 1.06 }}
                className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-indigo-600 to-orange-500 text-xs font-bold text-white shadow-md"
              >
                {(user.name || user.email).slice(0, 1).toUpperCase()}
              </motion.div>
              <button onClick={logout} className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-800">
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-semibold text-slate-700">
                Login
              </Link>
              <Link href="/signup">
                <Button className="btn-shine">Get started</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.header>
  );
}
