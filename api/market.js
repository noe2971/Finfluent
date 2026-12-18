// Server-side market data. Keys stay on the server; the browser only sees
// cleaned-up JSON.
//
//   GET /api/market?symbol=AAPL                      daily closes, ~100 days (default)
//   GET /api/market?type=history&symbol=AAPL&range=1y   range: 3m | 1y | 5y
//   GET /api/market?type=quote&symbol=AAPL           live price (US listings, needs Finnhub)
//   GET /api/market?type=company&symbol=AAPL         profile, ratios, analysts, earnings, peers
//   GET /api/market?type=news&symbol=AAPL            recent headlines
//   GET /api/market?type=search&q=netflix            find any listed stock or fund
//
// Providers:
//   Finnhub (FINNHUB_API_KEY): real-time US quotes, company profile, ~100
//     financial ratios, analyst recommendations, earnings surprises, peers,
//     news and symbol search. Free plan: 60 calls a minute, US listings.
//   Alpha Vantage (ALPHAVANTAGE_API_KEY): daily and weekly price history for
//     US and Indian listings, and symbol search when there is no Finnhub key.
//     Free plan: about 25 calls a day, so answers are cached by Vercel's CDN.
//
// Indian listings use the .BSE suffix (RELIANCE.BSE), as Alpha Vantage does.

const AV = "https://www.alphavantage.co/query";
const FH = "https://finnhub.io/api/v1";
const SYMBOL_RE = /^[A-Z0-9.^=-]{1,24}$/;
const TYPES = new Set(["history", "quote", "company", "news", "search"]);

// How long Vercel's CDN may serve a stored answer, in seconds.
const CACHE = {
  quote: "public, max-age=15, s-maxage=30, stale-while-revalidate=60",
  quoteSlow: "public, max-age=120, s-maxage=600, stale-while-revalidate=1800",
  company: "public, max-age=1800, s-maxage=21600, stale-while-revalidate=86400",
  news: "public, max-age=600, s-maxage=1800, stale-while-revalidate=3600",
  search: "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
  history: "public, max-age=900, s-maxage=21600, stale-while-revalidate=86400",
};

const respond = (body, { status = 200, cache } = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": cache || "no-store" },
  });

const isIndian = (symbol) => /\.(BSE|NSE|BO|NS)$/.test(symbol);
const num = (v) => {
  const n = typeof v === "string" ? parseFloat(v) : v;
  return Number.isFinite(n) ? n : null;
};
/** The first usable number among several possible field names. */
const pick = (obj, keys) => {
  for (const k of keys) {
    const n = num(obj?.[k]);
    if (n !== null) return n;
  }
  return null;
};
const isoDay = (d) => d.toISOString().slice(0, 10);

// ---------------------------------------------------------------- providers

class Problem extends Error {}

async function finnhub(path, params) {
  const key = process.env.FINNHUB_API_KEY;
  const res = await fetch(`${FH}${path}?${new URLSearchParams({ ...params, token: key })}`);
  if (res.status === 429) throw new Problem("limit");
  if (res.status === 401 || res.status === 403) throw new Problem("not_allowed");
  if (!res.ok) throw new Problem("unavailable");
  const json = await res.json();
  if (json && typeof json === "object" && !Array.isArray(json) && json.error) throw new Problem("not_allowed");
  return json;
}

async function alpha(params) {
  const key = process.env.ALPHAVANTAGE_API_KEY;
  if (!key) throw new Problem("not_configured");
  const res = await fetch(`${AV}?${new URLSearchParams({ ...params, apikey: key })}`);
  if (!res.ok) throw new Problem("unavailable");
  const json = await res.json();
  // Alpha Vantage reports limits and errors inside a 200 response.
  if (json?.Note || json?.Information) throw new Problem(/premium/i.test(json.Information || "") ? "premium" : "limit");
  if (json?.["Error Message"]) throw new Problem("not_found");
  return json;
}

const hasFinnhub = () => !!process.env.FINNHUB_API_KEY;
const viaFinnhub = (symbol) => hasFinnhub() && !isIndian(symbol);

// ---------------------------------------------------------------- history

