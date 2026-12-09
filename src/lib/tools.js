// The free calculators, shared by the landing page, the tools hub, the
// sitemap and the signed-in navigation. Slugs are public URLs: don't rename.

import { emergencyFund, goalPlan, inflation, loan, lumpSum, retirement, sip, split503020 } from "./calc";
import { formatMoney, formatMoneyShort } from "./format";

export const TOOLS = [
  {
    slug: "sip-calculator",
    name: "SIP calculator",
    short: "What a monthly investment could grow to.",
    description: "See how a monthly SIP grows with compounding, with an optional yearly step-up.",
    lesson: "index-funds",
  },
  {
    slug: "compound-interest-calculator",
    name: "Compound interest",
    short: "Watch a lump sum grow, with or without top-ups.",
    description: "Calculate compound interest on a one-off amount, with optional monthly additions.",
    lesson: "introduction-to-investing",
  },
  {
    slug: "goal-planner",
    name: "Goal planner",
    short: "The monthly amount to reach any goal on time.",
    description: "Work out how much to save each month for a laptop, a trip, a deposit or anything else.",
    lesson: "introduction-to-investing",
  },
  {
    slug: "emi-calculator",
    name: "Loan EMI calculator",
    short: "Your monthly instalment and the true cost of a loan.",
    description: "Calculate a loan's EMI, total interest and how extra payments shorten it.",
    lesson: "fixed-deposits-and-bonds",
  },
  {
    slug: "emergency-fund-calculator",
    name: "Emergency fund",
    short: "How big your safety net should be.",
    description: "Find your emergency fund target and how long it will take to build.",
    lesson: "introduction-to-investing",
  },
  {
    slug: "retirement-calculator",
    name: "Retirement planner",
    short: "The pot you'll need, and the monthly saving to get there.",
    description: "Estimate your retirement number and the monthly investment needed to reach it.",
    lesson: "retirement-planning",
  },
  {
    slug: "inflation-calculator",
    name: "Inflation calculator",
    short: "What things will cost, and what money will be worth.",
    description: "See how inflation raises prices and shrinks what your money can buy.",
    lesson: "introduction-to-investing",
  },
  {
    slug: "budget-planner",
    name: "50/30/20 budget",
    short: "Split your pay into needs, wants and savings.",
    description: "Split your take-home pay with the 50/30/20 rule and see what each part covers.",
    lesson: "diversification",
  },
];

export const toolBySlug = (slug) => TOOLS.find((t) => t.slug === slug);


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
    default:
      return "";
  }
}
