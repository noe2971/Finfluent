// Research: the shared page behind Stocks and ETFs.
// A watchlist that can find any US or Indian listing on the left; on the
// right, the live price and history, then tabs for the key numbers, the full
// financial breakdown, what analysts say, and the news, with a plain-English
// brief from the AI coach that explains the real figures.

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { MessageCircle, RefreshCw, Sparkles } from "lucide-react";
import { toast } from "react-toastify";
import { db } from "../config/firebase";
import { useSession } from "../lib/session";
import { ask, aiErrorMessage } from "../lib/ai";
import { formatDate } from "../lib/format";
import { profileForAI } from "../lib/money";
import { ETFS, STOCKS, assetFor, dataSymbolFor } from "../lib/assets";
import { getCompany } from "../lib/market";
import { factsForAI } from "../lib/metrics";
import { AiText, cx, EducationalNote, Notice, PageHeader, Panel, PanelTitle, Skeleton, Spinner } from "../ui";
import Watchlist from "./research/Watchlist";
import PriceSection from "./research/Price";
import useQuote from "./research/useQuote";
import { Financials, KeyStats } from "./research/Breakdown";
import Street from "./research/Street";
import News from "./research/News";
import { displayName, rememberName } from "./research/names";

const KINDS = {
  stock: {
    title: "Stocks",
    noun: "stock",
    plural: "stocks",
    list: STOCKS,
    savedField: "savedStocks",
    ideasField: "stockRecommendations",
    description: "A share is a small piece of one company. Search any US or Indian company to see its live price, its numbers explained, what analysts say and the latest news.",
    fallback: { USD: "AAPL", INR: "RELIANCE" },
  },
  etf: {
    title: "ETFs",
    noun: "ETF",
    plural: "ETFs",
    list: ETFS,
    savedField: "savedETFs",
    ideasField: "etfRecommendations",
    description: "An ETF is one fund that holds many investments at once. Search any fund to see what it tracks, what it costs and how it has moved.",
    fallback: { USD: "VOO", INR: "NIFTYBEES" },
  },
};

const BRIEF_VERSION = 3;
const TICKER = /^[A-Z0-9.-]{1,24}$/;

// ---------------------------------------------------------------- prompts

