// Personal-finance calculations from the profile document.
//
// Field meanings (as saved by the Profile and Budget pages):
//   salary              annual income
//   costs               typical monthly living costs
//   budget              monthly spending budget
//   moneySpent          total of the tracked expenses
//   expenses            [{ name, amount, date, category? }]
//   savingsAmount       money saved so far
//   emergencyFundAmount money set aside for emergencies
//   liabilities         { "Car Loan": "250000", ... } outstanding debts

import { hasNumber, toNumber } from "./format";

export const EXPENSE_CATEGORIES = [
  "Housing",
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Education",
  "Health",
  "Fun",
  "Other",
];

export const CATEGORY_COLORS = {
  Housing: "#1F1A3D",
  Food: "#16775A",
  Transport: "#8174E0",
  Shopping: "#F0A230",
  Bills: "#5E5A7D",
  Education: "#2FA47F",
  Health: "#C0394F",
  Fun: "#B4B2C5",
  Other: "#D3D2DE",
};

/** Spending grouped by category, largest first. */
export function spendingByCategory(expenses) {
  const totals = new Map();
  for (const e of Array.isArray(expenses) ? expenses : []) {
    const cat = categoryOf(e);
    totals.set(cat, (totals.get(cat) ?? 0) + toNumber(e.amount));
  }
  return [...totals.entries()]
    .map(([name, value]) => ({ name, value, color: CATEGORY_COLORS[name] }))
    .filter((c) => c.value > 0)
    .sort((a, b) => b.value - a.value);
}

/** Guess a category for older expenses saved without one. */
export function categoryOf(expense) {
  if (expense?.category && EXPENSE_CATEGORIES.includes(expense.category)) return expense.category;
  const name = String(expense?.name ?? "").toLowerCase();
  const rules = [
    ["Housing", /rent|loan|mortgage|emi|home|house|maintenance/],
    ["Food", /food|dinner|lunch|breakfast|grocer|restaurant|cafe|coffee|zomato|swiggy|snack/],
    ["Transport", /uber|ola|taxi|cab|fuel|petrol|diesel|metro|bus|train|flight|travel|trip/],
    ["Bills", /bill|electric|water|gas|phone|mobile|internet|wifi|recharge|subscription|netflix|spotify/],
    ["Education", /school|college|course|book|tuition|fees|class|pencil|stationery/],
    ["Health", /doctor|medic|pharma|hospital|gym|health|insurance/],
    ["Shopping", /amazon|flipkart|clothes|shoes|shopping|bought|ps5|phone case|gift/],
    ["Fun", /movie|game|party|concert|fun|outing/],
  ];
  return rules.find(([, re]) => re.test(name))?.[0] ?? "Other";
}

export function totalDebt(liabilities) {
  if (!liabilities || typeof liabilities !== "object") return 0;
  return Object.values(liabilities).reduce((sum, v) => sum + toNumber(v), 0);
}

export function monthlyIncome(profile) {
  return toNumber(profile?.salary) / 12;
}

/** Monthly living costs: the profile estimate, else the budget. */
export function monthlyCosts(profile) {
  if (hasNumber(profile?.costs) && toNumber(profile.costs) > 0) return toNumber(profile.costs);
  return toNumber(profile?.budget);
}

/**
 * Key health indicators, each with a plain-language verdict.
 * Benchmarks are common rules of thumb, not personal advice.
 */
