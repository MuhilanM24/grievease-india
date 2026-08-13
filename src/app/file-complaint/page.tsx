"use client";

import { Navbar } from "@/components/navbar";
import { Button, Input, Select, Textarea } from "@/components/ui";
import { CATEGORIES, CATEGORY_TO_DEPT } from "@/lib/constants";
import { useAuth } from "@/lib/auth-store";
import { generateComplaintId } from "@/lib/db";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fileToCompressedDataUrl } from "@/lib/images";

export default function FileComplaint() {
  const { session, ready, fileComplaint } = useAuth();
  const router = useRouter();
  const user = session?.kind === "citizen" ? session.user : null;
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!ready) return;
    if (!session || session.kind !== "citizen") router.replace("/login");
    else if (!session.user.profileComplete) router.replace("/profile-setup");
  }, [ready, session, router]);

  if (!user) return null;
  const dept = CATEGORY_TO_DEPT[category];

  return (
    <div className="mesh min-h-screen">
      <Navbar />
      <main className="relative z-10 mx-auto max-w-2xl px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-slate-100 bg-white/90 p-8 shadow-card backdrop-blur dark:border-white/10 dark:bg-slate-900/80"
        >
          <h1 className="font-display text-2xl font-extrabold">File a complaint</h1>
          <p className="mt-1 text-sm text-slate-500">
            Photo proof is public. Your name, phone and address are never shown.
          </p>
          <form
            className="mt-6 space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              setError("");
              setBusy(true);
              const r = await fileComplaint({
                complaintId: generateComplaintId(user.state),
                title,
                category,
                department: dept,
                state: user.state,
                district: user.district,
                location,
                description,
                imageUrls: images,
              });
              setBusy(false);
              if (!r.ok) setError(r.error || "Could not submit. Check Firebase Storage rules.");
              else router.push("/my-complaints");
            }}
          >
            <Input label="Title" maxLength={100} value={title} onChange={(e) => setTitle(e.target.value)} required />
            <Select label="Category" value={category} onChange={(e) => setCategory(e.target.value as typeof category)}>
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </Select>
            <motion.div
              key={dept}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl bg-indigo-50 px-4 py-3 text-sm text-indigo-800"
            >
              Auto-routed to <strong>{dept}</strong> · State locked to <strong>{user.state}</strong>
            </motion.div>
            <Input label="Landmark / location" value={location} onChange={(e) => setLocation(e.target.value)} required />
            <Textarea
              label="Detailed description"
              minLength={20}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Photo proof (up to 3)</span>
              <input
                type="file"
                accept="image/*"
                multiple
                className="w-full rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-sm transition hover:border-indigo-300"
                onChange={async (e) => {
                  const files = Array.from(e.target.files || []).slice(0, 3);
                  try {
                    const next = await Promise.all(files.map((f) => fileToCompressedDataUrl(f)));
                    setImages(next);
                  } catch {
                    setError("Could not read that photo. Use a JPG or PNG under 5MB.");
                  }
                }}
              />
            </label>
            {images.length > 0 && (
              <div className="flex gap-2">
                {images.map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <motion.img
                    key={i}
                    src={src}
                    alt=""
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="h-20 w-20 rounded-xl object-cover"
                  />
                ))}
              </div>
            )}
            <Button type="submit" className="btn-shine w-full">
              Submit grievance
            </Button>
          </form>
        </motion.div>
      </main>
    </div>
  );
}