function briefPrompt(asset, kind, facts) {
  const where = asset.exchange ? `, listed on ${asset.exchange}` : "";
  const data = facts ? `\n\nLatest figures (use them, and explain what they mean in plain words): ${facts}.` : "";
  const sections =
    kind === "etf"
      ? `## What this fund holds
## What it costs (give the expense ratio if you know it, and say it is approximate)
## Who it tends to suit
## Risks to know
## Questions to ask before investing`
      : `## What the company does
## How it makes money
## What the numbers say (use the latest figures if given; explain each one simply)
## What tends to move the share price
## Risks to know
## Questions to ask before investing`;
  return `Write a short, plain-English brief about ${asset.name} (${asset.symbol}${where}) for someone learning to invest.

Use these sections, each a "## " heading with one to three short bullet points:
${sections}

Keep it under 260 words. This is for learning: do not say whether to buy or sell, do not call it cheap or expensive, and do not predict the price.${data}`;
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

// ---------------------------------------------------------------- AI brief

function Brief({ asset, kind, uid, facts, ready }) {
  const [state, setState] = useState({ loading: true, text: "", date: null, error: "" });
  const current = useRef(asset.symbol);
  const factsRef = useRef(facts);
  factsRef.current = facts;

  const write = useCallback(async () => {
    const symbol = asset.symbol;
    setState((s) => ({ ...s, loading: true, error: "" }));
    try {
      const text = await ask(briefPrompt(asset, kind, factsRef.current), { maxTokens: 800, temperature: 0.3 });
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
    // Wait for the company figures, so a new brief can explain them.
    if (!ready) return;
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
  }, [asset.symbol, uid, write, ready]);

  const askLink = `/chatbot?q=${encodeURIComponent(
    kind === "etf" ? `Explain how the ${asset.name} ETF works, as if I'm new to investing.` : `Explain how ${asset.name} makes money and what its key numbers mean, as if I'm new to investing.`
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

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "financials", label: "Financials" },
  { id: "analysts", label: "Analysts" },
  { id: "news", label: "News" },
];

function Tabs({ tabs, value, onChange }) {
  const refs = useRef({});
  const onKey = (e, i) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = tabs[(i + dir + tabs.length) % tabs.length];
    onChange(next.id);
    refs.current[next.id]?.focus();
  };
  return (
    <div role="tablist" aria-label="Research sections" className="scrollbar-none -mx-1 flex gap-1 overflow-x-auto border-b border-ink-100 px-1">
      {tabs.map((t, i) => {
        const selected = t.id === value;
        return (
          <button
            key={t.id}
            ref={(el) => (refs.current[t.id] = el)}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={selected}
            aria-controls={`panel-${t.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={cx(
              "-mb-px shrink-0 border-b-2 px-4 py-3 text-[15px] font-semibold transition-colors",
              selected ? "border-ink text-ink" : "border-transparent text-ink-500 hover:text-ink"
            )}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

/** Company profile and ratios for the selected listing. */
function useCompany(dataSymbol) {
  const [state, setState] = useState({ symbol: null, data: null });
  useEffect(() => {
    let live = true;
    setState({ symbol: dataSymbol, data: null });
    getCompany(dataSymbol).then((data) => {
      if (!live) return;
      if (data?.profile?.name) rememberName(dataSymbol, data.profile.name);
      setState({ symbol: dataSymbol, data });
    });
    return () => {
      live = false;
    };
  }, [dataSymbol]);
  return { company: state.symbol === dataSymbol ? state.data : null, loading: state.symbol !== dataSymbol || !state.data };
}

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
  const asset = useMemo(() => assetFor(selected, displayName(selected)), [selected]);
  const dataSymbol = dataSymbolFor(asset);
  const isSaved = saved.includes(selected);

  const { company, loading: companyLoading } = useCompany(dataSymbol);
  const quote = useQuote(dataSymbol);
  const liveQuote = quote && !quote.error ? quote : null;
  const facts = useMemo(() => factsForAI(company && !company.error ? company : null, liveQuote, asset.currency), [company, liveQuote, asset.currency]);

  const isFund = kind === "etf" || !!asset.tracks;
  const tabs = isFund ? TABS.filter((t) => t.id === "overview" || t.id === "news") : TABS;
  const tab = tabs.some((t) => t.id === params.get("tab")) ? params.get("tab") : "overview";

  const select = useCallback((symbol) => setParams({ symbol }, { replace: true }), [setParams]);
  const setTab = (id) => setParams(id === "overview" ? { symbol: selected } : { symbol: selected, tab: id }, { replace: true });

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
      toast.success(`${symbol.replace(/\.BSE$/i, "")} removed from your list`);
    } catch {
      toast.error("Your list couldn't be saved. Try again.");
    }
  };

  /** Add a ticker found by search, and open it. */
  const addSymbol = async (symbol) => {
    if (!TICKER.test(symbol)) return false;
    setAdding(true);
    try {
      if (!saved.includes(symbol)) await saveList([...saved, symbol]);
      select(symbol);
      return true;
    } catch {
      toast.error("Your list couldn't be saved. Try again.");
      return false;
    } finally {
      setAdding(false);
    }
  };

  /** Without a search service, ask the AI coach for the ticker instead. */
  const addByName = async (query) => {
    setAdding(true);
    try {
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
      <div className="grid items-start gap-6 lg:grid-cols-[270px_minmax(0,1fr)] xl:gap-8">
        <aside className="space-y-6 lg:sticky lg:top-8">
          <Watchlist
            config={config}
            kind={kind}
            selected={selected}
            saved={saved}
            onSelect={select}
            onAdd={addSymbol}
            onFallbackAdd={addByName}
            onRemove={remove}
            adding={adding}
          />
          <div className="hidden lg:block">
            <Ideas config={config} profile={profile} currency={currency} updateProfile={updateProfile} onSelect={select} selected={selected} />
          </div>
        </aside>
        <div className="min-w-0 space-y-6">
          <PriceSection key={dataSymbol} asset={asset} kind={kind} company={company && !company.error ? company : null} quote={quote} saved={isSaved} onToggleSave={toggleSave} />
          <Tabs tabs={tabs} value={tab} onChange={setTab} />
          <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="space-y-6">
            {tab === "overview" && (
              <>
                <KeyStats asset={asset} company={company && !company.error ? company : null} error={company?.error} quote={liveQuote} loading={companyLoading} />
                {user && <Brief key={asset.symbol} asset={asset} kind={kind} uid={user.uid} facts={facts} ready={!companyLoading} />}
                {!isFund && company && !company.error && (
                  <p className="text-[14.5px] text-ink-500">
                    See every ratio explained in{" "}
                    <button type="button" className="font-semibold text-lavender-dark hover:text-ink" onClick={() => setTab("financials")}>
                      Financials
                    </button>
                    , and what professional analysts think in{" "}
                    <button type="button" className="font-semibold text-lavender-dark hover:text-ink" onClick={() => setTab("analysts")}>
                      Analysts
                    </button>
                    .
                  </p>
                )}
              </>
            )}
            {tab === "financials" && <Financials asset={asset} company={company} loading={companyLoading} />}
            {tab === "analysts" && <Street asset={asset} company={company} loading={companyLoading} onSelect={select} />}
            {tab === "news" && <News asset={asset} />}
          </div>
          <div className="lg:hidden">
            <Ideas config={config} profile={profile} currency={currency} updateProfile={updateProfile} onSelect={select} selected={selected} />
          </div>
          <Notice tone="info">
            Everything here is for learning. It isn’t a recommendation to buy or sell, and past prices don’t tell you future ones. <Link to="/learn/valuing-a-company" className="font-semibold underline underline-offset-2">Learn how to read these numbers</Link>.
          </Notice>
        </div>
      </div>
    </>
  );
}
