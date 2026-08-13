"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { uploadProofPhoto } from "./upload";
import {
  getComplaints,
  getSession,
  getUsers,
  saveComplaint,
  saveUser,
  setSession,
  subscribe,
  generateComplaintId,
} from "./db";
import type { Complaint, Session, UserProfile } from "./types";
import { GOVT_ID, GOVT_PASS } from "./constants";
import { uid } from "./utils";
import {
  firebaseAuth,
  firebaseDb,
  googleProvider,
  isFirebaseConfigured,
} from "./firebase";
import type { Status } from "./constants";

type AuthResult = { ok: boolean; error?: string; uid?: string };

type AuthCtx = {
  session: Session;
  ready: boolean;
  complaints: Complaint[];
  firebaseReady: boolean;
  signup: (email: string, password: string) => Promise<AuthResult>;
  login: (email: string, password: string) => Promise<AuthResult>;
  googleLogin: () => Promise<AuthResult>;
  logout: () => Promise<void>;
  completeProfile: (
    p: Omit<UserProfile, "uid" | "email" | "createdAt" | "profileComplete">
  ) => Promise<void>;
  govtLogin: (id: string, pass: string) => { ok: boolean; error?: string };
  fileComplaint: (
    c: Omit<
      Complaint,
      "id" | "userId" | "createdAt" | "updatedAt" | "upvotes" | "upvotedBy" | "statusHistory" | "status"
    > & { complaintId: string }
  ) => Promise<{ ok: boolean; error?: string }>;
  updateStatus: (id: string, status: Complaint["status"], remark: string) => Promise<void>;
  upvote: (id: string) => Promise<void>;
};

const Ctx = createContext<AuthCtx | null>(null);
const PASSWORDS = "ge_passwords";
const GOVT_KEY = "ge_govt";

function mapComplaint(id: string, data: Record<string, unknown>): Complaint {
  return {
    id,
    complaintId: String(data.complaintId || id),
    userId: String(data.userId || ""),
    title: String(data.title || ""),
    category: String(data.category || ""),
    department: String(data.department || ""),
    state: String(data.state || ""),
    district: String(data.district || ""),
    location: String(data.location || ""),
    description: String(data.description || ""),
    imageUrls: Array.isArray(data.imageUrls) ? (data.imageUrls as string[]) : [],
    status: (data.status as Status) || "Submitted",
    statusHistory: Array.isArray(data.statusHistory) ? (data.statusHistory as Complaint["statusHistory"]) : [],
    upvotes: Number(data.upvotes || 0),
    upvotedBy: Array.isArray(data.upvotedBy) ? (data.upvotedBy as string[]) : [],
    createdAt: String(data.createdAt || new Date().toISOString()),
    updatedAt: String(data.updatedAt || new Date().toISOString()),
  };
}