async function history(symbol, range) {
  const weekly = range === "1y" || range === "5y";
  const json = await alpha(
    weekly ? { function: "TIME_SERIES_WEEKLY", symbol } : { function: "TIME_SERIES_DAILY", symbol, outputsize: "compact" }
  );
  const raw = json?.[weekly ? "Weekly Time Series" : "Time Series (Daily)"] ?? {};
  const cutoff = new Date();
  if (range === "1y") cutoff.setFullYear(cutoff.getFullYear() - 1);
  if (range === "5y") cutoff.setFullYear(cutoff.getFullYear() - 5);
  const from = weekly ? isoDay(cutoff) : "";
  const series = Object.entries(raw)
    .map(([date, v]) => ({ date, close: num(v["4. close"]) }))
    .filter((p) => p.close !== null && p.date >= from)
    .sort((a, b) => (a.date < b.date ? -1 : 1));
  if (!series.length) throw new Problem("no_data");
  return { symbol, range: weekly ? range : "3m", interval: weekly ? "week" : "day", series };
}

// ---------------------------------------------------------------- quote

async function quote(symbol) {
  // Without Finnhub (or for Indian listings) the latest price is the last
  // close in the price history, which the app already loads; asking Alpha
  // Vantage again would only spend the small daily allowance.
  if (!viaFinnhub(symbol)) throw new Problem("delayed_only");
  const q = await finnhub("/quote", { symbol });
  if (!num(q?.c) && !num(q?.pc)) throw new Problem("not_found");
  return {
    symbol,
    provider: "finnhub",
    live: true,
    price: num(q.c),
    change: num(q.d),
    changePct: num(q.dp),
    open: num(q.o),
    high: num(q.h),
    low: num(q.l),
    prevClose: num(q.pc),
    time: q.t ? q.t * 1000 : Date.now(),
  };
}

// ---------------------------------------------------------------- company

const ANNUAL = {
  eps: "eps",
  netMargin: "netMargin",
  grossMargin: "grossMargin",
  operatingMargin: "operatingMargin",
  roe: "roe",
  salesPerShare: "salesPerShare",
  pe: "pe",
  debtToEquity: "totalDebtToEquity",
};

function annualSeries(series) {
  const out = {};
  for (const [name, key] of Object.entries(ANNUAL)) {
    const rows = Array.isArray(series?.[key]) ? series[key] : [];
    const clean = rows
      .map((r) => ({ period: String(r.period || "").slice(0, 4), v: num(r.v) }))
      .filter((r) => r.period && r.v !== null)
      .sort((a, b) => (a.period < b.period ? -1 : 1));
    // Keep one value per year, newest eight years.
    const byYear = new Map(clean.map((r) => [r.period, r.v]));
    out[name] = [...byYear].map(([period, v]) => ({ period, v })).slice(-8);
  }
  // Finnhub sends ratios like net margin as fractions in the annual series.
  for (const name of ["netMargin", "grossMargin", "operatingMargin", "roe"]) {
    out[name] = out[name].map((r) => ({ ...r, v: Math.abs(r.v) <= 5 ? r.v * 100 : r.v }));
  }
  return out;
}

