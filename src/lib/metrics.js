// The numbers on a company's research page, grouped the way an analyst reads
// them, each with a plain-English sentence built from the company's own
// figure. Neutral on purpose: they explain, they don't judge or recommend.

import { formatMoney } from "./format";

const fixed = (v, d = 1) => (Math.abs(v) >= 100 ? Math.round(v).toLocaleString() : v.toFixed(d).replace(/\.0$/, ""));
const per100 = (v) => fixed(v, 0);

export const FORMATS = {
  x: (v) => `${fixed(v)}×`,
  pct: (v) => `${fixed(v)}%`,
  spct: (v) => `${v >= 0 ? "+" : "−"}${fixed(Math.abs(v))}%`,
  num: (v) => fixed(v, 2),
};

export function formatMetric(metric, value, currency = "USD") {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  if (metric.fmt === "money") return formatMoney(value, currency, { decimals: 2 });
  return FORMATS[metric.fmt](value);
}

const grew = (v) => (v >= 0 ? "grew" : "shrank");

export const METRIC_GROUPS = [
  {
    id: "valuation",
    title: "Valuation",
    question: "How much are investors paying for this business?",
    metrics: [
      {
        key: "pe",
        label: "P/E ratio",
        term: "P/E ratio",
        fmt: "x",
        explain: (v, c) =>
          v > 0
            ? `Investors pay about ${formatMoney(v, c, { decimals: v < 10 ? 1 : 0 })} for every ${formatMoney(1, c)} of profit the company made over the past year.`
            : "Not meaningful: the company made a loss over the past year.",
        context: "Large US companies have often traded at 15 to 25 times earnings. A higher number usually means investors expect fast growth.",
      },
      { key: "forwardPe", label: "Forward P/E", term: "Forward P/E", fmt: "x", explain: () => "The same idea, using the profit analysts expect over the next year." },
      {
        key: "peg",
        label: "PEG ratio",
        term: "PEG ratio",
        fmt: "num",
        explain: () => "The P/E divided by expected yearly profit growth. Around 1 is often read as a price in step with growth.",
      },
      { key: "pb", label: "Price to book", term: "P/B ratio", fmt: "x", explain: (v) => `The share price is ${fixed(v)} times the company's net assets per share.`, context: "Most useful for banks and other asset-heavy businesses." },
      { key: "ps", label: "Price to sales", term: "P/S ratio", fmt: "x", explain: (v) => `The company is valued at ${fixed(v)} times one year of sales.` },
      { key: "evEbitda", label: "EV / EBITDA", term: "EV/EBITDA", fmt: "x", explain: (v) => `Its value including debt is ${fixed(v)} times a year of operating profit before depreciation.` },
      { key: "pfcf", label: "Price to free cash flow", term: "Free cash flow", fmt: "x", explain: (v) => `The share price is ${fixed(v)} times the spare cash the business produced per share last year.` },
    ],
  },
  {
    id: "profitability",
    title: "Profitability",
    question: "How much of each sale does it keep?",
    metrics: [
      {
        key: "grossMargin",
        label: "Gross margin",
        term: "Gross margin",
        fmt: "pct",
        explain: (v) => `Of every 100 in sales, about ${per100(v)} is left after the direct cost of what it sells.`,
        context: "Software companies often keep 70 or more; supermarkets 20 to 30.",
      },
      { key: "operatingMargin", label: "Operating margin", term: "Operating margin", fmt: "pct", explain: (v) => `About ${per100(v)} of every 100 in sales is left after the costs of running the business as well.` },
      { key: "netMargin", label: "Net margin", term: "Net margin", fmt: "pct", explain: (v) => (v >= 0 ? `About ${per100(v)} of every 100 in sales ends up as profit after every cost and tax.` : `It lost about ${per100(-v)} for every 100 of sales.`) },
      { key: "roe", label: "Return on equity", term: "ROE", fmt: "pct", explain: (v) => `For every 100 of shareholders' money in the business, it made about ${per100(v)} of profit last year.` },
      { key: "roa", label: "Return on assets", term: "ROA", fmt: "pct", explain: (v) => `Profit was about ${fixed(v)}% of everything the company owns.` },
    ],
  },
  {
    id: "growth",
    title: "Growth",
    question: "Is the business getting bigger?",
    metrics: [
      { key: "revenueGrowth", label: "Sales growth, past year", term: "Revenue", fmt: "spct", explain: (v) => `Sales ${grew(v)} ${fixed(Math.abs(v))}% compared with a year earlier.` },
      { key: "revenueGrowth5y", label: "Sales growth, 5 years", term: "CAGR", fmt: "spct", explain: (v) => `Sales ${grew(v)} about ${fixed(Math.abs(v))}% a year on average over five years.` },
      { key: "epsGrowth", label: "Profit per share growth, past year", term: "EPS", fmt: "spct", explain: (v) => `Profit per share ${grew(v)} ${fixed(Math.abs(v))}% compared with a year earlier.` },
      { key: "epsGrowth5y", label: "Profit per share growth, 5 years", term: "EPS", fmt: "spct", explain: (v) => `Profit per share ${grew(v)} about ${fixed(Math.abs(v))}% a year on average over five years.` },
      { key: "eps", label: "Earnings per share, past year", term: "EPS", fmt: "money", explain: () => "The company's profit over the last 12 months divided by its number of shares." },
    ],
  },
  {
    id: "health",
    title: "Financial health",
    question: "Could it handle a bad year?",
    metrics: [
      { key: "currentRatio", label: "Current ratio", term: "Current ratio", fmt: "x", explain: (v) => `Assets it can turn into cash within a year cover the bills due in that time ${fixed(v)} times.`, context: "Below 1 can mean cash is tight over the next year." },
      { key: "debtToEquity", label: "Debt to equity", term: "Debt-to-equity", fmt: "x", explain: (v) => `It has ${fixed(v, 2)} of debt for every 1 of shareholders' equity.`, context: "Banks, utilities and property companies usually borrow far more than software firms." },
      { key: "interestCoverage", label: "Interest cover", term: "Debt-to-equity", fmt: "x", explain: (v) => `Operating profit covers its interest bill ${fixed(v)} times.`, context: "Below about 2, debt can become a strain in a bad year." },
    ],
  },
  {
    id: "dividends",
    title: "Dividends",
    question: "Does it share profit in cash?",
    metrics: [
      { key: "dividendYield", label: "Dividend yield", term: "Dividend yield", fmt: "pct", explain: (v) => (v > 0 ? `Paid about ${fixed(v, 2)}% of the share price in dividends over the past year.` : "It doesn't pay a regular dividend.") },
      { key: "dividendPerShare", label: "Dividend per share", term: "Dividend", fmt: "money", explain: () => "Cash paid for each share over the past year." },
      { key: "payoutRatio", label: "Payout ratio", term: "Payout ratio", fmt: "pct", explain: (v) => `It paid out about ${per100(v)}% of its profit as dividends.`, context: "Above 100% means it paid more than it earned, which can't last forever." },
      { key: "dividendGrowth5y", label: "Dividend growth, 5 years", term: "Dividend", fmt: "spct", explain: (v) => `The dividend per share ${grew(v)} about ${fixed(Math.abs(v))}% a year over five years.` },
    ],
  },
  {
    id: "risk",
    title: "Risk and recent moves",
    question: "How bumpy has the ride been?",
    metrics: [
      { key: "beta", label: "Beta", term: "Beta", fmt: "num", explain: (v) => `It has tended to move about ${fixed(v, 1)} times as much as the overall market.`, context: "1 moves with the market; above 1 swings more; below 1 swings less." },
      { key: "return13w", label: "Price change, 3 months", fmt: "spct", explain: () => "How the share price moved over the last 13 weeks, not counting dividends." },
      { key: "returnYtd", label: "Price change, this year", fmt: "spct", explain: () => "How the share price has moved since the first trading day of January." },
      { key: "return52w", label: "Price change, 12 months", fmt: "spct", explain: () => "How the share price moved over the last 52 weeks, not counting dividends." },
      { key: "vsSp500", label: "Versus the S&P 500, 12 months", term: "S&P 500", fmt: "spct", explain: (v) => `It did ${fixed(Math.abs(v))} percentage points ${v >= 0 ? "better" : "worse"} than the S&P 500 over the past year.` },
    ],
  },
];

