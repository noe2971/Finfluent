// Number, money and date formatting shared across the app.

export const CURRENCIES = [
  { code: "USD", label: "US dollar ($)" },
  { code: "INR", label: "Indian rupee (₹)" },
  { code: "EUR", label: "Euro (€)" },
  { code: "GBP", label: "British pound (£)" },
  { code: "AED", label: "UAE dirham (AED)" },
  { code: "SGD", label: "Singapore dollar (S$)" },
  { code: "CAD", label: "Canadian dollar (CA$)" },
  { code: "AUD", label: "Australian dollar (A$)" },
  { code: "JPY", label: "Japanese yen (¥)" },
];

/** Coerce a stored value ("1,200", 1200, "", undefined) into a finite number. */
export function toNumber(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  if (typeof value !== "string") return 0;
  const n = parseFloat(value.replace(/[^0-9.-]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

/** True when a stored value holds a real number (including 0). */
export function hasNumber(value) {
  if (typeof value === "number") return Number.isFinite(value);
  return typeof value === "string" && value.trim() !== "" && Number.isFinite(parseFloat(value));
}

const moneyFormatters = new Map();

/** Format an amount in the user's currency, e.g. ₹1,20,000 or $1,200. */
export function formatMoney(value, currency = "USD", { compact = false, decimals } = {}) {
  const amount = toNumber(value);
  const maxDigits = decimals ?? (compact ? 1 : Math.abs(amount) < 100 && amount % 1 !== 0 ? 2 : 0);
  const key = `${currency}|${compact}|${maxDigits}|${decimals ?? ""}`;
  if (!moneyFormatters.has(key)) {
    const locale = currency === "INR" ? "en-IN" : undefined;
    moneyFormatters.set(
      key,
      new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        notation: compact ? "compact" : "standard",
        maximumFractionDigits: maxDigits,
        // Prices asked for with fixed decimals show them all (₹1,336.50, not ₹1,336.5).
        minimumFractionDigits: decimals ?? 0,
      })
    );
  }
  return moneyFormatters.get(key).format(amount);
}

export function formatNumber(value, { compact = false, decimals = 0 } = {}) {
  return new Intl.NumberFormat(undefined, {
    notation: compact ? "compact" : "standard",
    maximumFractionDigits: decimals,
  }).format(toNumber(value));
}

export function formatPercent(value, decimals = 0) {
  return `${toNumber(value).toFixed(decimals)}%`;
}

/** Today's date as YYYY-MM-DD in local time (what new expenses store). */
export function todayISO() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/**
 * Parse an expense date. New entries are YYYY-MM-DD; older ones were saved
 * with toLocaleDateString(), usually DD/MM/YYYY or MM/DD/YYYY.
 */
export function parseDate(value) {
  if (!value) return null;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  if (typeof value?.toDate === "function") return value.toDate(); // Firestore Timestamp
  const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (iso) return new Date(+iso[1], +iso[2] - 1, +iso[3]);
  const parts = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(String(value).trim());
  if (parts) {
    let [a, b] = [+parts[1], +parts[2]];
    // Prefer day-first (most users), unless that is impossible.
    let day = a;
    let month = b;
    if (b > 12 && a <= 12) {
      day = b;
      month = a;
    }
    const d = new Date(+parts[3], month - 1, day);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function formatDate(value, options = { day: "numeric", month: "short", year: "numeric" }) {
  const d = parseDate(value);
  return d ? d.toLocaleDateString(undefined, options) : String(value ?? "");
}

export function greeting(date = new Date()) {
  const h = date.getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export function firstName(name) {
  return typeof name === "string" && name.trim() ? name.trim().split(/\s+/)[0] : "";
}

/**
 * Short money for headlines: ₹1.15 crore, ₹9.4 lakh, $1.2M.
 * `style: "note"` uses the abbreviations printed on the banknote (Cr, L).
 */
export function formatMoneyShort(value, currency = "USD", { style = "words" } = {}) {
  const n = toNumber(value);
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  if (currency === "INR") {
    const trim = (x, d) => x.toFixed(d).replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1");
    if (abs >= 1e7) return `${sign}₹${trim(abs / 1e7, abs >= 1e9 ? 0 : abs >= 1e8 ? 1 : 2)}${style === "note" ? " Cr" : " crore"}`;
    if (abs >= 1e5) return `${sign}₹${trim(abs / 1e5, abs >= 1e6 ? 1 : 2)}${style === "note" ? " L" : " lakh"}`;
    return formatMoney(n, currency);
  }
  if (abs >= 1e5) return formatMoney(n, currency, { compact: true });
  return formatMoney(n, currency);
}
