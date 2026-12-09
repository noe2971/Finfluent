// The free calculators, shared by the landing page, the tools hub, the
// sitemap and the signed-in navigation. Slugs are public URLs: don't rename.

import { compareRegimes, debtPayoff, emergencyFund, fixedDeposit, goalPlan, inflation, loan, lumpSum, ppf, retirement, sip, split503020 } from "./calc";
import { formatMoney, formatMoneyShort } from "./format";

export const TOOLS = [
  {
    slug: "sip-calculator",
    group: "grow",
    name: "SIP calculator",
    short: "What a monthly investment could grow to.",
    description: "See how a monthly SIP grows with compounding, with an optional yearly step-up.",
    lesson: "index-funds",
  },
  {
    slug: "income-tax-calculator",
    group: "tax",
    name: "Income tax calculator",
    short: "Old or new regime: which one costs you less.",
    description: "Compare India's old and new tax regimes for FY 2026-27 and see your tax, take-home pay and the better choice.",
    lesson: null,
    inrOnly: true,
  },
  {
    slug: "compound-interest-calculator",
    group: "grow",
    name: "Compound interest",
    short: "Watch a lump sum grow, with or without top-ups.",
    description: "Calculate compound interest on a one-off amount, with optional monthly additions.",
    lesson: "introduction-to-investing",
  },
  {
    slug: "goal-planner",
    group: "grow",
    name: "Goal planner",
    short: "The monthly amount to reach any goal on time.",
    description: "Work out how much to save each month for a laptop, a trip, a deposit or anything else.",
    lesson: "introduction-to-investing",
  },
  {
    slug: "emi-calculator",
    group: "tax",
    name: "Loan EMI calculator",
    short: "Your monthly instalment and the true cost of a loan.",
    description: "Calculate a loan's EMI, total interest and how extra payments shorten it.",
    lesson: "fixed-deposits-and-bonds",
  },
  {
    slug: "fd-calculator",
    group: "grow",
    name: "FD calculator",
    short: "What a fixed deposit pays, and what it's really worth.",
    description: "Work out a fixed deposit's maturity amount and interest, and what it's worth after inflation.",
    lesson: "fixed-deposits-and-bonds",
  },
  {
    slug: "ppf-calculator",
    group: "grow",
    name: "PPF calculator",
    short: "Tax-free growth over 15 years and beyond.",
    description: "See what yearly Public Provident Fund deposits grow to over 15 years, and with 5-year extensions.",
    lesson: "fixed-deposits-and-bonds",
    inrOnly: true,
  },
  {
    slug: "debt-payoff-calculator",
    group: "tax",
    name: "Debt payoff planner",
    short: "The fastest, cheapest way out of debt.",
    description: "Plan how to clear credit cards and loans, and compare paying the highest rate first with the smallest balance first.",
    lesson: null,
  },
  {
    slug: "emergency-fund-calculator",
    group: "plan",
    name: "Emergency fund",
    short: "How big your safety net should be.",
    description: "Find your emergency fund target and how long it will take to build.",
    lesson: "introduction-to-investing",
  },
  {
    slug: "retirement-calculator",
    group: "grow",
    name: "Retirement planner",
    short: "The pot you'll need, and the monthly saving to get there.",
    description: "Estimate your retirement number and the monthly investment needed to reach it.",
    lesson: "retirement-planning",
  },
  {
    slug: "inflation-calculator",
    group: "plan",
    name: "Inflation calculator",
    short: "What things will cost, and what money will be worth.",
    description: "See how inflation raises prices and shrinks what your money can buy.",
    lesson: "introduction-to-investing",
  },
  {
    slug: "budget-planner",
    group: "plan",
    name: "50/30/20 budget",
    short: "Split your pay into needs, wants and savings.",
    description: "Split your take-home pay with the 50/30/20 rule and see what each part covers.",
    lesson: "diversification",
  },
];

/** Calculator sections on the hub page, in order. */
export const TOOL_GROUPS = [
  { id: "grow", title: "Save and invest", body: "See how money grows, and what it takes to reach a goal." },
  { id: "tax", title: "Tax and borrowing", body: "Keep more of your pay and pay less interest." },
  { id: "plan", title: "Everyday planning", body: "Budget, build a safety net and stay ahead of rising prices." },
];

