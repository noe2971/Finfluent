// Research: the shared page behind Stocks and ETFs.
// A watchlist on the left; on the right, the price history, what the numbers
// mean, a plain-English brief from the AI coach, and ideas worth studying.

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Bookmark, BookmarkCheck, ExternalLink, MessageCircle, RefreshCw, Search, Sparkles, TrendingUp, X } from "lucide-react";
import { toast } from "react-toastify";
import { db } from "../config/firebase";
import { useSession } from "../lib/session";
import { ask, aiErrorMessage } from "../lib/ai";
import { formatDate, formatMoney } from "../lib/format";
import { profileForAI } from "../lib/money";
import { ETFS, STOCKS, assetFor, dataSymbolFor, researchSite, researchUrl } from "../lib/assets";
import { getMarketData, MARKET_ERRORS, priceSummary } from "../lib/market";
import { AiText, Change, cx, EducationalNote, Notice, PageHeader, Panel, PanelTitle, Skeleton, Spinner } from "../ui";

const KINDS = {
  stock: {
    title: "Stocks",
    noun: "stock",
    plural: "stocks",
    list: STOCKS,
    savedField: "savedStocks",
    ideasField: "stockRecommendations",
    description: "A share is a small piece of one company. Pick a company to see how its price has moved and what drives it.",
    fallback: { USD: "AAPL", INR: "RELIANCE" },
  },
  etf: {
    title: "ETFs",
    noun: "ETF",
    plural: "ETFs",
    list: ETFS,
    savedField: "savedETFs",
    ideasField: "etfRecommendations",
    description: "An ETF is one fund that holds many investments at once. Pick a fund to see what it tracks and how it has moved.",
    fallback: { USD: "VOO", INR: "NIFTYBEES" },
  },
};

const BRIEF_VERSION = 2;
const TICKER = /^[A-Z0-9.-]{1,24}$/;

// ---------------------------------------------------------------- prompts

function briefPrompt(asset, kind) {
  const where = asset.exchange ? `, listed on ${asset.exchange}` : "";
  const sections =
    kind === "etf"
      ? `## What this fund holds
## What it costs (give the expense ratio if you know it, and say it is approximate)
## Who it tends to suit
## Risks to know
## Questions to ask before investing`
      : `## What the company does
## How it makes money
## What tends to move the share price
## Risks to know
## Questions to ask before investing`;
  return `Write a short, plain-English brief about ${asset.name} (${asset.symbol}${where}) for someone learning to invest.

Use these sections, each a "## " heading with one to three short bullet points:
${sections}

Keep it under 220 words. This is for learning: do not say whether to buy or sell, and do not predict the price.`;
}

function ideasPrompt(profile, currency, config) {
  const options = config.list.map((a) => `${a.symbol} (${a.name})`).join(", ");
  return `About me: ${profileForAI(profile, currency)}.

From this list, pick the 5 ${config.plural} most worth me studying, given my situation and interests: ${options}.

Reply with exactly 5 lines in the form "SYMBOL | why it is worth studying, in under 15 words". No other text. This is for learning, so do not call anything a buy.`;
}

function parseIdeas(text, symbols) {
  const seen = new Set();
  return String(text)
    .split("\n")
    .map((line) => line.match(/^[^A-Z0-9]*([A-Z0-9.-]+)\s*[|:–-]\s*(.+)$/))
    .filter((m) => m && symbols.has(m[1]) && !seen.has(m[1]) && seen.add(m[1]))
    .map((m) => ({ symbol: m[1], reason: m[2].replace(/\*+/g, "").trim() }))
    .slice(0, 5);
}

// ---------------------------------------------------------------- watchlist

