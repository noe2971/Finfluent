// Browser-side client for /api/market: prices, company facts, news and search.
// Answers are kept for a while in memory and in sessionStorage, because the
// data providers' free plans allow only so many calls.

const memory = new Map();
const MINUTE = 60 * 1000;
const TTL = {
  history: 6 * 60 * MINUTE,
  quote: MINUTE,
  company: 6 * 60 * MINUTE,
  news: 30 * MINUTE,
  search: 24 * 60 * MINUTE,
};

function readCache(key, ttl) {
  const hit = memory.get(key);
  if (hit && Date.now() - hit.at <= ttl) return hit.data;
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const { at, data } = JSON.parse(raw);
    if (Date.now() - at > ttl) return null;
    memory.set(key, { at, data });
    return data;
  } catch {
    return null;
  }
}

function writeCache(key, data) {
  const entry = { at: Date.now(), data };
  memory.set(key, entry);
  try {
    sessionStorage.setItem(key, JSON.stringify(entry));
  } catch {
    // Storage full or blocked: the in-memory copy is enough.
  }
}

const inflight = new Map();

async function fetchMarket(params, ttl, { fresh = false } = {}) {
  const query = new URLSearchParams(params).toString();
  const key = `market:${query}`;
  if (!fresh) {
    const cached = readCache(key, ttl);
    if (cached) return cached;
  }
  if (inflight.has(key)) return inflight.get(key);
  const run = (async () => {
    let data;
    try {
      const res = await fetch(`/api/market?${query}`);
      data = await res.json();
    } catch {
      data = { error: "unavailable" };
    }
    const result = { error: null, ...data };
    if (!result.error) writeCache(key, result);
    return result;
  })();
  inflight.set(key, run);
  try {
    return await run;
  } finally {
    inflight.delete(key);
  }
}

/**
 * About 100 days of daily closing prices (the practice portfolio and charts).
 * @returns {Promise<{ symbol: string, series: {date: string, close: number}[], error: string|null }>}
 */
export async function getMarketData(dataSymbol) {
  const data = await fetchMarket({ symbol: dataSymbol }, TTL.history);
  return { symbol: dataSymbol, series: [], ...data };
}

/** Closing prices for 3m (daily), 1y or 5y (weekly). */
export async function getHistory(dataSymbol, range = "3m") {
  const data = await fetchMarket(range === "3m" ? { symbol: dataSymbol } : { type: "history", symbol: dataSymbol, range }, TTL.history);
  return { symbol: dataSymbol, series: [], ...data };
}

/** The latest price: live for US listings when Finnhub is set up. */
export const getQuote = (dataSymbol, options) => fetchMarket({ type: "quote", symbol: dataSymbol }, TTL.quote, options);

/** Profile, ratios, analyst views, earnings and peers. */
export const getCompany = (dataSymbol) => fetchMarket({ type: "company", symbol: dataSymbol }, TTL.company);

/** Recent headlines about a company. */
export const getNews = (dataSymbol) => fetchMarket({ type: "news", symbol: dataSymbol }, TTL.news);

/** Any listed stock or fund by name or ticker. */
export const searchSymbols = (q) => fetchMarket({ type: "search", q: q.trim() }, TTL.search);

/**
 * Figures derived from closing prices: latest price, last move, period
 * return, range and annualised volatility. `interval` is "day" or "week".
 */
export function priceSummary(series, interval = "day") {
  if (!series?.length) return null;
  const last = series[series.length - 1];
  const prev = series[series.length - 2] ?? last;
  const first = series[0];
  const closes = series.map((p) => p.close);

  const returns = [];
  for (let i = 1; i < closes.length; i++) returns.push(closes[i] / closes[i - 1] - 1);
  const mean = returns.reduce((a, b) => a + b, 0) / (returns.length || 1);
  const variance = returns.reduce((a, r) => a + (r - mean) ** 2, 0) / Math.max(returns.length - 1, 1);
  const volatility = Math.sqrt(variance) * Math.sqrt(interval === "week" ? 52 : 252) * 100;

  let biggest = { pct: 0, date: null };
  for (let i = 1; i < series.length; i++) {
    const pct = (closes[i] / closes[i - 1] - 1) * 100;
    if (Math.abs(pct) > Math.abs(biggest.pct)) biggest = { pct, date: series[i].date };
  }

  const high = Math.max(...closes);
  const low = Math.min(...closes);
  return {
    price: last.close,
    date: last.date,
    dayChange: last.close - prev.close,
    dayChangePct: prev.close ? ((last.close - prev.close) / prev.close) * 100 : 0,
    periodChangePct: first.close ? ((last.close - first.close) / first.close) * 100 : 0,
    periodStart: first.date,
    high,
    low,
    // Where today's price sits in the period's range, 0 (low) to 1 (high).
    rangePosition: high > low ? (last.close - low) / (high - low) : 0.5,
    volatility,
    biggestMove: biggest,
    tradingDays: series.length,
  };
}

export const MARKET_ERRORS = {
  limit: "Live data is paused: the free data allowance is used up for now. Try again later.",
  not_configured: "Live data isn't set up yet. Add a Finnhub or Alpha Vantage key to the server to show it.",
  premium: "This needs a paid data plan, so it isn't shown.",
  needs_finnhub: "Company figures, analyst views and news aren't switched on yet. Prices still work.",
  not_allowed: "The free data plan doesn't cover this listing.",
  no_fundamentals: "Company financials aren't available for this listing on the free data plan.",
  not_found: "No price data is available for this ticker.",
  no_data: "No price data is available for this ticker.",
  unavailable: "Live prices couldn't be loaded. Try again in a minute.",
};
