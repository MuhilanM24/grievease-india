"use client";

import { STATE_CODES } from "./constants";
import type { Complaint, UserProfile } from "./types";
import { uid } from "./utils";

const USERS = "ge_users_v2";
const COMPLAINTS = "ge_complaints_v2";
const SESSION = "ge_session_v2";
const EVENT = "ge-db-change";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function subscribe(cb: () => void) {
  const handler = () => cb();
  window.addEventListener(EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function getUsers(): UserProfile[] {
  return read<UserProfile[]>(USERS, []);
}

export function saveUser(user: UserProfile) {
  const users = getUsers();
  const i = users.findIndex((u) => u.uid === user.uid);
  if (i >= 0) users[i] = user;
  else users.push(user);
  write(USERS, users);
}

export function getComplaints(): Complaint[] {
  return read<Complaint[]>(COMPLAINTS, []);
}

export function saveComplaint(c: Complaint) {
  const all = getComplaints();
  const i = all.findIndex((x) => x.id === c.id);
  if (i >= 0) all[i] = c;
  else all.unshift(c);
  write(COMPLAINTS, all);
}

export function getSession(): { kind: "citizen"; uid: string } | { kind: "govt" } | null {
  return read(SESSION, null);
}

export function setSession(s: { kind: "citizen"; uid: string } | { kind: "govt" } | null) {
  write(SESSION, s);
}

export function generateComplaintId(state: string) {
  const code = STATE_CODES[state] || "IN";
  const year = new Date().getFullYear();
  const n = Math.floor(1000 + Math.random() * 9000);
  return `GE-${code}-${year}-${n}`;
}


