// The practice portfolio: pretend money, real closing prices. Whole units
// only, filled at the latest close. Stored in profile.practice as
// { market, startCash, cash, startedAt, holdings: { SYM: { units, cost, lastPrice } },
//   trades: [{ id, symbol, side, units, price, date }], benchmark, history: [{ date, value }] }.

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowDownRight, ArrowUpRight, Info, LineChart, RotateCcw, Search, Wallet } from "lucide-react";
import { toast } from "react-toastify";
import { useSession } from "../lib/session";
import { useRewards } from "../lib/rewards";
import { ETFS, STOCKS, assetFor, dataSymbolFor } from "../lib/assets";
import { getMarketData, MARKET_ERRORS } from "../lib/market";
import { formatDate, formatMoney, toNumber, todayISO } from "../lib/format";
import { GrowthChart } from "../ui/charts";
import { Change, cx, EmptyState, Notice, PageHeader, Panel, PanelTitle, Spinner } from "../ui";

const MARKETS = {
  IN: { label: "India", currency: "INR", cash: 100000, benchmark: "NIFTYBEES", blurb: "Indian shares and ETFs, priced in rupees" },
  US: { label: "United States", currency: "USD", cash: 10000, benchmark: "VOO", blurb: "US shares and ETFs, priced in dollars" },
};

const universeFor = (market) => [...STOCKS, ...ETFS].filter((a) => a.currency === MARKETS[market].currency);

/** Latest closing prices for a set of symbols, fetched one at a time (the data plan is small). */
function usePrices(symbols) {
  const [prices, setPrices] = useState({});
  const key = symbols.join(",");
  useEffect(() => {
    let live = true;
    (async () => {
      for (const symbol of key ? key.split(",") : []) {
        const data = await getMarketData(dataSymbolFor(assetFor(symbol)));
        if (!live) return;
        const last = data.series?.[data.series.length - 1];
        setPrices((p) => ({ ...p, [symbol]: last ? { price: last.close, date: last.date } : { error: data.error || "unavailable" } }));
      }
    })();
    return () => {
      live = false;
    };
  }, [key]);
  return prices;
}