export const METRICS = Object.fromEntries(METRIC_GROUPS.flatMap((g) => g.metrics.map((m) => [m.key, m])));

/** Size band by market value, as US investors usually group companies. */
export function sizeBand(marketCap, currency = "USD") {
  if (!marketCap || currency !== "USD") return null;
  if (marketCap >= 200e9) return "Mega-cap";
  if (marketCap >= 10e9) return "Large-cap";
  if (marketCap >= 2e9) return "Mid-cap";
  if (marketCap >= 300e6) return "Small-cap";
  return "Micro-cap";
}

/** Analyst ratings as shares of the total, for one month. */
export function analystMix(r) {
  if (!r) return null;
  const total = r.strongBuy + r.buy + r.hold + r.sell + r.strongSell;
  if (!total) return null;
  return {
    total,
    buyPct: ((r.strongBuy + r.buy) / total) * 100,
    holdPct: (r.hold / total) * 100,
    sellPct: ((r.sell + r.strongSell) / total) * 100,
  };
}

/** A few lines of real figures for the AI brief, so it explains the numbers. */
export function factsForAI(company, quote, currency) {
  if (!company?.metrics) return "";
  const m = company.metrics;
  const p = company.profile || {};
  const parts = [];
  if (p.industry) parts.push(`industry: ${p.industry}`);
  if (p.marketCap) parts.push(`market value: ${formatMoney(p.marketCap, currency, { compact: true })}`);
  if (quote?.price) parts.push(`share price: ${formatMoney(quote.price, currency, { decimals: 2 })}`);
  for (const key of ["pe", "ps", "revenueGrowth", "netMargin", "grossMargin", "roe", "debtToEquity", "dividendYield", "beta", "return52w"]) {
    if (m[key] !== null && m[key] !== undefined) parts.push(`${METRICS[key].label.toLowerCase()}: ${formatMetric(METRICS[key], m[key], currency)}`);
  }
  return parts.join("; ");
}