export function healthIndicators(profile) {
  const income = monthlyIncome(profile);
  const costs = monthlyCosts(profile);
  const emergency = toNumber(profile?.emergencyFundAmount);
  const debt = totalDebt(profile?.liabilities);
  const annual = toNumber(profile?.salary);

  const indicators = [];

  if (costs > 0) {
    const months = emergency / costs;
    indicators.push({
      key: "emergency",
      label: "Emergency fund",
      value: months,
      display: `${months >= 10 ? Math.round(months) : months.toFixed(1)} months`,
      target: "3–6 months of costs",
      progress: Math.min(months / 6, 1),
      tone: months >= 6 ? "good" : months >= 3 ? "ok" : "low",
      verdict:
        months >= 6
          ? "Fully covered. Six months of costs is the usual target."
          : months >= 3
          ? "Covered for the basics. Keep building towards six months."
          : "Below three months. This is usually the first thing to build.",
    });
  }

  if (income > 0 && costs > 0) {
    const rate = ((income - costs) / income) * 100;
    indicators.push({
      key: "savings",
      label: "Savings rate",
      value: rate,
      display: `${Math.round(rate)}%`,
      target: "20% or more of income",
      progress: Math.max(0, Math.min(rate / 20, 1)),
      tone: rate >= 20 ? "good" : rate >= 10 ? "ok" : "low",
      verdict:
        rate >= 20
          ? "Healthy. You keep at least a fifth of what you earn."
          : rate >= 10
          ? "A start. The common benchmark is 20% of income."
          : rate >= 0
          ? "Tight. Most of your income goes on costs each month."
          : "Your costs are higher than your income.",
    });
  }

  if (annual > 0) {
    const ratio = debt / annual;
    indicators.push({
      key: "debt",
      label: "Debt to income",
      value: ratio,
      display: debt === 0 ? "No debt" : `${ratio.toFixed(1)}× income`,
      target: "Under 1× annual income",
      progress: debt === 0 ? 1 : Math.max(0, Math.min(1 - ratio / 3, 1)),
      tone: ratio <= 1 ? "good" : ratio <= 2.5 ? "ok" : "low",
      verdict:
        debt === 0
          ? "Debt-free. Nothing is eating into your income."
          : ratio <= 1
          ? "Manageable compared with what you earn."
          : ratio <= 2.5
          ? "Significant. Paying down high-interest debt first helps most."
          : "High. Debt repayment is likely your biggest lever.",
    });
  }

  return indicators;
}

/** How much of the profile is filled in, 0–100. */
export function profileCompleteness(profile) {
  const checks = [
    !!profile?.name,
    hasNumber(profile?.age),
    hasNumber(profile?.salary),
    hasNumber(profile?.costs),
    Array.isArray(profile?.bigExpenses) && profile.bigExpenses.length > 0,
    !!profile?.savings,
    !!profile?.emergencyFund,
    Array.isArray(profile?.currentInvestments) && profile.currentInvestments.length > 0,
    Array.isArray(profile?.insurance),
    !!profile?.goals,
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

/** A compact description of the user for AI prompts. Never includes contact details. */
export function profileForAI(profile, currency = "USD") {
  if (!profile || Object.keys(profile).length === 0) return "No profile provided.";
  const list = (v) => (Array.isArray(v) && v.length ? v.join(", ") : "none");
  const debts = profile.liabilities && Object.keys(profile.liabilities).length
    ? Object.entries(profile.liabilities).map(([k, v]) => `${k} ${toNumber(v)}`).join(", ")
    : "none";
  return [
    `Currency: ${currency}`,
    profile.age ? `Age: ${profile.age}` : null,
    hasNumber(profile.salary) ? `Annual income: ${toNumber(profile.salary)}` : null,
    hasNumber(profile.costs) ? `Monthly living costs: ${toNumber(profile.costs)}` : null,
    hasNumber(profile.budget) ? `Monthly budget: ${toNumber(profile.budget)}` : null,
    hasNumber(profile.moneySpent) ? `Tracked spending: ${toNumber(profile.moneySpent)}` : null,
    `Biggest expense areas: ${list(profile.bigExpenses)}`,
    `Debts: ${debts}`,
    `Savings: ${profile.savings === "Yes" ? toNumber(profile.savingsAmount) : profile.savings || "unknown"}`,
    `Emergency fund: ${profile.emergencyFund === "Yes" ? toNumber(profile.emergencyFundAmount) : profile.emergencyFund || "unknown"}`,
    `Insurance: ${list(profile.insurance)}`,
    `Currently invests in: ${list(profile.currentInvestments)}`,
    `Wants to learn about: ${list(profile.desiredInvestments)}`,
    profile.goals ? `Goals: ${profile.goals}` : null,
  ]
    .filter(Boolean)
    .join("; ");
}