function Watchlist({ config, kind, selected, saved, onSelect, onAdd, onRemove, adding }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const match = (a) => !q || a.symbol.toLowerCase().includes(q) || a.name.toLowerCase().includes(q);

  const yours = saved.map((s) => assetFor(s)).filter(match);
  const us = config.list.filter((a) => a.exchange !== "BSE" && match(a));
  const india = config.list.filter((a) => a.exchange === "BSE" && match(a));
  const nothing = q && !yours.length && !us.length && !india.length;

  const submit = (e) => {
    e.preventDefault();
    if (!q) return;
    const first = [...yours, ...us, ...india][0];
    if (first) {
      onSelect(first.symbol);
      setQuery("");
    } else {
      onAdd(query.trim()).then((ok) => ok && setQuery(""));
    }
  };

  const group = (title, assets, removable) =>
    assets.length > 0 && (
      <div className="py-2">
        <p className="px-4 pb-1 pt-2 text-[13px] font-semibold text-ink-400">{title}</p>
        <ul>
          {assets.map((a) => {
            const active = a.symbol === selected;
            return (
              <li key={`${title}-${a.symbol}`} className="group relative">
                <button
                  type="button"
                  onClick={() => onSelect(a.symbol)}
                  aria-current={active ? "true" : undefined}
                  className={cx(
                    "flex w-full items-baseline gap-3 px-4 py-2 text-left transition-colors",
                    active ? "bg-ink text-paper" : "hover:bg-ink-50"
                  )}
                >
                  <span className="figures min-w-[3.75rem] shrink-0 text-sm font-semibold">{a.symbol.replace(/\.BSE$/i, "")}</span>
                  <span className={cx("min-w-0 truncate text-sm", active ? "text-ink-200" : "text-ink-500", removable && "pr-6")}>
                    {a.custom ? a.blurb : a.name}
                  </span>
                </button>
                {removable && (
                  <button
                    type="button"
                    onClick={() => onRemove(a.symbol)}
                    aria-label={`Remove ${a.symbol} from your list`}
                    className={cx(
                      "absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-md opacity-0 transition-opacity focus:opacity-100 group-hover:opacity-100",
                      active ? "text-ink-200 hover:bg-ink-700" : "text-ink-400 hover:bg-ink-100 hover:text-ink"
                    )}
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    );

  return (
    <Panel className="overflow-hidden">
      <form onSubmit={submit} className="border-b border-ink-100 p-3">
        <label htmlFor={`find-${kind}`} className="sr-only">
          Search or add a {config.noun}
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
          <input
            id={`find-${kind}`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={kind === "etf" ? "Search or add, e.g. SCHD" : "Search or add, e.g. Netflix"}
            className="field pl-9"
            autoComplete="off"
          />
        </div>
        {nothing && (
          <button type="submit" className="btn btn-secondary btn-sm mt-2 w-full" disabled={adding}>
            {adding ? <Spinner /> : null}
            {adding ? "Looking it up…" : `Find and add “${query.trim()}”`}
          </button>
        )}
      </form>
      <div className="scrollbar-thin max-h-[300px] overflow-y-auto lg:max-h-[calc(100vh-220px)]">
        {group("Your list", yours, true)}
        {group("United States", us)}
        {group("India", india)}
        {nothing && !adding && (
          <p className="px-4 py-6 text-sm text-ink-500">
            Not in the list. Press Enter to look it up and add it to your list.
          </p>
        )}
      </div>
    </Panel>
  );
}

// ---------------------------------------------------------------- price

function PriceTooltip({ active, payload, currency }) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  return (
    <div className="rounded-control border border-ink-100 bg-white px-3 py-2 text-sm shadow-lift">
      <p className="text-ink-500">{formatDate(p.date, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</p>
      <p className="figures font-semibold">{formatMoney(p.close, currency, { decimals: 2 })}</p>
    </div>
  );
}

function PriceChart({ series, currency, up }) {
  const color = up ? "#16775A" : "#C0394F";
  const tick = (v) =>
    new Intl.NumberFormat(currency === "INR" ? "en-IN" : undefined, { maximumFractionDigits: v < 10 ? 2 : v < 1000 ? 1 : 0 }).format(v);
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
          <XAxis
            dataKey="date"
            tickFormatter={(d) => formatDate(d, { day: "numeric", month: "short" })}
            tick={{ fontSize: 12, fill: "#86839E" }}
            axisLine={false}
            tickLine={false}
            minTickGap={48}
          />
          <YAxis
            orientation="right"
            domain={["auto", "auto"]}
            tickFormatter={tick}
            tick={{ fontSize: 12, fill: "#86839E" }}
            axisLine={false}
            tickLine={false}
            width={60}
          />
          <Tooltip content={<PriceTooltip currency={currency} />} cursor={{ stroke: "#B4B2C5", strokeDasharray: "3 3" }} />
          <Area type="monotone" dataKey="close" stroke={color} strokeWidth={2} fill={`url(#fill-${up ? "up" : "down"})`} dot={false} activeDot={{ r: 4 }} animationDuration={700} />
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

function Readings({ summary, currency }) {
  const vol = summary.volatility;
  const calm = vol < 15 ? "calm" : vol < 30 ? "moderate" : vol < 45 ? "bumpy" : "very bumpy";
  return (
    <dl className="grid gap-px border-t border-ink-100 bg-ink-100 sm:grid-cols-2">
      <Reading label="Change over the period" value={<Change value={summary.periodChangePct} decimals={1} />}>
        How far the price has moved since {formatDate(summary.periodStart, { day: "numeric", month: "short" })}, about {summary.tradingDays} trading days.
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
        The lowest and highest closing prices. The dot is where today&rsquo;s price sits.
      </Reading>
      <Reading label="Volatility" value={`${Math.round(vol)}% a year`}>
        How widely the price tends to swing. This one is {calm}: broad index funds are usually around 15%, single companies 25–45%.
      </Reading>
      <Reading
        label="Biggest one-day move"
        value={
          <>
            <Change value={summary.biggestMove.pct} decimals={1} />
            <span className="ml-2 text-base font-normal text-ink-500">on {formatDate(summary.biggestMove.date, { day: "numeric", month: "short" })}</span>
          </>
        }
      >
        Big one-day moves usually follow news such as results, deals or interest-rate changes.
      </Reading>
    </dl>
  );
}

function PricePanel({ asset, kind, saved, onToggleSave }) {
  const [state, setState] = useState({ loading: true, data: null });

  useEffect(() => {
    let live = true;
    setState({ loading: true, data: null });
    getMarketData(dataSymbolFor(asset)).then((data) => live && setState({ loading: false, data }));
    return () => {
      live = false;
    };
  }, [asset]);

  const summary = useMemo(() => priceSummary(state.data?.series), [state.data]);
  const error = state.data?.error;
  const currency = asset.currency;

  return (
    <Panel className="overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4 p-6 sm:p-8">
        <div className="min-w-0 flex-[1_1_16rem]">
          <h2 className="text-[30px] leading-tight sm:text-[36px]">{asset.name}</h2>
          <p className="mt-1 text-[15px] text-ink-500">
            <span className="figures font-semibold text-ink-700">{asset.symbol.replace(/\.BSE$/i, "")}</span>
            {asset.exchange && ` on ${asset.exchange}`}. {asset.blurb}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button type="button" className="btn btn-secondary btn-sm whitespace-nowrap" onClick={onToggleSave} aria-pressed={saved}>
            {saved ? <BookmarkCheck className="h-4 w-4 text-note" aria-hidden="true" /> : <Bookmark className="h-4 w-4" aria-hidden="true" />}
            {saved ? "In your list" : "Add to your list"}
          </button>
          {!asset.custom && (
            <Link to={`/practice?symbol=${encodeURIComponent(asset.symbol)}`} className="btn btn-secondary btn-sm whitespace-nowrap" title="Buy it with pretend money in your practice portfolio">
              <TrendingUp className="h-4 w-4" aria-hidden="true" /> Practice buy
            </Link>
          )}
          <a href={researchUrl(asset, kind)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm whitespace-nowrap">
            {researchSite(asset)} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="px-6 sm:px-8">
        {state.loading ? (
          <div aria-label="Loading prices">
            <Skeleton className="h-10 w-48" />
            <Skeleton className="mt-3 h-4 w-40" />
            <Skeleton className="mb-8 mt-8 h-[220px] w-full" />
          </div>
        ) : summary ? (
          <>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <p className="numeral text-[44px]">{formatMoney(summary.price, currency, { decimals: 2 })}</p>
              <p className="figures text-[15px]">
                <Change value={summary.dayChangePct} />
                <span className="ml-1.5 text-ink-500">on the day</span>
              </p>
            </div>
            <p className="mt-2 text-sm text-ink-500">Closing price on {formatDate(summary.date)}. Prices update once a day.</p>
            <div className="-mx-2 mb-2 mt-6 sm:mx-0">
              <PriceChart series={state.data.series} currency={currency} up={summary.periodChangePct >= 0} />
            </div>
          </>
        ) : (
          <Notice tone={error === "limit" ? "warning" : "info"} className="mb-6">
            {MARKET_ERRORS[error] || MARKET_ERRORS.unavailable}{" "}
            {asset.custom && (error === "not_found" || error === "no_data") && "Check the ticker, or remove it from your list."}
          </Notice>
        )}
      </div>

      {summary && <Readings summary={summary} currency={currency} />}
    </Panel>
  );
}

// ---------------------------------------------------------------- AI brief

function Brief({ asset, kind, uid }) {
  const [state, setState] = useState({ loading: true, text: "", date: null, error: "" });
  const current = useRef(asset.symbol);

  const write = useCallback(async () => {
    const symbol = asset.symbol;
    setState((s) => ({ ...s, loading: true, error: "" }));
    try {
      const text = await ask(briefPrompt(asset, kind), { maxTokens: 700, temperature: 0.3 });
      const date = new Date();
      if (current.current === symbol) setState({ loading: false, text, date, error: "" });
      setDoc(doc(db, "investmentAnalysis", `${uid}_${symbol}`), { analysis: text, timestamp: date, version: BRIEF_VERSION }).catch(() => {});
    } catch (err) {
      if (current.current === symbol) setState({ loading: false, text: "", date: null, error: aiErrorMessage(err) });
    }
  }, [asset, kind, uid]);

  useEffect(() => {
    current.current = asset.symbol;
    let live = true;
    setState({ loading: true, text: "", date: null, error: "" });
    (async () => {
      try {
        const snap = await getDoc(doc(db, "investmentAnalysis", `${uid}_${asset.symbol}`));
        const d = snap.exists() ? snap.data() : null;
        // Briefs written before version 2 ended with a buy-or-not verdict; write a fresh one.
        if (d?.analysis && d.version === BRIEF_VERSION) {
          if (live) setState({ loading: false, text: d.analysis, date: d.timestamp, error: "" });
          return;
        }
      } catch {
        // Fall through and write one.
      }
      if (live) write();
    })();
    return () => {
      live = false;
    };
  }, [asset.symbol, uid, write]);

  const askLink = `/chatbot?q=${encodeURIComponent(
    kind === "etf" ? `Explain how the ${asset.name} ETF works, as if I'm new to investing.` : `Explain how ${asset.name} makes money, as if I'm new to investing.`
  )}`;

  return (
    <Panel className="p-6 sm:p-8">
      <PanelTitle
        title={`${asset.name} in plain English`}
        description={state.date ? `Written by the AI coach on ${formatDate(state.date)}` : "Written by the AI coach"}
        action={
          <button type="button" className="btn btn-ghost btn-sm" onClick={write} disabled={state.loading} aria-label="Rewrite this brief">
            <RefreshCw className={cx("h-4 w-4", state.loading && "animate-spin")} aria-hidden="true" />
            <span className="hidden sm:inline">Rewrite</span>
          </button>
        }
      />
      <div className="mt-5" aria-live="polite">
        {state.loading ? (
          <div className="space-y-3">
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="mt-5 h-5 w-1/4" />
            <Skeleton className="h-4 w-11/12" />
          </div>
        ) : state.error ? (
          <Notice
            tone="error"
            action={
              <button type="button" className="btn btn-secondary btn-sm" onClick={write}>
                Try again
              </button>
            }
          >
            {state.error}
          </Notice>
        ) : (
          <AiText>{state.text}</AiText>
        )}
      </div>
      <div className="mt-6 flex flex-col gap-4 border-t border-ink-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <EducationalNote className="max-w-md" />
        <Link to={askLink} className="btn btn-secondary btn-sm shrink-0">
          <MessageCircle className="h-4 w-4" aria-hidden="true" /> Ask a follow-up
        </Link>
      </div>
    </Panel>
  );
}

// ---------------------------------------------------------------- ideas

function Ideas({ config, profile, currency, updateProfile, onSelect, selected }) {
  const stored = profile[config.ideasField];
  // Older saves were lines of text with buy labels; only show the new format.
  const ideas = Array.isArray(stored) ? stored.filter((i) => i && typeof i === "object" && i.symbol) : [];
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const symbols = useMemo(() => new Set(config.list.map((a) => a.symbol)), [config.list]);

  const suggest = async () => {
    setLoading(true);
    setError("");
    try {
      const text = await ask(ideasPrompt(profile, currency, config), { maxTokens: 300, temperature: 0.5 });
      const next = parseIdeas(text, symbols);
      if (!next.length) throw new Error("parse");
      await updateProfile({ [config.ideasField]: next });
    } catch (err) {
      setError(err?.message === "parse" ? "The coach's answer didn't come back in the right shape. Try again." : aiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Panel className="p-6">
      <PanelTitle
        title="Worth studying"
        description={`${config.title} picked to match your profile and interests. A reading list, not a shopping list.`}
      />
      {ideas.length > 0 && (
        <ol className="mt-4 space-y-1">
          {ideas.map((idea) => {
            const asset = assetFor(idea.symbol);
            return (
              <li key={idea.symbol}>
                <button
                  type="button"
                  onClick={() => onSelect(idea.symbol)}
                  className={cx(
                    "-mx-2 w-[calc(100%+1rem)] rounded-control px-2 py-2 text-left transition-colors hover:bg-ink-50",
                    selected === idea.symbol && "bg-lavender-tint"
                  )}
                >
                  <span className="flex items-baseline gap-2">
                    <span className="figures text-sm font-semibold">{idea.symbol}</span>
                    <span className="truncate text-sm text-ink-500">{asset.name}</span>
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-ink-700">{idea.reason}</span>
                </button>
              </li>
            );
          })}
        </ol>
      )}
      {error && (
        <Notice tone="error" className="mt-4">
          {error}
        </Notice>
      )}
      <button type="button" className={cx("btn btn-sm mt-4 w-full", ideas.length ? "btn-ghost" : "btn-secondary")} onClick={suggest} disabled={loading}>
        {loading ? <Spinner /> : <Sparkles className="h-4 w-4" aria-hidden="true" />}
        {loading ? "Choosing…" : ideas.length ? "Suggest a new set" : `Suggest ${config.plural} for me`}
      </button>
    </Panel>
  );
}

// ---------------------------------------------------------------- page

export default function Research({ kind }) {
  const config = KINDS[kind];
  const { user, profile, updateProfile } = useSession();
  const currency = profile.currency || "USD";
  const [params, setParams] = useSearchParams();
  const [adding, setAdding] = useState(false);

  const saved = useMemo(
    () => (Array.isArray(profile[config.savedField]) ? profile[config.savedField].filter((s) => typeof s === "string" && TICKER.test(s)) : []),
    [profile, config.savedField]
  );

  const requested = (params.get("symbol") || "").toUpperCase();
  const selected = TICKER.test(requested) ? requested : config.fallback[currency] || config.fallback.USD;
  const asset = useMemo(() => assetFor(selected), [selected]);
  const isSaved = saved.includes(selected);

  const select = useCallback((symbol) => setParams({ symbol }, { replace: true }), [setParams]);

  const saveList = (list) => updateProfile({ [config.savedField]: list });

  const toggleSave = async () => {
    try {
      await saveList(isSaved ? saved.filter((s) => s !== selected) : [...saved, selected]);
    } catch {
      toast.error("Your list couldn't be saved. Try again.");
    }
  };

  const remove = async (symbol) => {
    try {
      await saveList(saved.filter((s) => s !== symbol));
      toast.success(`${symbol} removed from your list`);
    } catch {
      toast.error("Your list couldn't be saved. Try again.");
    }
  };

  const add = async (query) => {
    setAdding(true);
    try {
      // Something typed in capitals, like SCHD, is taken as a ticker; anything else is looked up.
      let symbol = query === query.toUpperCase() && TICKER.test(query) ? query : "";
      if (!symbol) {
        const reply = await ask(
          `What is the ${kind === "etf" ? "ETF" : "stock"} ticker symbol for "${query}"? Reply with only the ticker. Use the US ticker for US listings; for Indian listings reply with the BSE symbol followed by .BSE (for example TATAMOTORS.BSE). If you are not sure it exists, reply INVALID.`,
          { maxTokens: 12, temperature: 0 }
        );
        symbol = reply.toUpperCase().replace(/[^A-Z0-9.-]/g, "");
      }
      if (!symbol || symbol === "INVALID" || !TICKER.test(symbol)) {
        toast.info(`Couldn't find a ${config.noun} called “${query}”. Try its ticker symbol.`);
        return false;
      }
      if (!saved.includes(symbol)) await saveList([...saved, symbol]);
      select(symbol);
      return true;
    } catch (err) {
      toast.error(aiErrorMessage(err));
      return false;
    } finally {
      setAdding(false);
    }
  };

  return (
    <>
      <PageHeader title={config.title} description={config.description} />
      <div className="grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)] xl:gap-8">
        <aside className="lg:sticky lg:top-8">
          <Watchlist
            config={config}
            kind={kind}
            selected={selected}
            saved={saved}
            onSelect={select}
            onAdd={add}
            onRemove={remove}
            adding={adding}
          />
        </aside>
        <div className="min-w-0 space-y-6">
          <PricePanel asset={asset} kind={kind} saved={isSaved} onToggleSave={toggleSave} />
          <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
            {user && <Brief key={asset.symbol} asset={asset} kind={kind} uid={user.uid} />}
            <Ideas config={config} profile={profile} currency={currency} updateProfile={updateProfile} onSelect={select} selected={selected} />
          </div>
        </div>
      </div>
    </>
  );
}
