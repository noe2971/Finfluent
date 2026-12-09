// The money health score: 0–100 across four pillars (spend, save, borrow,
// plan), 25 points each, in the spirit of four-pillar financial health
// measures. Rules of thumb for learning, not personal advice.

import { toNumber, hasNumber, parseDate } from "./format";
import { monthlyCosts, monthlyIncome, totalDebt } from "./money";
import { cleanCompleted } from "./lessons";

export const BANDS = [
  { min: 80, label: "Healthy", tone: "note", body: "Strong habits across the board. Keep them going." },
  { min: 40, label: "Building", tone: "marigold", body: "Good foundations, with a few things worth tightening." },
  { min: 0, label: "Getting started", tone: "rose", body: "Everyone starts somewhere. Small steps move this fast." },
];

export const bandFor = (score) => BANDS.find((b) => score >= b.min) ?? BANDS[BANDS.length - 1];

/** Expenses dated in a given month (defaults to this month). */
export function expensesInMonth(expenses, date = new Date()) {
  if (!Array.isArray(expenses)) return [];
  return expenses.filter((e) => {
    const d = parseDate(e?.date);
    return d && d.getFullYear() === date.getFullYear() && d.getMonth() === date.getMonth();
  });
}

export const spentInMonth = (expenses, date) => expensesInMonth(expenses, date).reduce((s, e) => s + toNumber(e.amount), 0);

const listed = (v) => (Array.isArray(v) ? v.filter((x) => x && x !== "None") : []);

export function moneyScore(profile, today = new Date()) {
  const p = profile || {};
  const income = monthlyIncome(p);
  const costs = monthlyCosts(p);
  const budget = toNumber(p.budget);
  const spent = spentInMonth(p.expenses, today);
  const expenses = Array.isArray(p.expenses) ? p.expenses : [];
  const debt = totalDebt(p.liabilities);
  const annual = toNumber(p.salary);
  const emergency = toNumber(p.emergencyFundAmount);
  const goals = Array.isArray(p.savingsGoals) ? p.savingsGoals.length : 0;
  const lessons = cleanCompleted(p.completedLessonIds).length;

  // Spend: staying within budget, and costs compared with income.
  const spend = { key: "spend", label: "Spend", score: 0, tips: [] };
  if (budget > 0) {
    const used = spent / budget;
    spend.score += used <= 1 ? 13 : used <= 1.1 ? 7 : 2;
    if (used > 1) spend.tips.push({ text: "You're over this month's budget. Look at your biggest category first.", to: "/finances" });
  } else if (expenses.length) {
    spend.score += 5;
    spend.tips.push({ text: "Set a monthly budget so you can see what's left to spend.", to: "/finances" });
  } else {
    spend.tips.push({ text: "Set a budget and log a few expenses to see where your money goes.", to: "/finances" });
  }
  if (income > 0 && costs > 0) {
    const ratio = costs / income;
    spend.score += ratio <= 0.7 ? 12 : ratio <= 0.85 ? 8 : ratio <= 1 ? 4 : 0;
    if (ratio > 0.85) spend.tips.push({ text: "Your costs take most of your income. The 50/30/20 split can help you rebalance.", to: "/tools/budget-planner" });
  } else {
    spend.tips.push({ text: "Add your income and monthly costs to your profile.", to: "/profile" });
  }

  // Save: savings rate and emergency fund.
  const save = { key: "save", label: "Save", score: 0, tips: [] };
  if (income > 0 && costs > 0) {
    const rate = (income - costs) / income;
    save.score += rate >= 0.2 ? 12 : rate >= 0.1 ? 8 : rate >= 0 ? 4 : 0;
    if (rate < 0.2) save.tips.push({ text: "Aim to keep 20% of what you earn. Automating it makes it easy.", to: "/tools/sip-calculator" });
  }
  if (costs > 0) {
    const months = emergency / costs;
    save.score += months >= 6 ? 13 : months >= 3 ? 9 : months >= 1 ? 5 : months > 0 ? 2 : 0;
    if (months < 3) save.tips.push({ text: "Build an emergency fund of at least 3 months' costs.", to: "/tools/emergency-fund-calculator" });
  } else {
    save.tips.push({ text: "Add your monthly costs to see how long your emergency fund would last.", to: "/profile" });
  }

  // Borrow: debt compared with yearly income.
  const borrow = { key: "borrow", label: "Borrow", score: 0, tips: [] };
  const knowsDebt = p.liabilities && typeof p.liabilities === "object";
  if (debt === 0 && (knowsDebt || annual > 0)) borrow.score = 25;
  else if (debt > 0 && annual > 0) {
    const ratio = debt / annual;
    borrow.score = ratio <= 0.5 ? 21 : ratio <= 1 ? 17 : ratio <= 2.5 ? 10 : 4;
    if (ratio > 1) borrow.tips.push({ text: "Pay down your highest-interest debt first. Extra payments save a lot of interest.", to: "/tools/emi-calculator" });
  } else if (debt > 0) {
    borrow.score = 8;
    borrow.tips.push({ text: "Add your income so we can compare it with your debts.", to: "/profile" });
  } else {
    borrow.tips.push({ text: "Tell us about any loans in your profile.", to: "/profile" });
  }

  // Plan: protection, investing, goals and know-how.
  const plan = { key: "plan", label: "Plan", score: 0, tips: [] };
  if (listed(p.insurance).length) plan.score += 7;
  else plan.tips.push({ text: "Health insurance protects your savings from one big bill.", to: "/chatbot?q=" + encodeURIComponent("Do I need health insurance, and how do I choose a policy?") });
  if (listed(p.currentInvestments).length) plan.score += 7;
  else plan.tips.push({ text: "Start investing, even a small monthly amount. Try the practice portfolio first.", to: "/practice" });
  if (goals > 0) plan.score += 6;
  else if (p.goals) plan.score += 3;
  if (goals === 0) plan.tips.push({ text: "Turn a goal into a monthly number with a savings goal.", to: "/goals" });
  plan.score += lessons >= 3 ? 5 : lessons >= 1 ? 2 : 0;
  if (lessons < 3) plan.tips.push({ text: "Finish three lessons to build your know-how.", to: "/lessons" });

  const pillars = [spend, save, borrow, plan].map((x) => ({ ...x, score: Math.min(25, x.score), max: 25 }));
  const total = pillars.reduce((s, x) => s + x.score, 0);
  const enoughData = hasNumber(p.salary) && (hasNumber(p.costs) || budget > 0);
  const weakest = [...pillars].sort((a, b) => a.score - b.score)[0];
  return {
    total,
    band: bandFor(total),
    pillars,
    enoughData,
    nextStep: weakest.tips[0] ?? null,
    spentThisMonth: spent,
  };
}
