// What the professionals say and how the company did against expectations:
// analyst ratings over recent months, earnings surprises, and similar
// companies side by side.

import { useEffect, useState } from "react";
import { formatDate, formatMoney } from "../../lib/format";
import { getCompany, MARKET_ERRORS } from "../../lib/market";
import { analystMix, formatMetric, METRICS } from "../../lib/metrics";
import { Change, cx, Notice, Panel, PanelTitle, Skeleton } from "../../ui";
import { Term } from "../../ui/Term";
import { displayName } from "./names";

const RATING_BANDS = [
  { key: "strongBuy", label: "Strong buy", cls: "bg-note" },
  { key: "buy", label: "Buy", cls: "bg-note/55" },
  { key: "hold", label: "Hold", cls: "bg-ink-200" },
  { key: "sell", label: "Sell", cls: "bg-rose/55" },
  { key: "strongSell", label: "Strong sell", cls: "bg-rose" },
];

function Analysts({ rows, name }) {
  const latest = rows[0];
  const mix = analystMix(latest);
  if (!mix) return null;
  const month = latest.period ? formatDate(latest.period, { month: "long", year: "numeric" }) : "the latest count";
  return (
    <Panel className="p-6">
      <PanelTitle title={<Term term="Analyst rating">What analysts say</Term>} description="Ratings from research analysts at banks and brokers, month by month." />
      <p className="mt-4 max-w-prose text-[15.5px] leading-relaxed text-ink-800">
        In {month}, {mix.total} analysts covered {name}. {Math.round(mix.buyPct)}% rated it a buy, {Math.round(mix.holdPct)}% a hold and {Math.round(mix.sellPct)}% a sell.
      </p>
      <div className="mt-5 space-y-3">
        {rows.map((r) => {
          const total = r.strongBuy + r.buy + r.hold + r.sell + r.strongSell;
          if (!total) return null;
          return (
            <div key={r.period || "latest"} className="grid grid-cols-[5.5rem_minmax(0,1fr)_2.5rem] items-center gap-3 text-[14px]">
              <span className="text-ink-500">{r.period ? formatDate(r.period, { month: "short", year: "numeric" }) : "Latest"}</span>
              <span className="flex h-3 overflow-hidden rounded-full bg-ink-50" role="img" aria-label={RATING_BANDS.map((b) => `${b.label} ${r[b.key]}`).join(", ")}>
                {RATING_BANDS.map((b) => (r[b.key] ? <span key={b.key} className={b.cls} style={{ width: `${(r[b.key] / total) * 100}%` }} /> : null))}
              </span>
              <span className="figures text-right text-ink-500">{total}</span>
            </div>
          );
        })}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-ink-500" aria-hidden="true">
        {RATING_BANDS.map((b) => (
          <li key={b.key} className="flex items-center gap-1.5">
            <span className={cx("h-2.5 w-2.5 rounded-full", b.cls)} />
            {b.label}
          </li>
        ))}
      </ul>
      <Notice tone="info" className="mt-5">
        Analysts’ ratings are opinions. They are often wrong, they change, and the firms that employ analysts can have business ties to the company. Treat them as one input, never as advice.
      </Notice>
    </Panel>
  );
}

