// The company breakdown: key numbers at a glance, then every ratio grouped by
// the question it answers, each with a sentence on what it means here.

import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatDate, formatMoney, formatNumber } from "../../lib/format";
import { MARKET_ERRORS } from "../../lib/market";
import { formatMetric, METRIC_GROUPS, METRICS, sizeBand } from "../../lib/metrics";
import { cx, Notice, Panel, PanelTitle, Skeleton } from "../../ui";
import { Term } from "../../ui/Term";

const has = (v) => v !== null && v !== undefined && Number.isFinite(v);

function Stat({ label, term, value, note }) {
  return (
    <div className="bg-white p-4 sm:p-5">
      <dt className="text-[13.5px] font-semibold text-ink-500">{term ? <Term term={term}>{label}</Term> : label}</dt>
      <dd className="figures mt-1.5 text-[20px] font-semibold leading-tight text-ink">{value}</dd>
      {note && <dd className="mt-1 text-[13px] leading-snug text-ink-500">{note}</dd>}
    </div>
  );
}

function RangeBar({ low, high, price, currency }) {
  const pos = high > low && price ? Math.min(1, Math.max(0, (price - low) / (high - low))) : null;
  return (
    <div className="bg-white p-4 sm:col-span-2 sm:p-5">
      <p className="text-[13.5px] font-semibold text-ink-500">
        <Term term="52-week range">52-week range</Term>
      </p>
      <div className="mt-3 flex items-center gap-3 text-[14px]">
        <span className="figures shrink-0 text-ink-600">{formatMoney(low, currency, { decimals: 2 })}</span>
        <span className="relative h-1.5 flex-1 rounded-full bg-gradient-to-r from-rose/40 via-ink-100 to-note/40" aria-hidden="true">
          {pos !== null && <span className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-ink shadow" style={{ left: `${pos * 100}%` }} />}
        </span>
        <span className="figures shrink-0 text-ink-600">{formatMoney(high, currency, { decimals: 2 })}</span>
      </div>
      {pos !== null && (
        <p className="mt-2 text-[13px] text-ink-500">
          Today’s price is {Math.round(pos * 100)}% of the way from the year’s low to its high.
        </p>
      )}
    </div>
  );
}

/** The handful of numbers worth seeing first. */
export function KeyStats({ asset, company, quote, loading, error }) {
  if (loading) {
    return (
      <Panel className="p-6">
        <Skeleton className="h-5 w-40" />
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-16" />
          ))}
        </div>
      </Panel>
    );
  }
  const m = company?.metrics || {};
  const p = company?.profile || {};
  const currency = p.currency?.length === 3 ? p.currency : asset.currency;
  const price = quote?.price;
  const stats = [];
  if (asset.tracks) stats.push({ label: "Tracks", term: "Index", value: <span className="text-[16px]">{asset.tracks}</span> });
  if (has(asset.fee)) stats.push({ label: "Expense ratio", term: "Expense ratio", value: `${asset.fee}% a year`, note: `${formatMoney(asset.fee * 100, "USD", { decimals: 0 })} a year on $100,000` });
  if (has(p.marketCap)) stats.push({ label: "Market value", term: "Market capitalisation", value: formatMoney(p.marketCap, currency, { compact: true }), note: sizeBand(p.marketCap, currency) });
  if (has(m.pe)) stats.push({ label: "P/E ratio", term: "P/E ratio", value: formatMetric(METRICS.pe, m.pe), note: m.pe > 0 ? "Price ÷ a year’s profit per share" : "Made a loss last year" });
  if (has(m.eps)) stats.push({ label: "Earnings per share", term: "EPS", value: formatMoney(m.eps, currency, { decimals: 2 }), note: "Past 12 months" });
  if (has(m.dividendYield)) stats.push({ label: "Dividend yield", term: "Dividend yield", value: m.dividendYield > 0 ? `${m.dividendYield.toFixed(2)}%` : "None", note: m.dividendYield > 0 ? "Paid in cash over the past year" : "No regular dividend" });
  if (has(m.beta)) stats.push({ label: "Beta", term: "Beta", value: m.beta.toFixed(2), note: m.beta > 1.15 ? "Swings more than the market" : m.beta < 0.85 ? "Swings less than the market" : "Moves roughly with the market" });
  if (has(m.return52w)) stats.push({ label: "12-month price change", value: formatMetric(METRICS.return52w, m.return52w), note: has(m.vsSp500) ? `${m.vsSp500 >= 0 ? "Ahead of" : "Behind"} the S&P 500 by ${Math.abs(m.vsSp500).toFixed(1)} points` : null });
  if (has(m.avgVolume)) stats.push({ label: "Shares traded a day", term: "Liquidity (trading)", value: formatNumber(m.avgVolume * 1e6, { compact: true }), note: "10-day average" });
  if (has(p.shares) && !asset.tracks) stats.push({ label: "Shares in issue", value: formatNumber(p.shares, { compact: true }) });
  if (p.ipo) stats.push({ label: "Listed since", term: "IPO", value: <span className="text-[16px]">{formatDate(p.ipo, { month: "short", year: "numeric" })}</span> });

  const showRange = has(m.high52) && has(m.low52);
  if (!stats.length && !showRange) {
    if (!error) return null;
    return (
      <Notice tone={error === "limit" ? "warning" : "info"}>
        {MARKET_ERRORS[error] || "Company figures couldn't be loaded."}{" "}
        {error === "no_fundamentals" && "The price history above still shows how the share has moved."}
      </Notice>
    );
  }

  return (
    <Panel className="overflow-hidden">
      <div className="p-6 pb-4">
        <PanelTitle title="Key numbers" description={company?.provider === "finnhub" ? "Updated daily from company filings and market data." : "From the latest company overview."} />
      </div>
      <dl className="grid grid-cols-2 gap-px border-t border-ink-100 bg-ink-100 sm:grid-cols-4">
        {stats.slice(0, showRange ? 6 : 8).map((s) => (
          <Stat key={s.label} {...s} />
        ))}
        {showRange && <RangeBar low={m.low52} high={m.high52} price={price} currency={currency} />}
      </dl>
      {p.description && (
        <div className="border-t border-ink-100 p-6">
          <p className="font-semibold">About the company</p>
          <p className="mt-2 line-clamp-5 max-w-prose text-[15px] leading-relaxed text-ink-700">{p.description}</p>
        </div>
      )}
    </Panel>
  );
}

