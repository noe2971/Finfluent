// XP, levels, streaks, badges and certificates.
//
// Most XP is derived from what the profile already shows (lessons finished,
// quiz scores, goals set), so it can't be farmed by toggling things on and
// off. Daily actions add capped bonus XP, stored in `xpBonus`. Each day's
// points are kept in `activity` ({ "2026-12-08": 65 }) for streaks and the
// activity calendar.
//
// Profile fields used: completedLessonIds, quizScores, xpBonus, activity,
// daily, stats, savingsGoals, practice, personality, scamSpotter, expenses, budget.

import { LESSONS, LEVELS as LESSON_LEVELS, cleanCompleted } from "./lessons";
import { LESSON_CONTENT } from "./lessonContent";
import { profileCompleteness, monthlyCosts } from "./money";
import { toNumber, todayISO } from "./format";

export const XP = {
  lesson: 50,
  quizAnswer: 10,
  certificate: 100,
  profile: 100,
  goal: 20,
  personality: 30,
  scams: 30,
};

/** Best score in the scam spotter, 0–10, or null if never played. */
export const scamBest = (profile) => {
  const n = Number(profile?.scamSpotter?.best);
  return Number.isFinite(n) ? Math.max(0, Math.min(10, Math.round(n))) : null;
};

/** Capped daily bonuses: XP per action and how many count each day. */
export const BONUS = {
  "daily-correct": { xp: 15, cap: 1, group: "daily" },
  "daily-wrong": { xp: 5, cap: 1, group: "daily" },
  expense: { xp: 5, cap: 3 },
  coach: { xp: 2, cap: 5 },
  trade: { xp: 5, cap: 3 },
  "goal-deposit": { xp: 10, cap: 1 },
  "net-worth": { xp: 10, cap: 1 },
};

export const LEVEL_TABLE = [
  { min: 0, title: "Piggy bank" },
  { min: 120, title: "Saver" },
  { min: 300, title: "Budgeter" },
  { min: 550, title: "Planner" },
  { min: 900, title: "Investor" },
  { min: 1350, title: "Strategist" },
  { min: 1900, title: "Portfolio builder" },
  { min: 2600, title: "Money mentor" },
  { min: 3500, title: "Market sage" },
  { min: 4600, title: "Finfluencer" },
];

export const QUIZ_PASS = 2; // correct answers out of 3 to pass a lesson quiz

export function quizScores(profile) {
  const raw = profile?.quizScores;
  if (!raw || typeof raw !== "object") return {};
  return Object.fromEntries(
    Object.entries(raw)
      .map(([k, v]) => [Number(k), Math.max(0, Math.min(3, Math.round(toNumber(v))))])
      .filter(([k]) => Number.isInteger(k) && k >= 0 && k < LESSONS.length)
  );
}

/** Certificate progress for each lesson level. */
export function certificates(profile) {
  const done = new Set(cleanCompleted(profile?.completedLessonIds));
  const scores = quizScores(profile);
  return LESSON_LEVELS.map((level) => {
    const lessons = LESSONS.filter((l) => l.level === level);
    const finished = lessons.filter((l) => done.has(l.id)).length;
    const passed = lessons.filter((l) => (scores[l.id] ?? 0) >= QUIZ_PASS).length;
    const taken = lessons.filter((l) => scores[l.id] !== undefined);
    const correct = taken.reduce((s, l) => s + scores[l.id], 0);
    const avg = taken.length ? Math.round((correct / (taken.length * 3)) * 100) : 0;
    return {
      level,
      total: lessons.length,
      finished,
      passed,
      avg,
      earned: finished === lessons.length && passed === lessons.length,
    };
  });
}

export function goalsList(profile) {
  return Array.isArray(profile?.savingsGoals) ? profile.savingsGoals.filter((g) => g && typeof g === "object") : [];
}

/** XP from everything the profile shows, plus stored daily bonuses. */
export function totalXp(profile) {
  if (!profile) return 0;
  const lessons = cleanCompleted(profile.completedLessonIds).length * XP.lesson;
  const quiz = Object.values(quizScores(profile)).reduce((s, n) => s + n, 0) * XP.quizAnswer;
  const certs = certificates(profile).filter((c) => c.earned).length * XP.certificate;
  const prof = profileCompleteness(profile) === 100 ? XP.profile : 0;
  const goals = Math.min(goalsList(profile).length, 5) * XP.goal;
  const personality = profile.personality?.type ? XP.personality : 0;
  const scams = scamBest(profile) != null ? XP.scams : 0;
  return lessons + quiz + certs + prof + goals + personality + scams + Math.max(0, toNumber(profile.xpBonus));
}

