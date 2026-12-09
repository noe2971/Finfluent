// Progress kept in the browser for visitors who haven't signed in yet.
// When they create an account it is copied into their profile (see
// useSyncVisitorProgress), so nothing they did before signing up is lost.

import { useCallback, useEffect, useState } from "react";
import { cleanCompleted } from "./lessons";
import { guessCurrency } from "./meta";

const KEYS = {
  lessons: "completedLessonIds",
  quiz: "finfluent.quizScores",
  personality: "finfluent.personality",
  currency: "finfluent.currency",
  scams: "finfluent.scamSpotter",
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private browsing: progress lasts for this visit only.
  }
}

export const visitorLessons = () => cleanCompleted(read(KEYS.lessons, []));
export const visitorQuizScores = () => {
  const raw = read(KEYS.quiz, {});
  return raw && typeof raw === "object" ? raw : {};
};
export const visitorPersonality = () => read(KEYS.personality, null);

export function saveVisitorLessons(ids) {
  write(KEYS.lessons, cleanCompleted(ids));
}
export function saveVisitorQuizScore(lessonId, score) {
  const scores = visitorQuizScores();
  scores[lessonId] = Math.max(score, scores[lessonId] ?? 0);
  write(KEYS.quiz, scores);
}
export function saveVisitorPersonality(result) {
  write(KEYS.personality, result);
}
export const visitorScams = () => read(KEYS.scams, null);
export function saveVisitorScams(record) {
  write(KEYS.scams, record);
}

/** The visitor's chosen display currency (rupees or dollars on public pages). */
export function useVisitorCurrency() {
  const [currency, setCurrency] = useState(() => {
    const saved = read(KEYS.currency, null);
    return saved === "INR" || saved === "USD" ? saved : guessCurrency();
  });
  const choose = useCallback((next) => {
    setCurrency(next);
    write(KEYS.currency, next);
  }, []);
  return [currency, choose];
}

/** Visitor lesson progress as React state. */
export function useVisitorLessons() {
  const [ids, setIds] = useState(visitorLessons);
  useEffect(() => {
    const onStorage = (e) => e.key === KEYS.lessons && setIds(visitorLessons());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  return ids;
}

/**
 * Copy anything a visitor did before signing in (lessons, quiz scores,
 * personality result) into their profile, once the profile has loaded.
 */
export function mergeVisitorProgress(profile) {
  const patch = {};
  const saved = cleanCompleted(profile?.completedLessonIds);
  const union = cleanCompleted([...saved, ...visitorLessons()]);
  if (union.length > saved.length) patch.completedLessonIds = union;

  const local = visitorQuizScores();
  const stored = profile?.quizScores && typeof profile.quizScores === "object" ? profile.quizScores : {};
  const merged = { ...stored };
  let changed = false;
  for (const [id, score] of Object.entries(local)) {
    const n = Number(score);
    if (Number.isFinite(n) && n > (Number(merged[id]) || 0)) {
      merged[id] = Math.min(3, Math.round(n));
      changed = true;
    }
  }
  if (changed) patch.quizScores = merged;

  const personality = visitorPersonality();
  if (personality?.type && !profile?.personality?.type) patch.personality = personality;

  const scams = visitorScams();
  if (Number.isFinite(scams?.best) && scams.best > (Number(profile?.scamSpotter?.best) || -1)) patch.scamSpotter = scams;
  return patch;
}
