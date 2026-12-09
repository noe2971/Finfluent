// The maths behind the money calculators. Pure functions, no React.
//
// Conventions: rates are yearly percentages (12 means 12% a year), monthly
// contributions are paid at the start of each month (as most SIP calculators
// assume), and growth compounds monthly at rate / 12.

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

/** Monthly investing (SIP), with an optional yearly step-up in the amount. */
export function sip({ monthly, rate, years, stepUp = 0, initial = 0 }) {
  const i = rate / 100 / 12;
  const months = Math.round(clamp(years, 0, 80) * 12);
  let value = initial;
  let invested = initial;
  let amount = monthly;
  const series = [{ year: 0, invested, value }];
  for (let m = 1; m <= months; m++) {
    if (m > 1 && (m - 1) % 12 === 0) amount *= 1 + stepUp / 100;
    value = (value + amount) * (1 + i);
    invested += amount;
    if (m % 12 === 0) series.push({ year: m / 12, invested, value });
  }
  return { value, invested, gains: value - invested, series };
}

/** A one-off amount left to grow, with optional monthly additions. */
export function lumpSum({ principal, rate, years, perYear = 1, monthlyAdd = 0 }) {
  const months = Math.round(clamp(years, 0, 80) * 12);
  const periodRate = rate / 100 / perYear;
  const monthsPerPeriod = 12 / perYear;
  const monthlyRate = rate / 100 / 12;
  let base = principal;
  let added = 0;
  let invested = principal;
  const series = [{ year: 0, invested, value: principal }];
  for (let m = 1; m <= months; m++) {
    // The original amount compounds at the chosen frequency.
    if (m % monthsPerPeriod === 0) base *= 1 + periodRate;
    // Monthly additions compound monthly.
    added = (added + monthlyAdd) * (1 + monthlyRate);
    invested += monthlyAdd;
    if (m % 12 === 0) series.push({ year: m / 12, invested, value: base + added });
  }
  const value = base + added;
  return { value, invested, gains: value - invested, series };
}

/** The monthly SIP needed to reach a target, counting money already saved. */
export function goalPlan({ target, years, rate, current = 0, inflation = 0 }) {
  const n = Math.max(1, Math.round(years * 12));
  const i = rate / 100 / 12;
  const futureTarget = target * Math.pow(1 + inflation / 100, years);
  const currentGrown = current * Math.pow(1 + i, n);
  const gap = Math.max(0, futureTarget - currentGrown);
  const factor = i === 0 ? n : ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
  const monthly = gap / factor;
  const plan = sip({ monthly, rate, years, initial: current });
  return { monthly, futureTarget, currentGrown, gap, series: plan.series, invested: plan.invested, value: plan.value };
}

/** Loan instalment (EMI) and a yearly breakdown of interest and principal. */
export function loan({ principal, rate, years, extraMonthly = 0 }) {
  const n = Math.max(1, Math.round(years * 12));
  const i = rate / 100 / 12;
  const emi = i === 0 ? principal / n : (principal * i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1);
  let balance = principal;
  let totalInterest = 0;
  let months = 0;
  const yearly = [];
  let yearInterest = 0;
  let yearPrincipal = 0;
  while (balance > 0.005 && months < n) {
    const interest = balance * i;
    const pay = Math.min(balance + interest, emi + extraMonthly);
    const toPrincipal = pay - interest;
    balance -= toPrincipal;
    totalInterest += interest;
    yearInterest += interest;
    yearPrincipal += toPrincipal;
    months += 1;
    if (months % 12 === 0 || balance <= 0.005) {
      yearly.push({ year: Math.ceil(months / 12), interest: yearInterest, principal: yearPrincipal, balance: Math.max(0, balance) });
      yearInterest = 0;
      yearPrincipal = 0;
    }
  }
  return { emi, totalInterest, totalPaid: principal + totalInterest, months, yearly };
}

/** What a sum today will cost in the future, and what it will be worth. */
export function inflation({ amount, rate, years }) {
  const series = [];
  for (let y = 0; y <= years; y++) {
    const f = Math.pow(1 + rate / 100, y);
    series.push({ year: y, cost: amount * f, worth: amount / f });
  }
  const last = series[series.length - 1];
  return { futureCost: last.cost, futureWorth: last.worth, series };
}

/**
 * Retirement: the pot needed to cover today's spending (grown by inflation)
 * at a chosen yearly withdrawal rate, and the monthly saving to get there.
 */