async function companyFinnhub(symbol) {
  const settle = (p) => p.then((v) => v, () => null);
  const [profile, metric, recs, earnings, peers] = await Promise.all([
    finnhub("/stock/profile2", { symbol }),
    settle(finnhub("/stock/metric", { symbol, metric: "all" })),
    settle(finnhub("/stock/recommendation", { symbol })),
    settle(finnhub("/stock/earnings", { symbol })),
    settle(finnhub("/stock/peers", { symbol })),
  ]);
  const m = metric?.metric || {};
  const hasProfile = profile && Object.keys(profile).length > 0;
  if (!hasProfile && !Object.keys(m).length) throw new Problem("not_found");

  return {
    symbol,
    provider: "finnhub",
    profile: hasProfile
      ? {
          name: profile.name || symbol,
          exchange: profile.exchange || "",
          country: profile.country || "",
          currency: profile.currency || "USD",
          industry: profile.finnhubIndustry || "",
          ipo: profile.ipo || null,
          logo: profile.logo || null,
          website: profile.weburl || null,
          marketCap: num(profile.marketCapitalization) !== null ? profile.marketCapitalization * 1e6 : null,
          shares: num(profile.shareOutstanding) !== null ? profile.shareOutstanding * 1e6 : null,
        }
      : null,
    metrics: {
      pe: pick(m, ["peTTM", "peExclExtraTTM", "peBasicExclExtraTTM", "peNormalizedAnnual"]),
      pb: pick(m, ["pbQuarterly", "pb", "pbAnnual"]),
      ps: pick(m, ["psTTM", "psAnnual"]),
      pfcf: pick(m, ["pfcfShareTTM", "pfcfShareAnnual"]),
      evEbitda: pick(m, ["evEbitdaTTM", "currentEv/ebitdaTTM"]),
      eps: pick(m, ["epsTTM", "epsBasicExclExtraItemsTTM", "epsExclExtraItemsTTM"]),
      epsGrowth: pick(m, ["epsGrowthTTMYoy", "epsGrowthQuarterlyYoy"]),
      epsGrowth5y: pick(m, ["epsGrowth5Y"]),
      revenueGrowth: pick(m, ["revenueGrowthTTMYoy", "revenueGrowthQuarterlyYoy"]),
      revenueGrowth5y: pick(m, ["revenueGrowth5Y"]),
      grossMargin: pick(m, ["grossMarginTTM", "grossMarginAnnual"]),
      operatingMargin: pick(m, ["operatingMarginTTM", "operatingMarginAnnual"]),
      netMargin: pick(m, ["netProfitMarginTTM", "netProfitMarginAnnual"]),
      roe: pick(m, ["roeTTM", "roeRfy"]),
      roa: pick(m, ["roaTTM", "roaRfy"]),
      currentRatio: pick(m, ["currentRatioQuarterly", "currentRatioAnnual"]),
      debtToEquity: pick(m, ["totalDebt/totalEquityQuarterly", "totalDebt/totalEquityAnnual", "longTermDebt/equityQuarterly"]),
      interestCoverage: pick(m, ["netInterestCoverageTTM", "netInterestCoverageAnnual"]),
      dividendYield: pick(m, ["currentDividendYieldTTM", "dividendYieldIndicatedAnnual"]),
      dividendPerShare: pick(m, ["dividendPerShareTTM", "dividendPerShareAnnual"]),
      payoutRatio: pick(m, ["payoutRatioTTM", "payoutRatioAnnual"]),
      dividendGrowth5y: pick(m, ["dividendGrowthRate5Y"]),
      beta: pick(m, ["beta"]),
      high52: pick(m, ["52WeekHigh"]),
      low52: pick(m, ["52WeekLow"]),
      high52Date: m["52WeekHighDate"] || null,
      low52Date: m["52WeekLowDate"] || null,
      return52w: pick(m, ["52WeekPriceReturnDaily"]),
      return13w: pick(m, ["13WeekPriceReturnDaily"]),
      returnYtd: pick(m, ["yearToDatePriceReturnDaily"]),
      vsSp500: pick(m, ["priceRelativeToS&P50052Week"]),
      avgVolume: pick(m, ["10DayAverageTradingVolume", "3MonthAverageTradingVolume"]),
      bookPerShare: pick(m, ["bookValuePerShareQuarterly", "bookValuePerShareAnnual"]),
      revenuePerShare: pick(m, ["revenuePerShareTTM", "revenuePerShareAnnual"]),
    },
    annual: annualSeries(metric?.series?.annual),
    analysts: Array.isArray(recs)
      ? recs.slice(0, 4).map((r) => ({
          period: r.period,
          strongBuy: num(r.strongBuy) ?? 0,
          buy: num(r.buy) ?? 0,
          hold: num(r.hold) ?? 0,
          sell: num(r.sell) ?? 0,
          strongSell: num(r.strongSell) ?? 0,
        }))
      : [],
    earnings: Array.isArray(earnings)
      ? earnings.slice(0, 4).map((e) => ({
          period: e.period,
          label: e.quarter && e.year ? `Q${e.quarter} ${e.year}` : e.period,
          actual: num(e.actual),
          estimate: num(e.estimate),
          surprisePct: num(e.surprisePercent),
        }))
      : [],
    peers: Array.isArray(peers) ? peers.filter((p) => typeof p === "string" && p !== symbol && !p.includes(".")).slice(0, 8) : [],
  };
}

// Alpha Vantage's company overview and news are paid features now, so
// without Finnhub these say so instead of spending the daily allowance.
function company(symbol) {
  if (isIndian(symbol)) throw new Problem("no_fundamentals");
  if (!hasFinnhub()) throw new Problem("needs_finnhub");
  return companyFinnhub(symbol);
}

// ---------------------------------------------------------------- news

async function news(symbol) {
  if (isIndian(symbol)) return { symbol, provider: "none", items: [] };
  if (!hasFinnhub()) throw new Problem("needs_finnhub");
  const to = new Date();
  const from = new Date(to.getTime() - 21 * 86400000);
  const rows = await finnhub("/company-news", { symbol, from: isoDay(from), to: isoDay(to) });
  const seen = new Set();
  const items = (Array.isArray(rows) ? rows : [])
    .filter((n) => n?.headline && n?.url && !seen.has(n.headline) && seen.add(n.headline))
    .sort((a, b) => b.datetime - a.datetime)
    .slice(0, 10)
    .map((n) => ({
      title: n.headline,
      url: n.url,
      source: n.source || "",
      summary: String(n.summary || "").slice(0, 280),
      time: n.datetime ? n.datetime * 1000 : null,
      image: n.image || null,
    }));
  return { symbol, provider: "finnhub", items };
}

