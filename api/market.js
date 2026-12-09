// Server-side market data, from Alpha Vantage's free daily price history.
//
// GET /api/market?symbol=AAPL      (Indian listings: RELIANCE.BSE)
//
// Returns { symbol, series: [{ date, close }], error }. The key
// (ALPHAVANTAGE_API_KEY) stays on the server. Successful responses are cached
// by Vercel's CDN for hours, because the free plan allows only ~25 calls a day.
// (Company and fund fundamentals are a paid Alpha Vantage feature, so the app
// derives its figures from price history instead.)

const BASE = "https://www.alphavantage.co/query";
const SYMBOL_RE = /^[A-Z0-9.-]{1,24}$/;

const respond = (body, { status = 200, cache = false } = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": cache
        ? "public, max-age=900, s-maxage=21600, stale-while-revalidate=86400"
        : "no-store",
    },
  });

/** Alpha Vantage reports limits and errors inside a 200 response. */
function problem(json) {
  if (!json || typeof json !== "object") return "unavailable";
  if (json.Note || json.Information) return "limit";
  if (json["Error Message"]) return "not_found";
  return null;
}

export default {
  async fetch(request) {
    if (request.method !== "GET") return respond({ error: "method" }, { status: 405 });

    const url = new URL(request.url);
    const symbol = (url.searchParams.get("symbol") || "").toUpperCase();
    if (!SYMBOL_RE.test(symbol)) return respond({ error: "bad_symbol" }, { status: 400 });

    const key = process.env.ALPHAVANTAGE_API_KEY;
    if (!key) return respond({ symbol, series: [], error: "not_configured" });

    try {
      const query = new URLSearchParams({ function: "TIME_SERIES_DAILY", symbol, outputsize: "compact", apikey: key });
      const res = await fetch(`${BASE}?${query}`);
      if (!res.ok) return respond({ symbol, series: [], error: "unavailable" });
      const json = await res.json();

      const series = Object.entries(json?.["Time Series (Daily)"] ?? {})
        .map(([date, v]) => ({ date, close: parseFloat(v["4. close"]) }))
        .filter((p) => Number.isFinite(p.close))
        .sort((a, b) => (a.date < b.date ? -1 : 1));

      if (series.length === 0) return respond({ symbol, series, error: problem(json) || "no_data" });
      // Only complete answers are cached, so a rate-limited reply isn't stored for hours.
      return respond({ symbol, series, error: null }, { cache: true });
    } catch {
      return respond({ symbol, series: [], error: "unavailable" });
    }
  },
};