function Setup({ onStart, busy, defaultMarket }) {
  const [market, setMarket] = useState(defaultMarket);
  return (
    <div>
      <PageHeader title="Practice portfolio" description="Learn how investing feels without risking a rupee or a cent." />
      <div className="grain relative overflow-hidden rounded-panel bg-ink-950 p-6 text-paper sm:p-10">
        <div className="relative max-w-2xl">
          <h2 className="text-[30px] font-bold text-paper sm:text-[38px]">Start with pretend money. Use real prices.</h2>
          <ul className="mt-5 space-y-2 text-[16px] text-ink-200">
            <li>Buy and sell real shares and ETFs at their latest closing price.</li>
            <li>Watch your portfolio against the whole market.</li>
            <li>Make mistakes here, not with your savings.</li>
          </ul>
          <fieldset className="mt-8">
            <legend className="mb-3 text-[15px] font-semibold text-paper">Choose your market</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {Object.entries(MARKETS).map(([key, m]) => (
                <label
                  key={key}
                  className={cx(
                    "cursor-pointer rounded-panel border-2 p-4 transition-colors",
                    market === key ? "border-note-bright bg-white/[0.06]" : "border-white/15 hover:border-white/30"
                  )}
                >
                  <input type="radio" name="market" value={key} checked={market === key} onChange={() => setMarket(key)} className="sr-only" />
                  <span className="block text-[17px] font-semibold">{m.label}</span>
                  <span className="numeral mt-2 block text-[26px] text-note-bright">{formatMoney(m.cash, m.currency)}</span>
                  <span className="mt-1 block text-[14.5px] text-ink-200">{m.blurb}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <button type="button" className="btn btn-glow btn-lg mt-8" onClick={() => onStart(market)} disabled={busy}>
            {busy && <Spinner />} Start practising
          </button>
        </div>
      </div>
    </div>
  );
}

function TradePanel({ practice, prices, onTrade, initialSymbol, busy }) {
  const market = practice.market;
  const currency = MARKETS[market].currency;
  const universe = universeFor(market);
  const [symbol, setSymbol] = useState(initialSymbol && universe.some((a) => a.symbol === initialSymbol) ? initialSymbol : universe[0].symbol);
  const [query, setQuery] = useState("");
  const [units, setUnits] = useState("1");
  const asset = assetFor(symbol);
  const [quote, setQuote] = useState(null);
  const held = toNumber(practice.holdings?.[symbol]?.units);

  useEffect(() => {
    let live = true;
    setQuote(prices[symbol] ?? null);
    if (prices[symbol]?.price) return undefined;
    getMarketData(dataSymbolFor(asset)).then((data) => {
      if (!live) return;
      const last = data.series?.[data.series.length - 1];
      setQuote(last ? { price: last.close, date: last.date } : { error: data.error || "unavailable" });
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [symbol]);

  const n = Math.floor(toNumber(units));
  const price = quote?.price ?? null;
  const cost = price ? n * price : 0;
  const canBuy = price && n >= 1 && cost <= practice.cash + 1e-6;
  const canSell = price && n >= 1 && n <= held;
  const matches = universe.filter((a) => `${a.symbol} ${a.name}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <Panel className="p-6">
      <PanelTitle title="Make a trade" description="Filled at the latest closing price. Whole units only." />
      <div className="mt-5">
        <label htmlFor="trade-search" className="sr-only">
          Search shares and ETFs
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
          <input id="trade-search" className="field pl-9" placeholder="Search by name or ticker" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <ul className="scrollbar-thin mt-2 max-h-52 overflow-y-auto rounded-control border border-ink-100" role="listbox" aria-label="Shares and ETFs">
          {matches.map((a) => (
            <li key={a.symbol} role="option" aria-selected={a.symbol === symbol}>
              <button
                type="button"
                onClick={() => setSymbol(a.symbol)}
                className={cx("flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left text-[15px]", a.symbol === symbol ? "bg-lavender-tint" : "hover:bg-ink-50")}
              >
                <span className="flex min-w-0 items-baseline gap-2">
                  <span className="shrink-0 font-semibold">{a.symbol}</span>
                  <span className="min-w-0 truncate text-ink-500">{a.name}</span>
                </span>
                {toNumber(practice.holdings?.[a.symbol]?.units) > 0 && <span className="tag shrink-0 bg-note-tint text-note-dark">Held</span>}
              </button>
            </li>
          ))}
          {matches.length === 0 && <li className="px-3 py-3 text-[15px] text-ink-500">No matches in this market.</li>}
        </ul>
      </div>

      <div className="mt-5 rounded-control bg-paper p-4">
        <p className="text-[15px] font-semibold">
          {asset.name} <span className="font-normal text-ink-500">({asset.symbol})</span>
        </p>
        <p className="mt-1 text-[14.5px] text-ink-500">{asset.blurb}</p>
        <div className="mt-3 flex items-baseline justify-between">
          {quote === null ? (
            <span className="flex items-center gap-2 text-[15px] text-ink-500">
              <Spinner /> Getting the latest price…
            </span>
          ) : price ? (
            <>
              <span className="numeral text-[26px]">{formatMoney(price, currency, { decimals: 2 })}</span>
              <span className="text-[14px] text-ink-500">Close on {formatDate(quote.date, { day: "numeric", month: "short" })}</span>
            </>
          ) : (
            <span className="text-[15px] text-rose-dark">{MARKET_ERRORS[quote.error] ?? MARKET_ERRORS.unavailable}</span>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-end gap-3">
        <div className="flex-1">
          <label htmlFor="trade-units" className="field-label">
            Units
          </label>
          <input id="trade-units" className="field figures" inputMode="numeric" value={units} onChange={(e) => setUnits(e.target.value.replace(/[^0-9]/g, ""))} />
        </div>
        <div className="flex-1 text-right">
          <p className="text-[14px] text-ink-500">Total</p>
          <p className="numeral mt-1 text-[20px]">{price ? formatMoney(cost, currency) : "—"}</p>
        </div>
      </div>
      <p className="mt-2 text-[14px] text-ink-500">
        Cash: <span className="figures font-semibold text-ink">{formatMoney(practice.cash, currency)}</span>
        {held > 0 && (
          <>
            {" "}
            You hold <span className="figures font-semibold text-ink">{held}</span>.
          </>
        )}
      </p>
      <div className="mt-5 grid grid-cols-2 gap-2">
        <button type="button" className="btn btn-money" disabled={!canBuy || busy} onClick={() => onTrade({ symbol, side: "buy", units: n, price })}>
          Buy
        </button>
        <button type="button" className="btn btn-secondary" disabled={!canSell || busy} onClick={() => onTrade({ symbol, side: "sell", units: n, price })}>
          Sell
        </button>
      </div>
      {price && n >= 1 && cost > practice.cash && <p className="mt-2 text-[14px] text-rose-dark">Not enough practice cash for {n} units.</p>}
    </Panel>
  );
}

export default function Practice() {
  const { profile, getProfile, updateProfile } = useSession();
  const { reward } = useRewards();
  const [params] = useSearchParams();
  const practice = profile.practice?.market ? profile.practice : null;
  const [busy, setBusy] = useState(false);
  const wanted = params.get("symbol");

  const symbols = useMemo(() => {
    if (!practice) return [];
    const held = Object.entries(practice.holdings || {})
      .filter(([, h]) => toNumber(h.units) > 0)
      .map(([s]) => s);
    return [...new Set([...held, MARKETS[practice.market].benchmark])];
  }, [practice]);
  const prices = usePrices(symbols);

  const start = async (market) => {
    setBusy(true);
    const m = MARKETS[market];
    const data = await getMarketData(dataSymbolFor(assetFor(m.benchmark)));
    const last = data.series?.[data.series.length - 1];
    const fresh = {
      market,
      startCash: m.cash,
      cash: m.cash,
      startedAt: new Date().toISOString(),
      holdings: {},
      trades: [],
      benchmark: last ? { symbol: m.benchmark, startPrice: last.close, startDate: last.date } : { symbol: m.benchmark, startPrice: null },
      history: [{ date: todayISO(), value: m.cash }],
    };
    try {
      await updateProfile({ practice: fresh });
      toast.success(`You have ${formatMoney(m.cash, m.currency)} of practice cash. Make your first trade.`);
    } catch {
      toast.error("Couldn't start the portfolio. Try again.");
    } finally {
      setBusy(false);
    }
  };

  const valuation = useMemo(() => {
    if (!practice) return null;
    let invested = 0;
    let costBasis = 0;
    const rows = Object.entries(practice.holdings || {})
      .filter(([, h]) => toNumber(h.units) > 0)
      .map(([symbol, h]) => {
        const live = prices[symbol]?.price;
        const price = live ?? toNumber(h.lastPrice);
        const value = price * toNumber(h.units);
        invested += value;
        costBasis += toNumber(h.cost);
        return { symbol, asset: assetFor(symbol), units: toNumber(h.units), cost: toNumber(h.cost), price, value, live: !!live, gainPct: h.cost > 0 ? (value / h.cost - 1) * 100 : 0 };
      })
      .sort((a, b) => b.value - a.value);
    const total = invested + toNumber(practice.cash);
    const bench = practice.benchmark;
    const benchNow = prices[bench?.symbol]?.price;
    return {
      rows,
      invested,
      costBasis,
      total,
      returnPct: (total / practice.startCash - 1) * 100,
      benchPct: bench?.startPrice && benchNow ? (benchNow / bench.startPrice - 1) * 100 : null,
    };
  }, [practice, prices]);

  // Record one value snapshot a day, for the history chart.
  const snapped = useRef(false);
  useEffect(() => {
    if (!practice || !valuation || snapped.current) return;
    const allPriced = valuation.rows.every((r) => r.live) || valuation.rows.length === 0;
    if (!allPriced) return;
    snapped.current = true;
    const history = Array.isArray(practice.history) ? practice.history : [];
    if (history[history.length - 1]?.date === todayISO()) return;
    const next = [...history, { date: todayISO(), value: Math.round(valuation.total * 100) / 100 }].slice(-365);
    updateProfile({ practice: { ...getProfile().practice, history: next } }).catch(() => {});
  }, [practice, valuation, getProfile, updateProfile]);

  const trade = useCallback(
    async ({ symbol, side, units, price }) => {
      const current = getProfile().practice;
      const holding = current.holdings?.[symbol] ?? { units: 0, cost: 0 };
      const amount = units * price;
      let next;
      if (side === "buy") {
        if (amount > current.cash + 1e-6) return;
        next = {
          ...current,
          cash: Math.round((current.cash - amount) * 100) / 100,
          holdings: { ...current.holdings, [symbol]: { units: toNumber(holding.units) + units, cost: toNumber(holding.cost) + amount, lastPrice: price } },
        };
      } else {
        if (units > toNumber(holding.units)) return;
        const remaining = toNumber(holding.units) - units;
        const avg = toNumber(holding.units) > 0 ? toNumber(holding.cost) / toNumber(holding.units) : 0;
        const holdings = { ...current.holdings };
        if (remaining > 0) holdings[symbol] = { units: remaining, cost: avg * remaining, lastPrice: price };
        else delete holdings[symbol];
        next = { ...current, cash: Math.round((current.cash + amount) * 100) / 100, holdings };
      }
      next.trades = [...(current.trades || []), { id: Date.now().toString(36), symbol, side, units, price, date: new Date().toISOString() }].slice(-200);
      setBusy(true);
      try {
        await reward("trade", { label: `${side === "buy" ? "Bought" : "Sold"} ${units} ${symbol}`, extra: { practice: next } });
      } catch {
        toast.error("The trade couldn't be saved. Try again.");
      } finally {
        setBusy(false);
      }
    },
    [getProfile, reward]
  );

  const reset = async () => {
    if (!window.confirm("Reset your practice portfolio? Your holdings and trade history will be cleared.")) return;
    try {
      await updateProfile({ practice: null });
    } catch {
      toast.error("Couldn't reset the portfolio. Try again.");
    }
  };

  if (!practice) {
    // Start in the market of the share they came to buy, else their own currency's.
    const defaultMarket = wanted ? (assetFor(wanted).currency === "INR" ? "IN" : "US") : profile.currency === "INR" ? "IN" : "US";
    return <Setup onStart={start} busy={busy} defaultMarket={defaultMarket} />;
  }

  const currency = MARKETS[practice.market].currency;
  const m = (v) => formatMoney(v, currency);
  const history = (practice.history || []).map((h) => ({ year: formatDate(h.date, { day: "numeric", month: "short" }), value: h.value }));
  const wrongMarket = wanted && !universeFor(practice.market).some((a) => a.symbol === wanted);

  return (
    <div>
      <PageHeader
        title="Practice portfolio"
        description={`Pretend money, real prices. Started ${formatDate(practice.startedAt)} with ${m(practice.startCash)}.`}
        actions={
          <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset
          </button>
        }
      />

      {wrongMarket && (
        <Notice tone="info" className="mb-5">
          {wanted} trades in a different market from your practice portfolio ({MARKETS[practice.market].label}). Reset the portfolio to switch markets.
        </Notice>
      )}

      <section className="grain relative mb-6 overflow-hidden rounded-panel bg-ink text-paper" aria-label="Portfolio value">
        <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="text-[15px] text-ink-200">Portfolio value</p>
            <p className="numeral mt-2 text-[48px] sm:text-[60px]">{m(valuation.total)}</p>
            <p className="mt-3 flex items-center gap-2 text-[16px]">
              {valuation.returnPct >= 0 ? <ArrowUpRight className="h-5 w-5 text-note-bright" aria-hidden="true" /> : <ArrowDownRight className="h-5 w-5 text-rose-light" aria-hidden="true" />}
              <span className={cx("figures font-semibold", valuation.returnPct >= 0 ? "text-note-bright" : "text-rose-light")}>
                {valuation.returnPct >= 0 ? "+" : "−"}
                {Math.abs(valuation.returnPct).toFixed(2)}%
              </span>
              <span className="text-ink-200">since you started</span>
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-4 border-t border-white/10 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <dt className="text-[14px] text-ink-300">Cash</dt>
              <dd className="numeral mt-1 text-[20px]">{m(practice.cash)}</dd>
            </div>
            <div>
              <dt className="text-[14px] text-ink-300">Invested</dt>
              <dd className="numeral mt-1 text-[20px]">{m(valuation.invested)}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[14px] text-ink-300">The market ({practice.benchmark?.symbol}) since you started</dt>
              <dd className="numeral mt-1 text-[20px]">
                {valuation.benchPct === null ? "—" : `${valuation.benchPct >= 0 ? "+" : "−"}${Math.abs(valuation.benchPct).toFixed(2)}%`}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-6">
          <Panel className="overflow-hidden">
            <div className="p-6 pb-4">
              <PanelTitle title="Holdings" description={valuation.rows.length ? `${valuation.rows.length} ${valuation.rows.length === 1 ? "investment" : "investments"}` : undefined} />
            </div>
            {valuation.rows.length === 0 ? (
              <EmptyState icon={Wallet} title="Nothing bought yet">
                Pick a share or ETF and buy a few units. Tip: an index ETF like {MARKETS[practice.market].benchmark} spreads your money across many companies at once.
              </EmptyState>
            ) : (
              <>
              {/* Phones: one row per holding. Wider screens: the full table. */}
              <ul className="divide-y divide-ink-100 border-t border-ink-100 sm:hidden">
                {valuation.rows.map((r) => (
                  <li key={r.symbol} className="flex items-start justify-between gap-4 px-6 py-3.5">
                    <div className="min-w-0">
                      <p className="font-semibold">{r.symbol}</p>
                      <p className="truncate text-[14px] text-ink-500">{r.asset.name}</p>
                      <p className="figures mt-0.5 text-[14px] text-ink-500">
                        {r.units} × {formatMoney(r.price, currency, { decimals: 2 })}
                        {!r.live && " (last trade)"}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="figures text-[16px] font-semibold">{m(r.value)}</p>
                      <Change value={r.gainPct} />
                    </div>
                  </li>
                ))}
              </ul>
              <div className="hidden overflow-x-auto sm:block">
                <table className="figures w-full min-w-[560px] text-[15px]">
                  <thead>
                    <tr className="border-y border-ink-100 bg-ink-50 text-left text-[14px] text-ink-500">
                      <th scope="col" className="px-6 py-2.5 font-medium">Investment</th>
                      <th scope="col" className="py-2.5 text-right font-medium">Units</th>
                      <th scope="col" className="py-2.5 text-right font-medium">Price</th>
                      <th scope="col" className="py-2.5 text-right font-medium">Value</th>
                      <th scope="col" className="px-6 py-2.5 text-right font-medium">Gain</th>
                    </tr>
                  </thead>
                  <tbody>
                    {valuation.rows.map((r) => (
                      <tr key={r.symbol} className="border-b border-ink-100 last:border-0">
                        <td className="px-6 py-3">
                          <p className="font-semibold">{r.symbol}</p>
                          <p className="max-w-[14rem] truncate text-[14px] text-ink-500">{r.asset.name}</p>
                        </td>
                        <td className="py-3 text-right">{r.units}</td>
                        <td className="py-3 text-right">
                          {formatMoney(r.price, currency, { decimals: 2 })}
                          {!r.live && <span className="block text-[13px] text-ink-400">last trade</span>}
                        </td>
                        <td className="py-3 text-right font-semibold">{m(r.value)}</td>
                        <td className="px-6 py-3 text-right">
                          <Change value={r.gainPct} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              </>
            )}
          </Panel>

          {history.length >= 2 && (
            <Panel className="p-6">
              <PanelTitle title="Value over time" description="One snapshot for each day you visit." />
              <div className="mt-4">
                <GrowthChart data={history} currency={currency} height={240} series={[{ key: "value", name: "Portfolio value", color: "#16775A" }]} xLabel={(d) => d} fitToData />
              </div>
            </Panel>
          )}

          <Panel className="p-6">
            <PanelTitle title="Recent trades" />
            {(practice.trades || []).length === 0 ? (
              <p className="mt-3 text-[15px] text-ink-500">Your trades will appear here.</p>
            ) : (
              <ul className="mt-3 divide-y divide-ink-100">
                {[...practice.trades].reverse().slice(0, 8).map((t) => (
                  <li key={t.id} className="flex items-center justify-between gap-3 py-3 text-[15px]">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className={cx("tag shrink-0", t.side === "buy" ? "bg-note-tint text-note-dark" : "bg-rose-tint text-rose-dark")}>{t.side === "buy" ? "Bought" : "Sold"}</span>
                      <span className="figures truncate font-semibold">
                        {t.units} {t.symbol}
                      </span>
                    </span>
                    <span className="figures shrink-0 text-right">
                      <span className="block">{formatMoney(t.price, currency, { decimals: 2 })} each</span>
                      <span className="block text-[14px] text-ink-500">{formatDate(t.date, { day: "numeric", month: "short" })}</span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>

        <div className="space-y-6">
          <TradePanel practice={practice} prices={prices} onTrade={trade} initialSymbol={wanted} busy={busy} />
          <Notice tone="info">
            <span className="font-semibold">How prices work. </span>
            Trades use the most recent closing price, which may be a day old. Real trading also has fees and taxes that aren’t
            included here.
          </Notice>
          <Link to="/learn/diversification" className="panel flex items-start gap-3 p-5 hover:border-ink-200">
            <LineChart className="mt-0.5 h-5 w-5 shrink-0 text-lavender-dark" aria-hidden="true" />
            <span>
              <span className="block font-semibold">Before you pick shares</span>
              <span className="mt-0.5 block text-[15px] text-ink-600">Read the two-minute lesson on diversification.</span>
            </span>
          </Link>
          <p className="flex items-start gap-2 text-[14px] text-ink-500">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            For learning only. This isn’t a recommendation to buy or sell anything.
          </p>
        </div>
      </div>
    </div>
  );
}