export function retirement({ age, retireAge, monthlySpend, inflation: infl, rate, withdrawal, saved = 0 }) {
  const years = Math.max(1, retireAge - age);
  const spendAtRetirement = monthlySpend * Math.pow(1 + infl / 100, years);
  const corpus = (spendAtRetirement * 12) / (withdrawal / 100);
  const plan = goalPlan({ target: corpus, years, rate, current: saved });
  return { years, spendAtRetirement, corpus, monthly: plan.monthly, series: plan.series, multiple: 100 / withdrawal };
}

/** Emergency fund target, gap, and how long it takes to fill. */
export function emergencyFund({ essentials, months, saved, monthlySaving }) {
  const target = essentials * months;
  const gap = Math.max(0, target - saved);
  const monthsToGoal = monthlySaving > 0 ? Math.ceil(gap / monthlySaving) : null;
  return { target, gap, monthsToGoal, coverage: essentials > 0 ? saved / essentials : 0 };
}

/** The 50/30/20 split of take-home pay. */
export function split503020(income) {
  return [
    { key: "needs", label: "Needs", share: 50, amount: income * 0.5 },
    { key: "wants", label: "Wants", share: 30, amount: income * 0.3 },
    { key: "save", label: "Saving and investing", share: 20, amount: income * 0.2 },
  ];
}

/** Years for money to double at a yearly rate: the exact figure and the Rule of 72. */
export function doublingTime(rate) {
  if (rate <= 0) return { exact: Infinity, rule72: Infinity };
  return { exact: Math.log(2) / Math.log(1 + rate / 100), rule72: 72 / rate };
}

/* ----------------------------------------------------------- India tax */

// Resident individuals under 60, FY 2026-27 (AY 2027-28). Budget 2026 kept the
// FY 2025-26 slabs. Slab = [upper limit, rate %]; the last limit is Infinity.
export const TAX_RULES = {
  new: {
    label: "New regime",
    standardDeduction: 75000,
    slabs: [[400000, 0], [800000, 5], [1200000, 10], [1600000, 15], [2000000, 20], [2400000, 25], [Infinity, 30]],
    rebateUpTo: 1200000,
    surcharge: [[5000000, 0], [10000000, 10], [20000000, 15], [Infinity, 25]],
  },
  old: {
    label: "Old regime",
    standardDeduction: 50000,
    slabs: [[250000, 0], [500000, 5], [1000000, 20], [Infinity, 30]],
    rebateUpTo: 500000,
    surcharge: [[5000000, 0], [10000000, 10], [20000000, 15], [50000000, 25], [Infinity, 37]],
  },
};

function slabTax(taxable, slabs) {
  let tax = 0;
  let lower = 0;
  const parts = [];
  for (const [upper, rate] of slabs) {
    const inSlab = Math.max(0, Math.min(taxable, upper) - lower);
    if (inSlab > 0) parts.push({ from: lower, to: upper, rate, tax: (inSlab * rate) / 100 });
    tax += (inSlab * rate) / 100;
    lower = upper;
    if (taxable <= upper) break;
  }
  return { tax, parts };
}

/**
 * Yearly income tax under one regime: standard deduction (salaried), other
 * deductions (old regime only), slab tax, the rebate that zeroes tax up to the
 * limit (with marginal relief just above it), surcharge and 4% cess.
 */
export function incomeTax({ income, regime = "new", deductions = 0, salaried = true }) {
  const rules = TAX_RULES[regime];
  const standard = salaried ? Math.min(rules.standardDeduction, income) : 0;
  const other = regime === "old" ? Math.max(0, deductions) : 0;
  const taxable = Math.max(0, income - standard - other);
  const { tax: base, parts } = slabTax(taxable, rules.slabs);
  let tax = base;
  let rebate = 0;
  if (taxable <= rules.rebateUpTo) {
    rebate = tax;
    tax = 0;
  } else if (regime === "new") {
    // Marginal relief: just above the limit, tax can't exceed the income above it.
    const excess = taxable - rules.rebateUpTo;
    if (tax > excess) {
      rebate = tax - excess;
      tax = excess;
    }
  }
  const surchargeRate = rules.surcharge.find(([upper]) => taxable <= upper)?.[1] ?? 0;
  const surcharge = (tax * surchargeRate) / 100;
  const cess = (tax + surcharge) * 0.04;
  const total = tax + surcharge + cess;
  return {
    regime,
    income,
    standard,
    other,
    taxable,
    slabTax: base,
    parts,
    rebate,
    surcharge,
    surchargeRate,
    cess,
    total,
    effectiveRate: income > 0 ? (total / income) * 100 : 0,
    takeHome: income - total,
  };
}