export function levelInfo(xp) {
  let index = 0;
  LEVEL_TABLE.forEach((l, i) => {
    if (xp >= l.min) index = i;
  });
  const current = LEVEL_TABLE[index];
  const next = LEVEL_TABLE[index + 1] ?? null;
  return {
    level: index + 1,
    title: current.title,
    floor: current.min,
    next: next ? { level: index + 2, title: next.title, min: next.min } : null,
    progress: next ? (xp - current.min) / (next.min - current.min) : 1,
    toNext: next ? next.min - xp : 0,
  };
}

// ------------------------------------------------------------------ dates

const DAY = 864e5;
const keyOf = (d) => {
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
const fromKey = (k) => {
  const [y, m, d] = k.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const addDays = (key, n) => keyOf(new Date(fromKey(key).getTime() + n * DAY + 3600e3));

export function activityMap(profile) {
  const raw = profile?.activity;
  if (!raw || typeof raw !== "object") return {};
  return Object.fromEntries(Object.entries(raw).filter(([k, v]) => /^\d{4}-\d{2}-\d{2}$/.test(k) && toNumber(v) > 0));
}

/** Current and best streak of active days. Today counts once you're active. */
export function streak(profile, today = todayISO()) {
  const days = activityMap(profile);
  const activeToday = !!days[today];
  let current = 0;
  let cursor = activeToday ? today : addDays(today, -1);
  while (days[cursor]) {
    current += 1;
    cursor = addDays(cursor, -1);
  }
  let best = 0;
  let run = 0;
  let prev = null;
  for (const k of Object.keys(days).sort()) {
    run = prev && addDays(prev, 1) === k ? run + 1 : 1;
    best = Math.max(best, run);
    prev = k;
  }
  return { current, best: Math.max(best, current), activeToday };
}

/** The last `n` days, oldest first, with points earned on each. */
export function recentDays(profile, n, today = todayISO()) {
  const days = activityMap(profile);
  return Array.from({ length: n }, (_, i) => {
    const date = addDays(today, i - n + 1);
    return { date, points: toNumber(days[date]) };
  });
}

/** Add points to today's activity, keeping about a year of history. */
export function activityPatch(profile, points, today = todayISO()) {
  const days = { ...activityMap(profile) };
  days[today] = toNumber(days[today]) + Math.max(1, Math.round(points));
  const keys = Object.keys(days).sort();
  for (const k of keys.slice(0, Math.max(0, keys.length - 400))) delete days[k];
  return { activity: days };
}

/** Today's bonus bookkeeping, reset each day. */
export function dailyState(profile, today = todayISO()) {
  const d = profile?.daily;
  if (d && d.date === today && typeof d === "object") return { date: today, counts: { ...(d.counts || {}) }, question: d.question ?? null };
  return { date: today, counts: {}, question: null };
}

/**
 * The profile changes for one rewarded action, or null when today's cap is
 * used up. Pass `points` for derived XP (lessons, quizzes) so the day still
 * counts towards the streak.
 */
export function rewardPatch(profile, kind, { points = 0, today = todayISO(), question } = {}) {
  const rule = BONUS[kind];
  const daily = dailyState(profile, today);
  let bonus = 0;
  if (rule) {
    const group = rule.group ?? kind;
    const used = toNumber(daily.counts[group]);
    if (used >= rule.cap) return points > 0 ? { patch: activityPatch(profile, points, today), xp: 0 } : null;
    daily.counts[group] = used + 1;
    bonus = rule.xp;
  }
  if (question) daily.question = question;
  const patch = {
    ...activityPatch(profile, bonus + points, today),
    ...(rule || question ? { daily } : {}),
    ...(bonus ? { xpBonus: Math.max(0, toNumber(profile?.xpBonus)) + bonus } : {}),
  };
  return { patch, xp: bonus + points };
}

// ------------------------------------------------------------------ badges

const count = (v) => (Array.isArray(v) ? v.length : 0);

/** Every badge, with whether it's earned and progress towards it. */
export function badges(profile) {
  const p = profile || {};
  const lessons = cleanCompleted(p.completedLessonIds).length;
  const scores = Object.values(quizScores(p));
  const s = streak(p);
  const goals = goalsList(p);
  const trades = count(p.practice?.trades);
  const holdings = Object.values(p.practice?.holdings || {}).filter((h) => toNumber(h?.units) > 0).length;
  const costs = monthlyCosts(p);
  const efMonths = costs > 0 ? toNumber(p.emergencyFundAmount) / costs : 0;
  const certs = certificates(p);
  const coach = toNumber(p.stats?.coachQuestions);

  const list = [
    { id: "first-lesson", title: "First step", body: "Finish your first lesson.", group: "Learning", tone: "lavender", have: lessons, need: 1 },
    { id: "quiz-ace", title: "Quiz ace", body: "Get every answer right in a lesson quiz.", group: "Learning", tone: "lavender", have: scores.some((n) => n === 3) ? 1 : 0, need: 1 },
    { id: "scholar", title: "Scholar", body: "Finish every lesson.", group: "Learning", tone: "lavender", have: lessons, need: LESSONS.length },
    { id: "curious", title: "Curious mind", body: "Ask the AI coach 10 questions.", group: "Learning", tone: "lavender", have: coach, need: 10 },
    ...certs.map((c) => ({
      id: `cert-${c.level.toLowerCase()}`,
      title: `${c.level} graduate`,
      body: `Finish and pass every ${c.level.toLowerCase()} lesson quiz.`,
      group: "Learning",
      tone: "marigold",
      have: Math.min(c.finished, c.passed),
      need: c.total,
    })),
    { id: "streak-3", title: "On a roll", body: "Learn or track for 3 days in a row.", group: "Habits", tone: "marigold", have: s.best, need: 3 },
    { id: "streak-7", title: "Week warrior", body: "Keep a 7-day streak.", group: "Habits", tone: "marigold", have: s.best, need: 7 },
    { id: "streak-30", title: "Habit formed", body: "Keep a 30-day streak.", group: "Habits", tone: "marigold", have: s.best, need: 30 },
    { id: "budget-set", title: "Budget set", body: "Set a monthly budget.", group: "Money", tone: "note", have: toNumber(p.budget) > 0 ? 1 : 0, need: 1 },
    { id: "bookkeeper", title: "Bookkeeper", body: "Log 10 expenses.", group: "Money", tone: "note", have: count(p.expenses), need: 10 },
    { id: "goal-setter", title: "Goal setter", body: "Create a savings goal.", group: "Money", tone: "note", have: goals.length, need: 1 },
    {
      id: "goal-reached",
      title: "Goal reached",
      body: "Fully fund a savings goal.",
      group: "Money",
      tone: "note",
      have: goals.some((g) => toNumber(g.saved) >= toNumber(g.target) && toNumber(g.target) > 0) ? 1 : 0,
      need: 1,
    },
    { id: "safety-net", title: "Safety net", body: "Build an emergency fund worth 3 months of costs.", group: "Money", tone: "note", have: Math.floor(efMonths * 10) / 10, need: 3 },
    { id: "first-trade", title: "First trade", body: "Make a trade in your practice portfolio.", group: "Investing", tone: "rose", have: trades, need: 1 },
    { id: "diversified", title: "Diversified", body: "Hold 5 different investments in your practice portfolio.", group: "Investing", tone: "rose", have: holdings, need: 5 },
    { id: "scam-spotter", title: "Scam spotter", body: "Get 8 or more right in the scam spotter.", group: "You", tone: "rose", have: scamBest(p) ?? 0, need: 8 },
    { id: "self-aware", title: "Know yourself", body: "Take the money personality quiz.", group: "You", tone: "ink", have: p.personality?.type ? 1 : 0, need: 1 },
    { id: "all-about-you", title: "All about you", body: "Complete your profile.", group: "You", tone: "ink", have: profileCompleteness(p), need: 100 },
  ];
  return list.map((b) => ({ ...b, earned: b.have >= b.need, progress: Math.min(1, b.have / b.need) }));
}

/** A short, stable certificate number for a user and level. */
export function certificateId(uid, level) {
  let h = 0x811c9dc5;
  for (const ch of `${uid}|${level}`) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 0x01000193);
  }
  return `FF-${level.slice(0, 3).toUpperCase()}-${(h >>> 0).toString(36).toUpperCase().padStart(7, "0")}`;
}

/** Lesson ids that still need a passing quiz score. */
export const quizzesLeft = (profile) => LESSONS.filter((l) => (quizScores(profile)[l.id] ?? 0) < QUIZ_PASS && LESSON_CONTENT[l.id]);
