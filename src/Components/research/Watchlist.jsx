// The list beside the research page: your saved tickers, the featured ones,
// and a search across every US and Indian listing.

import { useState } from "react";
import { Globe2, Plus, Search, X } from "lucide-react";
import { assetFor } from "../../lib/assets";
import { searchSymbols } from "../../lib/market";
import { cx, Panel, Spinner } from "../../ui";
import { displayName, rememberName, titleCase } from "./names";

export default function Watchlist({ config, kind, selected, saved, onSelect, onAdd, onRemove, onFallbackAdd, adding }) {
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState({ q: "", loading: false, results: null, error: null });
  const q = query.trim().toLowerCase();
  const match = (a) => !q || a.symbol.toLowerCase().includes(q) || a.name.toLowerCase().includes(q) || displayName(a.symbol).toLowerCase().includes(q);

  const yours = saved.map((s) => assetFor(s, displayName(s))).filter(match);
  const us = config.list.filter((a) => a.exchange !== "BSE" && match(a));
  const india = config.list.filter((a) => a.exchange === "BSE" && match(a));
  const showingResults = search.results && search.q === query.trim();

  const runSearch = async () => {
    const text = query.trim();
    if (!text) return;
    setSearch({ q: text, loading: true, results: null, error: null });
    const data = await searchSymbols(text);
    if (data.error === "not_configured" || data.error === "unavailable" || data.error === "limit") {
      // No search service: fall back to asking the AI coach for the ticker.
      setSearch({ q: text, loading: false, results: null, error: null });
      onFallbackAdd(text).then((ok) => ok && setQuery(""));
      return;
    }
    setSearch({ q: text, loading: false, results: data.results || [], error: data.error });
  };

  const submit = (e) => {
    e.preventDefault();
    if (!q) return;
    // An exact ticker match opens straight away; anything else searches every market.
    const exact = [...yours, ...us, ...india].find((a) => a.symbol.toLowerCase() === q || a.symbol.replace(/\.BSE$/i, "").toLowerCase() === q);
    if (exact) {
      onSelect(exact.symbol);
      setQuery("");
      return;
    }
    runSearch();
  };

  const pickResult = async (r) => {
    rememberName(r.symbol, r.name);
    const ok = await onAdd(r.symbol);
    if (ok) {
      setQuery("");
      setSearch({ q: "", loading: false, results: null, error: null });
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
                  className={cx("flex w-full items-baseline gap-3 px-4 py-2 text-left transition-colors", active ? "bg-ink text-paper" : "hover:bg-ink-50")}
                >
                  <span className="figures min-w-[3.75rem] shrink-0 text-sm font-semibold">{a.symbol.replace(/\.BSE$/i, "")}</span>
                  <span className={cx("min-w-0 truncate text-sm", active ? "text-ink-200" : "text-ink-500", removable && "pr-6")}>{a.name}</span>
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
          Search for any {config.noun}
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
          <input
            id={`find-${kind}`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={kind === "etf" ? "Any fund, e.g. SCHD" : "Any company, e.g. Netflix"}
            className="field pl-9"
            autoComplete="off"
          />
        </div>
        {q && !showingResults && (
          <button type="submit" className="btn btn-secondary btn-sm mt-2 w-full" disabled={search.loading || adding}>
            {search.loading || adding ? <Spinner /> : <Globe2 className="h-4 w-4" aria-hidden="true" />}
            {search.loading ? "Searching…" : adding ? "Adding…" : `Search all markets for “${query.trim()}”`}
          </button>
        )}
      </form>
      <div className="scrollbar-thin max-h-[320px] overflow-y-auto lg:max-h-[calc(100vh-260px)]">
        {showingResults && (
          <div className="border-b border-ink-100 py-2" aria-live="polite">
            <p className="flex items-center justify-between px-4 pb-1 pt-2 text-[13px] font-semibold text-ink-400">
              Search results
              <button type="button" className="font-medium text-ink-500 hover:text-ink" onClick={() => setSearch({ q: "", loading: false, results: null, error: null })}>
                Clear
              </button>
            </p>
            {search.results.length === 0 ? (
              <p className="px-4 py-3 text-sm text-ink-500">Nothing found for “{search.q}”. Try the company name or its ticker.</p>
            ) : (
              <ul>
                {search.results.map((r) => (
                  <li key={r.symbol}>
                    <button type="button" onClick={() => pickResult(r)} disabled={adding} className="flex w-full items-center gap-3 px-4 py-2 text-left hover:bg-ink-50">
                      <span className="figures min-w-[3.75rem] shrink-0 text-sm font-semibold">{r.symbol.replace(/\.BSE$/i, "")}</span>
                      <span className="min-w-0 flex-1 truncate text-sm text-ink-600">{titleCase(r.name)}</span>
                      <span className="shrink-0 text-[12px] font-medium text-ink-400">{r.symbol.endsWith(".BSE") ? "India" : r.type === "etf" ? "Fund" : "US"}</span>
                      <Plus className="h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        {group("Your list", yours, true)}
        {group("United States", us)}
        {group("India", india)}
        {q && !yours.length && !us.length && !india.length && !showingResults && (
          <p className="px-4 py-6 text-sm text-ink-500">Not in the featured list. Press Enter to search every US and Indian listing.</p>
        )}
      </div>
    </Panel>
  );
}