/** Both regimes side by side, and the deductions at which the old one wins. */
export function compareRegimes({ income, deductions = 0, salaried = true }) {
  const fresh = incomeTax({ income, regime: "new", salaried });
  const old = incomeTax({ income, regime: "old", deductions, salaried });
  // Smallest total deductions (to the nearest 1,000) that make the old regime cheaper.
  let breakEven = null;
  if (fresh.total > 0) {
    let lo = 0;
    let hi = income;
    if (incomeTax({ income, regime: "old", deductions: hi, salaried }).total < fresh.total) {
      while (hi - lo > 1000) {
        const mid = (lo + hi) / 2;
        if (incomeTax({ income, regime: "old", deductions: mid, salaried }).total < fresh.total) hi = mid;
        else lo = mid;
      }
      breakEven = Math.ceil(hi / 1000) * 1000;
    }
  }
  return { new: fresh, old, better: old.total < fresh.total ? "old" : "new", saving: Math.abs(old.total - fresh.total), breakEven };
}

/* ------------------------------------------------------------ deposits */

/** Fixed deposit: interest compounds quarterly, as at most Indian banks. */
export function fixedDeposit({ principal, rate, years, perYear = 4 }) {
  const r = lumpSum({ principal, rate, years, perYear });
  return { ...r, maturity: r.value, interest: r.gains };
}

/**
 * PPF: a yearly deposit made at the start of each year, interest compounded
 * yearly, 15-year lock-in (extendable in 5-year blocks). Limit ₹1.5 lakh a year.
 */
export function ppf({ yearly, rate = 7.1, years = 15 }) {
  const deposit = clamp(yearly, 0, 150000);
  let value = 0;
  let invested = 0;
  const series = [{ year: 0, invested: 0, value: 0 }];
  for (let y = 1; y <= Math.round(clamp(years, 1, 50)); y++) {
    value = (value + deposit) * (1 + rate / 100);
    invested += deposit;
    series.push({ year: y, invested, value });
  }
  return { value, invested, interest: value - invested, deposit, series };
}

/* ---------------------------------------------------------------- debt */

/**
 * Pay off several debts with one monthly budget. Every debt gets its minimum;
 * the rest goes to one target debt: the highest rate first (avalanche) or the
 * smallest balance first (snowball). Cleared minimums roll into the pool.
 */
export function debtPayoff({ debts, extra = 0, method = "avalanche", maxMonths = 600 }) {
  const list = debts.filter((d) => d.balance > 0).map((d, i) => ({ ...d, id: d.id ?? i, left: d.balance }));
  const budget = list.reduce((s, d) => s + d.min, 0) + extra;
  const order = [...list].sort((a, b) => (method === "avalanche" ? b.rate - a.rate || a.left - b.left : a.left - b.left || b.rate - a.rate));
  let month = 0;
  let totalInterest = 0;
  const cleared = [];
  const series = [{ month: 0, balance: list.reduce((s, d) => s + d.left, 0) }];
  while (list.some((d) => d.left > 0.5) && month < maxMonths) {
    month += 1;
    for (const d of list) {
      if (d.left <= 0) continue;
      const interest = (d.left * d.rate) / 100 / 12;
      d.left += interest;
      totalInterest += interest;
    }
    let pool = budget;
    for (const d of list) {
      if (d.left <= 0) continue;
      const pay = Math.min(d.left, d.min, pool);
      d.left -= pay;
      pool -= pay;
    }
    for (const t of order) {
      const d = list.find((x) => x.id === t.id);
      if (pool <= 0) break;
      if (d.left <= 0) continue;
      const pay = Math.min(d.left, pool);
      d.left -= pay;
      pool -= pay;
    }
    for (const d of list) {
      if (d.left <= 0.5 && !cleared.some((c) => c.id === d.id)) {
        d.left = 0;
        cleared.push({ id: d.id, name: d.name, month });
      }
    }
    series.push({ month, balance: list.reduce((s, d) => s + Math.max(0, d.left), 0) });
  }
  const finished = !list.some((d) => d.left > 0.5);
  return { months: finished ? month : null, totalInterest, budget, cleared, series, finished };
}
