// Browser-side client for /api/market (price history and fund/company facts).
// Results are kept for the session, because the data provider's free plan
// allows only a handful of calls a day.

const memory = new Map();
const TTL_MS = 6 * 60 * 60 * 1000;

function readCache(key) {
  if (memory.has(key)) return memory.get(key);
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const { at, data } = JSON.parse(raw);
    if (Date.now() - at > TTL_MS) return null;
    memory.set(key, data);
    return data;
  } catch {
    return null;
  }
}

function writeCache(key, data) {
  memory.set(key, data);
  try {
    sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), data }));
  } catch {
    // Storage full or blocked: the in-memory copy is enough.
  }
}

/**
 * @returns {Promise<{ symbol: string, series: {date: string, close: number}[], error: string|null }>}
 */
export async function getMarketData(dataSymbol) {
  const key = `market:${dataSymbol}`;
  const cached = readCache(key);
  if (cached) return cached;

  let data;
  try {
    const res = await fetch(`/api/market?${new URLSearchParams({ symbol: dataSymbol })}`);
    data = await res.json();
  } catch {
    data = { error: "unavailable" };
  }
  const result = { symbol: dataSymbol, series: [], error: null, ...data };
  if (!result.error) writeCache(key, result);
  return result;
}

/**
 * Figures derived from roughly 100 trading days of closing prices:
 * latest price, daily move, period return, range and annualised volatility.
 */
export function priceSummary(series) {
  if (!series?.length) return null;
  const last = series[series.length - 1];
  const prev = series[series.length - 2] ?? last;
  const first = series[0];
  const closes = series.map((p) => p.close);

  const returns = [];
  for (let i = 1; i < closes.length; i++) returns.push(closes[i] / closes[i - 1] - 1);
  const mean = returns.reduce((a, b) => a + b, 0) / (returns.length || 1);
  const variance = returns.reduce((a, r) => a + (r - mean) ** 2, 0) / Math.max(returns.length - 1, 1);
  const volatility = Math.sqrt(variance) * Math.sqrt(252) * 100;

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
  limit: "Live prices are paused: today's free data allowance is used up. They'll be back tomorrow.",
  not_configured: "Live prices aren't set up yet. Add an Alpha Vantage key to the server to show them.",
  not_found: "No price data is available for this ticker.",
  no_data: "No price data is available for this ticker.",
  unavailable: "Live prices couldn't be loaded. Try again in a minute.",
};
