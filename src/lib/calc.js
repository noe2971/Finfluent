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
