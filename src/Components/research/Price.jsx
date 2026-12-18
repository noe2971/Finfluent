// The top of a research page: who the company is, today's price (live for US
// listings), and the price history over three months, a year or five years.

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Bookmark, BookmarkCheck, ExternalLink, Radio, TrendingUp } from "lucide-react";
import { formatDate, formatMoney } from "../../lib/format";
import { getHistory, MARKET_ERRORS, priceSummary } from "../../lib/market";
import { researchSite, researchUrl } from "../../lib/assets";
import { sizeBand } from "../../lib/metrics";
import { Change, cx, Notice, Panel, Segmented, Skeleton } from "../../ui";
import { Term } from "../../ui/Term";

const RANGES = [
  { value: "3m", label: "3 months" },
  { value: "1y", label: "1 year" },
  { value: "5y", label: "5 years" },
];

function PriceTooltip({ active, payload, currency, interval }) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  return (
    <div className="rounded-control border border-ink-100 bg-white px-3 py-2 text-sm shadow-lift">
      <p className="text-ink-500">{interval === "week" ? `Week to ${formatDate(p.date)}` : formatDate(p.date, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</p>
      <p className="figures font-semibold">{formatMoney(p.close, currency, { decimals: 2 })}</p>
    </div>
  );
}

function PriceChart({ series, currency, up, interval, range }) {
  const color = up ? "#16775A" : "#C0394F";
  const tick = (v) => new Intl.NumberFormat(currency === "INR" ? "en-IN" : undefined, { maximumFractionDigits: v < 10 ? 2 : v < 1000 ? 1 : 0 }).format(v);
  const dateTick = (d) => formatDate(d, range === "5y" ? { month: "short", year: "numeric" } : { day: "numeric", month: "short" });
  return (
    <div className="h-[260px] sm:h-[300px]" role="img" aria-label={`Closing prices since ${formatDate(series[0].date)}`}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={series} margin={{ top: 8, right: 0, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id={`fill-${up ? "up" : "down"}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.16} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="#E5E4EC" />
          <XAxis dataKey="date" tickFormatter={dateTick} tick={{ fontSize: 12, fill: "#86839E" }} axisLine={false} tickLine={false} minTickGap={48} />
          <YAxis orientation="right" domain={["auto", "auto"]} tickFormatter={tick} tick={{ fontSize: 12, fill: "#86839E" }} axisLine={false} tickLine={false} width={60} />
          <Tooltip content={<PriceTooltip currency={currency} interval={interval} />} cursor={{ stroke: "#B4B2C5", strokeDasharray: "3 3" }} />
          <Area type="monotone" dataKey="close" stroke={color} strokeWidth={2} fill={`url(#fill-${up ? "up" : "down"})`} dot={false} activeDot={{ r: 4 }} animationDuration={600} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function Reading({ label, value, children }) {
  return (
    <div className="bg-white p-5 sm:p-6">
      <dt className="text-sm font-semibold text-ink-700">{label}</dt>
      <dd className="figures mt-2 text-[22px] font-semibold leading-tight">{value}</dd>
      <dd className="mt-2 text-sm leading-relaxed text-ink-500">{children}</dd>
    </div>
  );
}

function Readings({ summary, currency, interval }) {
  const vol = summary.volatility;
  const calm = vol < 15 ? "calm" : vol < 30 ? "moderate" : vol < 45 ? "bumpy" : "very bumpy";
  const unit = interval === "week" ? "week" : "day";
  return (
    <dl className="grid gap-px border-t border-ink-100 bg-ink-100 sm:grid-cols-2">
      <Reading label="Change over the period" value={<Change value={summary.periodChangePct} decimals={1} />}>
        How far the price has moved since {formatDate(summary.periodStart, { day: "numeric", month: "short", year: "numeric" })}, not counting dividends.
      </Reading>
      <Reading
        label="Price range"
        value={
          <span className="text-[17px]">
            {formatMoney(summary.low, currency, { decimals: 2 })} to {formatMoney(summary.high, currency, { decimals: 2 })}
          </span>
        }
      >
        <span className="relative mb-3 mt-1 block h-1.5 rounded-full bg-ink-100" aria-hidden="true">
          <span className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-ink shadow" style={{ left: `${summary.rangePosition * 100}%` }} />
        </span>
        The lowest and highest closing prices in this period. The dot is the latest price.
      </Reading>
      <Reading label={<Term term="Volatility">Volatility</Term>} value={`${Math.round(vol)}% a year`}>
        How widely the price tends to swing. This one is {calm}: broad index funds are usually around 15%, single companies 25 to 45%.
      </Reading>
      <Reading
        label={`Biggest one-${unit} move`}
        value={
          <>
            <Change value={summary.biggestMove.pct} decimals={1} />
            <span className="ml-2 text-base font-normal text-ink-500">{formatDate(summary.biggestMove.date, { day: "numeric", month: "short", year: "numeric" })}</span>
          </>
        }
      >
        Big moves usually follow news such as results, deals or interest-rate changes.
      </Reading>
    </dl>
  );
}

function Logo({ src, name }) {
  const [broken, setBroken] = useState(false);
  if (!src || broken) {
    return (
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-control bg-ink font-display text-[22px] font-bold text-paper" aria-hidden="true">
        {name.slice(0, 1)}
      </span>
    );
  }
  return <img src={src} alt="" onError={() => setBroken(true)} className="h-12 w-12 shrink-0 rounded-control border border-ink-100 bg-white object-contain p-1" loading="lazy" />;
}

export default function PriceSection({ asset, kind, company, quote, saved, onToggleSave }) {
  const [range, setRange] = useState("3m");
  const [state, setState] = useState({ loading: true, data: null });
  const dataSymbol = asset.dataSymbol || asset.symbol;

  useEffect(() => setRange("3m"), [dataSymbol]);

  useEffect(() => {
    let live = true;
    setState((s) => ({ loading: true, data: s.data?.symbol === dataSymbol ? s.data : null }));
    getHistory(dataSymbol, range).then((data) => live && setState({ loading: false, data }));
    return () => {
      live = false;
    };
  }, [dataSymbol, range]);

  const series = useMemo(() => {
    const s = state.data?.series || [];
    // Add today's live price to the daily chart once the market has moved on.
    if (range === "3m" && quote?.live && quote.price && s.length) {
      const today = new Date(quote.time).toISOString().slice(0, 10);
      if (today > s[s.length - 1].date) return [...s, { date: today, close: quote.price }];
    }
    return s;
  }, [state.data, quote, range]);

  const interval = state.data?.interval || "day";
  const summary = useMemo(() => priceSummary(series, interval), [series, interval]);
  const error = state.data?.error;
  const profile = company?.profile;
  const currency = profile?.currency && profile.currency.length === 3 ? profile.currency : asset.currency;
  const name = asset.custom && profile?.name ? profile.name : asset.name;
  const livePrice = quote && !quote.error ? quote : null;
  const price = livePrice?.price ?? summary?.price;
  const changePct = livePrice ? livePrice.changePct : summary?.dayChangePct;
  const band = sizeBand(profile?.marketCap, currency);

  const facts = [
    asset.exchange || profile?.exchange?.split(" ")[0],
    profile?.industry || null,
    band && profile?.marketCap ? `${band}, ${formatMoney(profile.marketCap, currency, { compact: true })}` : null,
    asset.tracks ? `Tracks the ${asset.tracks}` : null,
  ].filter(Boolean);

  return (
    <Panel className="overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4 p-6 sm:p-8">
        <div className="flex min-w-0 flex-[1_1_18rem] items-start gap-4">
          <Logo src={profile?.logo} name={name} />
          <div className="min-w-0">
            <h2 className="text-[28px] leading-tight sm:text-[34px]">{name}</h2>
            <p className="mt-1 text-[15px] text-ink-500">
              <span className="figures font-semibold text-ink-700">{asset.symbol.replace(/\.BSE$/i, "")}</span>
              {facts.length > 0 && <span>{`, ${facts.join(", ")}`}</span>}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-secondary btn-sm whitespace-nowrap" onClick={onToggleSave} aria-pressed={saved}>
            {saved ? <BookmarkCheck className="h-4 w-4 text-note" aria-hidden="true" /> : <Bookmark className="h-4 w-4" aria-hidden="true" />}
            {saved ? "In your list" : "Add to your list"}
          </button>
          <Link to={`/practice?symbol=${encodeURIComponent(asset.symbol)}`} className="btn btn-secondary btn-sm whitespace-nowrap" title="Buy it with pretend money in your practice portfolio">
            <TrendingUp className="h-4 w-4" aria-hidden="true" /> Practice buy
          </Link>
          <a href={researchUrl(asset, kind)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm whitespace-nowrap">
            {researchSite(asset)} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="px-6 sm:px-8">
        {price ? (
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <p className="numeral text-[44px]">{formatMoney(price, currency, { decimals: 2 })}</p>
                <p className="figures text-[15px]">
                  <Change value={changePct} />
                  <span className="ml-1.5 text-ink-500">today</span>
                </p>
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-500">
                {livePrice ? (
                  <>
                    <Radio className="h-3.5 w-3.5 text-note" aria-hidden="true" />
                    Live price, updated {new Date(livePrice.time).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })} your time.
                    {livePrice.low && livePrice.high && ` Today's range ${formatMoney(livePrice.low, currency, { decimals: 2 })} to ${formatMoney(livePrice.high, currency, { decimals: 2 })}.`}
                  </>
                ) : (
                  <>Closing price on {formatDate(summary.date)}. {currency === "INR" ? "Indian prices update once a day." : "Prices update once a day."}</>
                )}
              </p>
            </div>
            <Segmented value={range} onChange={setRange} options={RANGES} label="Price history period" />
          </div>
        ) : state.loading ? (
          <div aria-label="Loading prices">
            <Skeleton className="h-10 w-48" />
            <Skeleton className="mt-3 h-4 w-40" />
          </div>
        ) : null}

        {state.loading && !summary ? (
          <Skeleton className="mb-8 mt-8 h-[240px] w-full" />
        ) : summary ? (
          <div className={cx("-mx-2 mb-2 mt-6 transition-opacity sm:mx-0", state.loading && "opacity-50")}>
            <PriceChart series={series} currency={currency} up={summary.periodChangePct >= 0} interval={interval} range={range} />
          </div>
        ) : (
          <Notice tone={error === "limit" ? "warning" : "info"} className="mb-6 mt-4">
            {range !== "3m" && error === "premium" ? "Longer price history isn't available on the free data plan." : MARKET_ERRORS[error] || MARKET_ERRORS.unavailable}{" "}
            {asset.custom && (error === "not_found" || error === "no_data") && "Check the ticker, or remove it from your list."}
          </Notice>
        )}
      </div>

      {summary && <Readings summary={summary} currency={currency} interval={interval} />}
    </Panel>
  );
}