function Earnings({ rows, currency }) {
  const usable = rows.filter((r) => r.actual !== null || r.estimate !== null);
  if (!usable.length) return null;
  return (
    <Panel className="overflow-hidden">
      <div className="p-6 pb-3">
        <PanelTitle title={<Term term="Earnings surprise">Results against expectations</Term>} description="Profit per share each quarter, against what analysts expected beforehand." />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[440px] text-left text-[14.5px]">
          <thead>
            <tr className="border-y border-ink-100 bg-ink-50/60 text-[13px] text-ink-500">
              <th scope="col" className="px-6 py-2.5 font-semibold">Quarter</th>
              <th scope="col" className="px-3 py-2.5 text-right font-semibold">Expected</th>
              <th scope="col" className="px-3 py-2.5 text-right font-semibold">Reported</th>
              <th scope="col" className="px-6 py-2.5 text-right font-semibold">Surprise</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {usable.map((r) => (
              <tr key={r.period}>
                <th scope="row" className="px-6 py-3 font-medium">
                  {r.label}
                  <span className="block text-[12.5px] font-normal text-ink-400">to {formatDate(r.period, { day: "numeric", month: "short", year: "numeric" })}</span>
                </th>
                <td className="figures px-3 py-3 text-right text-ink-600">{r.estimate !== null ? formatMoney(r.estimate, currency, { decimals: 2 }) : "—"}</td>
                <td className="figures px-3 py-3 text-right font-semibold">{r.actual !== null ? formatMoney(r.actual, currency, { decimals: 2 }) : "—"}</td>
                <td className="px-6 py-3 text-right">
                  {r.surprisePct !== null ? (
                    <span className="inline-flex items-center gap-2">
                      <span className={cx("tag", r.surprisePct >= 0 ? "bg-note-tint text-note-dark" : "bg-rose-tint text-rose")}>{r.surprisePct >= 0 ? "Beat" : "Missed"}</span>
                      <Change value={r.surprisePct} decimals={1} />
                    </span>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="px-6 py-4 text-[13.5px] leading-relaxed text-ink-500">
        Share prices often move on results because of the gap between expectation and reality, not the profit itself. A company can grow and still fall if it grew less than expected.
      </p>
    </Panel>
  );
}

const COMPARE = ["pe", "ps", "revenueGrowth", "grossMargin", "netMargin", "roe", "debtToEquity", "dividendYield", "beta", "return52w"];

function Compare({ symbol, company, peers, onSelect }) {
  const [other, setOther] = useState(peers[0] || "");
  const [state, setState] = useState({ loading: false, data: null });

  useEffect(() => setOther(peers[0] || ""), [symbol, peers]);

  useEffect(() => {
    if (!other) return;
    let live = true;
    setState({ loading: true, data: null });
    getCompany(other).then((data) => live && setState({ loading: false, data }));
    return () => {
      live = false;
    };
  }, [other]);

  if (!peers.length) return null;
  const a = company.metrics || {};
  const b = state.data?.metrics || {};
  const nameA = company.profile?.name || symbol;
  const nameB = state.data?.profile?.name || displayName(other);

  return (
    <Panel className="overflow-hidden">
      <div className="flex flex-wrap items-end justify-between gap-4 p-6 pb-4">
        <PanelTitle title="Compare with a similar company" description="Same industry, side by side. Click a name to open its page." />
        <div>
          <label htmlFor="compare-with" className="sr-only">
            Company to compare with
          </label>
          <select id="compare-with" className="field w-auto py-2 pr-8" value={other} onChange={(e) => setOther(e.target.value)}>
            {peers.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
      </div>
      {state.loading ? (
        <div className="px-6 pb-6">
          <Skeleton className="h-56 w-full" />
        </div>
      ) : state.data?.error ? (
        <div className="px-6 pb-6">
          <Notice tone="info">{MARKET_ERRORS[state.data.error] || "That company's figures couldn't be loaded."}</Notice>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] text-[14.5px]">
            <thead>
              <tr className="border-y border-ink-100 bg-ink-50/60 text-[13px] text-ink-500">
                <th scope="col" className="px-6 py-2.5 text-left font-semibold">Measure</th>
                <th scope="col" className="px-3 py-2.5 text-right font-semibold">{symbol}</th>
                <th scope="col" className="px-6 py-2.5 text-right font-semibold">
                  <button type="button" className="font-semibold text-lavender-dark hover:text-ink" onClick={() => onSelect(other)} title={`Open ${nameB}`}>
                    {other}
                  </button>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              <tr>
                <th scope="row" className="px-6 py-2.5 text-left font-medium">Company</th>
                <td className="px-3 py-2.5 text-right text-ink-600">{nameA}</td>
                <td className="px-6 py-2.5 text-right text-ink-600">{nameB}</td>
              </tr>
              <tr>
                <th scope="row" className="px-6 py-2.5 text-left font-medium">
                  <Term term="Market capitalisation">Market value</Term>
                </th>
                <td className="figures px-3 py-2.5 text-right">{company.profile?.marketCap ? formatMoney(company.profile.marketCap, "USD", { compact: true }) : "—"}</td>
                <td className="figures px-6 py-2.5 text-right">{state.data?.profile?.marketCap ? formatMoney(state.data.profile.marketCap, "USD", { compact: true }) : "—"}</td>
              </tr>
              {COMPARE.map((key) => (
                <tr key={key}>
                  <th scope="row" className="px-6 py-2.5 text-left font-medium">
                    {METRICS[key].term ? <Term term={METRICS[key].term}>{METRICS[key].label}</Term> : METRICS[key].label}
                  </th>
                  <td className="figures px-3 py-2.5 text-right">{formatMetric(METRICS[key], a[key])}</td>
                  <td className="figures px-6 py-2.5 text-right">{formatMetric(METRICS[key], b[key])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2 border-t border-ink-100 px-6 py-4">
        <span className="text-[13.5px] text-ink-500">Similar companies:</span>
        {peers.map((p) => (
          <button key={p} type="button" onClick={() => onSelect(p)} className="rounded-full border border-ink-200 bg-white px-3 py-1 text-[13.5px] font-semibold hover:border-ink">
            {p}
          </button>
        ))}
      </div>
    </Panel>
  );
}

export default function Street({ asset, company, loading, onSelect }) {
  if (loading) return <Skeleton className="h-72 w-full" />;
  if (!company || company.error) {
    return <Notice tone={company?.error === "limit" ? "warning" : "info"}>{MARKET_ERRORS[company?.error] || "Analyst views couldn't be loaded."}</Notice>;
  }
  const currency = company.profile?.currency?.length === 3 ? company.profile.currency : asset.currency;
  const name = company.profile?.name || asset.name;
  const hasAnything = company.analysts?.length || company.earnings?.length || company.peers?.length;
  if (!hasAnything) {
    return <Notice tone="info">No analyst ratings or earnings history are available for this listing on the free data plan.</Notice>;
  }
  return (
    <div className="space-y-6">
      {company.analysts?.length > 0 && <Analysts rows={company.analysts} name={name} />}
      {company.earnings?.length > 0 && <Earnings rows={company.earnings} currency={currency} />}
      {company.peers?.length > 0 && <Compare symbol={asset.symbol} company={company} peers={company.peers} onSelect={onSelect} />}
    </div>
  );
}
