// Names for tickers people add themselves, remembered in this browser so the
// watchlist can say "Netflix" rather than just "NFLX".

import { assetFor } from "../../lib/assets";

const KEY = "finfluent.tickerNames";

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}") || {};
  } catch {
    return {};
  }
}

export function rememberName(symbol, name) {
  if (!symbol || !name) return;
  const names = read();
  if (names[symbol] === name) return;
  names[symbol] = String(name).slice(0, 80);
  try {
    localStorage.setItem(KEY, JSON.stringify(names));
  } catch {
    // Storage full or blocked: the ticker is shown instead.
  }
}

/** A friendly name for a ticker: the featured list, then a remembered one, then the ticker. */
export function displayName(symbol) {
  const known = assetFor(symbol);
  if (!known.custom) return known.name;
  const stored = read()[symbol];
  return stored ? stored.replace(/\b(INC|CORP|LTD|PLC|CO)\.?$/i, "").trim().replace(/\s+/g, " ").toLowerCase().replace(/\b([a-z])/g, (c) => c.toUpperCase()) : known.name;
}

/** "NETFLIX INC" → "Netflix Inc". */
export const titleCase = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/\b([a-z])/g, (c) => c.toUpperCase())
    .replace(/\b(Inc|Corp|Ltd|Plc|Etf|Co)\b/g, (w) => (w === "Etf" ? "ETF" : w))
    .replace(/\b(Us|Usa|Ai)\b/g, (w) => w.toUpperCase());