// ---------------------------------------------------------------- search

/** Finnhub writes Indian listings as RELIANCE.NS / RELIANCE.BO; the app uses .BSE. */
function normaliseSymbol(symbol) {
  const m = symbol.match(/^([A-Z0-9&-]+)\.(NS|BO)$/);
  return m ? `${m[1]}.BSE` : symbol;
}

async function search(q) {
  if (hasFinnhub()) {
    const json = await finnhub("/search", { q });
    const seen = new Set();
    const results = (json?.result || [])
      .filter((r) => r?.symbol && /^(Common Stock|ETP|ADR|REIT|Closed-End Fund)$/i.test(r.type || ""))
      .map((r) => ({ symbol: normaliseSymbol(r.symbol.toUpperCase()), name: r.description || r.symbol, type: /ETP|Fund/i.test(r.type) ? "etf" : "stock" }))
      // US listings have no suffix; Indian ones end in .BSE. Others aren't supported by the free data.
      .filter((r) => (!r.symbol.includes(".") || r.symbol.endsWith(".BSE")) && SYMBOL_RE.test(r.symbol) && !seen.has(r.symbol) && seen.add(r.symbol))
      .slice(0, 12);
    return { q, provider: "finnhub", results };
  }
  const json = await alpha({ function: "SYMBOL_SEARCH", keywords: q });
  const results = (json?.bestMatches || [])
    .map((r) => ({
      symbol: String(r["1. symbol"] || "").toUpperCase(),
      name: r["2. name"] || r["1. symbol"],
      type: /ETF|Fund/i.test(r["3. type"] || "") ? "etf" : "stock",
      region: r["4. region"] || "",
    }))
    .filter((r) => r.symbol && (r.region === "United States" || r.symbol.endsWith(".BSE")) && SYMBOL_RE.test(r.symbol))
    .slice(0, 12);
  return { q, provider: "alphavantage", results };
}

// ---------------------------------------------------------------- handler

export default {
  async fetch(request) {
    if (request.method !== "GET") return respond({ error: "method" }, { status: 405 });

    const url = new URL(request.url);
    const type = url.searchParams.get("type") || "history";
    if (!TYPES.has(type)) return respond({ error: "bad_type" }, { status: 400 });

    if (type === "search") {
      const q = (url.searchParams.get("q") || "").replace(/[^\p{L}\p{N} .&'-]/gu, "").trim().slice(0, 40);
      if (q.length < 1) return respond({ error: "bad_query" }, { status: 400 });
      if (!hasFinnhub() && !process.env.ALPHAVANTAGE_API_KEY) return respond({ q, results: [], error: "not_configured" });
      try {
        return respond({ ...(await search(q)), error: null }, { cache: CACHE.search });
      } catch (err) {
        return respond({ q, results: [], error: err instanceof Problem ? err.message : "unavailable" });
      }
    }

    const symbol = (url.searchParams.get("symbol") || "").toUpperCase();
    if (!SYMBOL_RE.test(symbol)) return respond({ error: "bad_symbol" }, { status: 400 });
    if (!hasFinnhub() && !process.env.ALPHAVANTAGE_API_KEY) return respond({ symbol, series: [], error: "not_configured" });

    try {
      if (type === "history") {
        const range = ["3m", "1y", "5y"].includes(url.searchParams.get("range")) ? url.searchParams.get("range") : "3m";
        return respond({ ...(await history(symbol, range)), error: null }, { cache: CACHE.history });
      }
      if (type === "quote") {
        const data = await quote(symbol);
        return respond({ ...data, error: null }, { cache: data.live ? CACHE.quote : CACHE.quoteSlow });
      }
      if (type === "company") return respond({ ...(await company(symbol)), error: null }, { cache: CACHE.company });
      if (type === "news") return respond({ ...(await news(symbol)), error: null }, { cache: CACHE.news });
    } catch (err) {
      // Only complete answers are cached, so a rate-limited reply isn't stored.
      const error = err instanceof Problem ? err.message : "unavailable";
      return respond({ symbol, series: [], error });
    }
    return respond({ error: "bad_type" }, { status: 400 });
  },
};