function MetricRow({ metric, value, currency }) {
  return (
    <div className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[minmax(0,1fr)_7rem]">
      <div className="min-w-0">
        <p className="font-semibold text-ink">{metric.term ? <Term term={metric.term}>{metric.label}</Term> : metric.label}</p>
        <p className="mt-1 text-[15px] leading-relaxed text-ink-700">{metric.explain(value, currency)}</p>
        {metric.context && <p className="mt-1 text-[13.5px] leading-relaxed text-ink-500">{metric.context}</p>}
      </div>
      <p className={cx("figures order-first text-[20px] font-semibold sm:order-none sm:text-right", metric.fmt === "spct" && (value >= 0 ? "text-note" : "text-rose"))}>{formatMetric(metric, value, currency)}</p>
    </div>
  );
}

function TrendChart({ title, term, data, suffix = "", currency }) {
  if (!data || data.length < 2) return null;
  const fmt = (v) => (suffix === "%" ? `${v.toFixed(1)}%` : formatMoney(v, currency, { decimals: 2 }));
  return (
    <div>
      <p className="text-[14px] font-semibold text-ink-700">{term ? <Term term={term}>{title}</Term> : title}</p>
      <div className="mt-3 h-[150px]" role="img" aria-label={`${title} by year: ${data.map((d) => `${d.period} ${fmt(d.v)}`).join(", ")}`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 0, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} stroke="#E5E4EC" />
            <XAxis dataKey="period" tick={{ fontSize: 12, fill: "#86839E" }} axisLine={false} tickLine={false} />
            <YAxis hide domain={[(min) => Math.min(0, min), "auto"]} />
            <Tooltip cursor={{ fill: "#F3F2F7" }} formatter={(v) => [fmt(v), title]} labelFormatter={(l) => `Financial year ${l}`} contentStyle={{ borderRadius: 10, borderColor: "#E5E4EC", fontSize: 13 }} />
            <Bar dataKey="v" radius={[4, 4, 0, 0]} maxBarSize={34}>
              {data.map((d) => (
                <Cell key={d.period} fill={d.v >= 0 ? "#8174E0" : "#C0394F"} />
              ))}
              <LabelList dataKey="v" position="top" formatter={(v) => (suffix === "%" ? `${Math.round(v)}%` : v.toFixed(2))} style={{ fontSize: 11.5, fill: "#5E5A7A" }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/** Every ratio, grouped, with what it means for this company. */
export function Financials({ asset, company, loading }) {
  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }
  if (!company || company.error) {
    return (
      <Notice tone={company?.error === "limit" ? "warning" : "info"}>
        {MARKET_ERRORS[company?.error] || "Company financials couldn't be loaded."}{" "}
        {asset.currency === "INR" && "For Indian companies, the annual report on the company’s website and the BSE or NSE filings pages have the full accounts."}
      </Notice>
    );
  }
  const m = company.metrics || {};
  const currency = company.profile?.currency?.length === 3 ? company.profile.currency : asset.currency;
  const groups = METRIC_GROUPS.map((g) => ({ ...g, rows: g.metrics.filter((x) => has(m[x.key])) })).filter((g) => g.rows.length);
  const a = company.annual || {};
  const trends = [
    { title: "Earnings per share", term: "EPS", data: a.eps, currency },
    { title: "Net margin", term: "Net margin", data: a.netMargin, suffix: "%" },
    { title: "Sales per share", term: "Revenue", data: a.salesPerShare, currency },
    { title: "Return on equity", term: "ROE", data: a.roe, suffix: "%" },
  ].filter((t) => t.data?.length >= 2);

  if (!groups.length && !trends.length) {
    return <Notice tone="info">There are no company financials for this listing. Funds don’t report earnings the way companies do: look at what they track and what they cost instead.</Notice>;
  }

  return (
    <div className="space-y-6">
      {trends.length > 0 && (
        <Panel className="p-6">
          <PanelTitle title="How the business has changed" description="Yearly figures from the company’s annual accounts." />
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {trends.map((t) => (
              <TrendChart key={t.title} {...t} />
            ))}
          </div>
        </Panel>
      )}
      {groups.map((g) => (
        <Panel key={g.id} className="px-6 pb-2 pt-6">
          <PanelTitle title={g.title} description={g.question} />
          <div className="mt-2 divide-y divide-ink-100">
            {g.rows.map((metric) => (
              <MetricRow key={metric.key} metric={metric} value={m[metric.key]} currency={currency} />
            ))}
          </div>
        </Panel>
      ))}
      <p className="text-[13.5px] leading-relaxed text-ink-500">
        Figures come from {company.provider === "finnhub" ? "Finnhub" : "Alpha Vantage"} and the company’s filings, usually over the last 12 months. They describe the past; they don’t say what the share will do next, and none of this is a recommendation.
      </p>
    </div>
  );
}