function emptyProfile(uid: string, email: string, name = ""): UserProfile {
  return {
    uid,
    email,
    name,
    mobile: "",
    state: "",
    district: "",
    city: "",
    address: "",
    createdAt: new Date().toISOString(),
    profileComplete: false,
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSess] = useState<Session>(null);
  const [ready, setReady] = useState(false);
  const [complaints, setComplaints] = useState<Complaint[]>([]);

  const loadLocal = useCallback(() => {
    if (typeof window !== "undefined" && localStorage.getItem(GOVT_KEY) === "1") {
      setSess({ kind: "govt" });
      setComplaints(getComplaints());
      return;
    }
    const s = getSession();
    const users = getUsers();
    if (s?.kind === "govt") setSess({ kind: "govt" });
    else if (s?.kind === "citizen") {
      const u = users.find((x) => x.uid === s.uid) || null;
      setSess(u ? { kind: "citizen", user: u } : null);
    } else setSess(null);
    setComplaints(getComplaints());
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured || !firebaseAuth || !firebaseDb) {
      loadLocal();
      setReady(true);
      return subscribe(loadLocal);
    }

    const unsubAuth = onAuthStateChanged(firebaseAuth, async (fbUser) => {
      if (typeof window !== "undefined" && localStorage.getItem(GOVT_KEY) === "1") {
        setSess({ kind: "govt" });
        setReady(true);
        return;
      }
      if (!fbUser || !firebaseDb) {
        setSess(null);
        setReady(true);
        return;
      }
      const refUser = doc(firebaseDb, "users", fbUser.uid);
      const snap = await getDoc(refUser);
      if (snap.exists()) {
        setSess({ kind: "citizen", user: snap.data() as UserProfile });
      } else {
        const profile = emptyProfile(fbUser.uid, fbUser.email || "", fbUser.displayName || "");
        await setDoc(refUser, profile);
        setSess({ kind: "citizen", user: profile });
      }
      setReady(true);
    });

    const unsubComplaints = onSnapshot(collection(firebaseDb, "complaints"), (snap) => {
      setComplaints(snap.docs.map((d) => mapComplaint(d.id, d.data() as Record<string, unknown>)));
    });

    return () => {
      unsubAuth();
      unsubComplaints();
    };
  }, [loadLocal]);

  const signup = async (email: string, password: string): Promise<AuthResult> => {
    try {
      if (isFirebaseConfigured && firebaseAuth && firebaseDb) {
        const cred = await createUserWithEmailAndPassword(firebaseAuth, email, password);
        const profile = emptyProfile(cred.user.uid, email);
        await setDoc(doc(firebaseDb, "users", cred.user.uid), profile);
        setSess({ kind: "citizen", user: profile });
        return { ok: true, uid: cred.user.uid };
      }
      const users = getUsers();
      if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
        return { ok: false, error: "An account with this email already exists." };
      }
      const user = emptyProfile(uid("u"), email);
      saveUser(user);
      const map = JSON.parse(localStorage.getItem(PASSWORDS) || "{}");
      map[email.toLowerCase()] = password;
      localStorage.setItem(PASSWORDS, JSON.stringify(map));
      setSession({ kind: "citizen", uid: user.uid });
      setSess({ kind: "citizen", user });
      return { ok: true, uid: user.uid };
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Signup failed";
      return { ok: false, error: msg };
    }
  };

  const login = async (email: string, password: string): Promise<AuthResult> => {
    try {
      if (isFirebaseConfigured && firebaseAuth) {
        await signInWithEmailAndPassword(firebaseAuth, email, password);
        return { ok: true };
      }
      const map = JSON.parse(localStorage.getItem(PASSWORDS) || "{}");
      if (map[email.toLowerCase()] !== password) return { ok: false, error: "Invalid email or password." };
      const user = getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (!user) return { ok: false, error: "Account not found." };
      setSession({ kind: "citizen", uid: user.uid });
      setSess({ kind: "citizen", user });
      return { ok: true };
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Login failed";
      return { ok: false, error: msg };
    }
  };

  const googleLogin = async (): Promise<AuthResult> => {
    if (!isFirebaseConfigured || !firebaseAuth || !firebaseDb) {
      return {
        ok: false,
        error: "Google sign-in needs Firebase. Add your Firebase keys to .env.local (see .env.example).",
      };
    }
    try {
      const cred = await signInWithPopup(firebaseAuth, googleProvider);
      const refUser = doc(firebaseDb, "users", cred.user.uid);
      const existing = await getDoc(refUser);
      if (!existing.exists()) {
        const profile = emptyProfile(cred.user.uid, cred.user.email || "", cred.user.displayName || "");
        await setDoc(refUser, profile);
        setSess({ kind: "citizen", user: profile });
      } else {
        setSess({ kind: "citizen", user: existing.data() as UserProfile });
      }
      return { ok: true, uid: cred.user.uid };
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Google sign-in failed";
      return { ok: false, error: msg };
    }
  };

  const logout = async () => {
    localStorage.removeItem(GOVT_KEY);
    setSession(null);
    setSess(null);
    if (firebaseAuth) await signOut(firebaseAuth);
  };

  const completeProfile = async (
    p: Omit<UserProfile, "uid" | "email" | "createdAt" | "profileComplete">
  ) => {
    if (session?.kind !== "citizen") return;
    const user: UserProfile = { ...session.user, ...p, profileComplete: true };
    if (firebaseDb) await setDoc(doc(firebaseDb, "users", user.uid), user, { merge: true });
    else saveUser(user);
    setSess({ kind: "citizen", user });
  };

  const govtLogin = (id: string, pass: string) => {
    if (id === GOVT_ID && pass === GOVT_PASS) {
      localStorage.setItem(GOVT_KEY, "1");
      setSession({ kind: "govt" });
      setSess({ kind: "govt" });
      return { ok: true };
    }
    return { ok: false, error: "Invalid official credentials." };
  };

  const uploadImages = async (userId: string, images: string[]) => {
    const urls: string[] = [];
    for (let i = 0; i < images.length; i++) {
      const img = images[i];
      if (!img) continue;
      urls.push(await uploadProofPhoto(userId, img, i));
    }
    return urls;
  };

  const fileComplaint: AuthCtx["fileComplaint"] = async (c) => {
    if (session?.kind !== "citizen") return { ok: false, error: "Please login as a citizen." };
    try {
      const now = new Date().toISOString();
      const imageUrls = await uploadImages(session.user.uid, c.imageUrls || []);
      const rec: Complaint = {
        ...c,
        id: uid("c"),
        complaintId: c.complaintId || generateComplaintId(session.user.state),
        userId: session.user.uid,
        imageUrls,
        status: "Submitted",
        statusHistory: [{ status: "Submitted", timestamp: now, remark: "Complaint lodged." }],
        upvotes: 1,
        upvotedBy: [session.user.uid],
        createdAt: now,
        updatedAt: now,
      };
      if (firebaseDb) {
        const { id, ...payload } = rec;
        void id;
        await addDoc(collection(firebaseDb, "complaints"), {
          ...payload,
          createdAt: now,
          server: serverTimestamp(),
        });
      } else {
        saveComplaint(rec);
      }
      return { ok: true };
    } catch (e: unknown) {
      return { ok: false, error: e instanceof Error ? e.message : "Could not file complaint." };
    }
  };

  const updateStatus: AuthCtx["updateStatus"] = async (id, status, remark) => {
    const now = new Date().toISOString();
    if (firebaseDb) {
      const refC = doc(firebaseDb, "complaints", id);
      const snap = await getDoc(refC);
      const history = (snap.data()?.statusHistory as Complaint["statusHistory"]) || [];
      await updateDoc(refC, {
        status,
        updatedAt: now,
        statusHistory: [...history, { status, timestamp: now, remark }],
      });
      return;
    }
    const all = getComplaints();
    const found = all.find((x) => x.id === id);
    if (!found) return;
    found.status = status;
    found.updatedAt = now;
    found.statusHistory.push({ status, timestamp: now, remark });
    saveComplaint(found);
  };

  const upvote = async (id: string) => {
    if (session?.kind !== "citizen") return;
    if (firebaseDb) {
      const refC = doc(firebaseDb, "complaints", id);
      const snap = await getDoc(refC);
      const voted = (snap.data()?.upvotedBy as string[]) || [];
      if (voted.includes(session.user.uid)) return;
      await updateDoc(refC, { upvotedBy: [...voted, session.user.uid], upvotes: voted.length + 1 });
      return;
    }
    const all = getComplaints();
    const found = all.find((x) => x.id === id);
    if (!found || found.upvotedBy.includes(session.user.uid)) return;
    found.upvotedBy.push(session.user.uid);
    found.upvotes += 1;
    saveComplaint(found);
  };

  const value = useMemo(
    () => ({
      session,
      ready,
      complaints,
      firebaseReady: isFirebaseConfigured,
      signup,
      login,
      googleLogin,
      logout,
      completeProfile,
      govtLogin,
      fileComplaint,
      updateStatus,
      upvote,
    }),
    // Auth helpers close over latest session/complaints.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [session, ready, complaints]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth");
  return v;
}