export const toolBySlug = (slug) => TOOLS.find((t) => t.slug === slug);

/** Tools that only make sense in rupees (Indian tax rules and schemes). */
export const toolCurrency = (tool, currency) => (tool?.inrOnly ? "INR" : currency);


/** A one-line worked example for each calculator, in rupees or dollars. */
export function toolExample(slug, currency) {
  const inr = currency === "INR";
  const m = (v) => formatMoney(Math.round(v), currency);
  const s = (v) => formatMoneyShort(v, currency);
  switch (slug) {
    case "sip-calculator": {
      const monthly = inr ? 5000 : 200;
      return `${m(monthly)} a month for 20 years could grow to ${s(sip({ monthly, rate: inr ? 12 : 10, years: 20 }).value)}`;
    }
    case "compound-interest-calculator": {
      const principal = inr ? 100000 : 5000;
      return `${m(principal)} left for 15 years at ${inr ? 10 : 8}% becomes ${s(lumpSum({ principal, rate: inr ? 10 : 8, years: 15 }).value)}`;
    }
    case "goal-planner": {
      const target = inr ? 60000 : 1200;
      return `A ${m(target)} laptop in 2 years means ${m(goalPlan({ target, years: 2, rate: inr ? 6 : 4 }).monthly)} a month`;
    }
    case "emi-calculator": {
      const principal = inr ? 1000000 : 20000;
      return `A ${s(principal)} loan over 5 years at ${inr ? 9 : 7}% costs ${m(loan({ principal, rate: inr ? 9 : 7, years: 5 }).emi)} a month`;
    }
    case "emergency-fund-calculator": {
      const essentials = inr ? 25000 : 2000;
      return `Essentials of ${m(essentials)} a month need a ${s(emergencyFund({ essentials, months: 6, saved: 0, monthlySaving: 0 }).target)} safety net`;
    }
    case "retirement-calculator": {
      const r = retirement({ age: 22, retireAge: 60, monthlySpend: inr ? 30000 : 2500, inflation: inr ? 6 : 3, rate: inr ? 12 : 10, withdrawal: 4 });
      return `Spend ${m(inr ? 30000 : 2500)} a month today? Save about ${m(r.monthly)} a month from 22`;
    }
    case "inflation-calculator":
      return `${m(100)} of shopping today will cost about ${m(inflation({ amount: 100, rate: inr ? 6 : 3, years: 20 }).futureCost)} in 20 years`;
    case "budget-planner": {
      const pay = inr ? 40000 : 3000;
      const [needs, wants, save] = split503020(pay);
      return `On ${m(pay)}: ${m(needs.amount)} needs, ${m(wants.amount)} wants, ${m(save.amount)} saved`;
    }
    case "income-tax-calculator": {
      const r = compareRegimes({ income: 1500000, deductions: 200000 });
      return `On a ₹15 lakh salary: ${formatMoney(Math.round(r.new.total), "INR")} tax in the new regime, ${formatMoney(Math.round(r.old.total), "INR")} in the old with ₹2 lakh of deductions`;
    }
    case "fd-calculator": {
      const principal = inr ? 100000 : 5000;
      return `${m(principal)} for 5 years at ${inr ? 7 : 4.5}% matures at ${m(fixedDeposit({ principal, rate: inr ? 7 : 4.5, years: 5 }).maturity)}`;
    }
    case "ppf-calculator":
      return `₹1.5 lakh a year for 15 years grows to about ${formatMoneyShort(ppf({ yearly: 150000, rate: 7.1, years: 15 }).value, "INR")}, tax-free`;
    case "debt-payoff-calculator": {
      const debts = inr
        ? [{ balance: 150000, rate: 42, min: 7500 }, { balance: 60000, rate: 14, min: 3000 }]
        : [{ balance: 6000, rate: 24, min: 180 }, { balance: 2500, rate: 8, min: 120 }];
      const r = debtPayoff({ debts, extra: inr ? 4000 : 200 });
      return `${s(debts.reduce((t, d) => t + d.balance, 0))} of debt, cleared in ${r.months} months by paying ${m(r.budget)} a month`;
    }
    default:
      return "";
  }
}
