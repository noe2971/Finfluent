// Recent headlines about a company, newest first, linking to the source.

import { useEffect, useState } from "react";
import { ExternalLink, Newspaper } from "lucide-react";
import { getNews, MARKET_ERRORS } from "../../lib/market";
import { EmptyState, Notice, Panel, PanelTitle, Skeleton } from "../../ui";

function ago(time) {
  if (!time) return "";
  const mins = Math.round((Date.now() - time) / 60000);
  if (mins < 60) return `${Math.max(1, mins)} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`;
  return new Date(time).toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

export default function News({ asset }) {
  const dataSymbol = asset.dataSymbol || asset.symbol;
  const [state, setState] = useState({ loading: true, data: null });

  useEffect(() => {
    let live = true;
    setState({ loading: true, data: null });
    getNews(dataSymbol).then((data) => live && setState({ loading: false, data }));
    return () => {
      live = false;
    };
  }, [dataSymbol]);

  if (state.loading) {
    return (
      <Panel className="space-y-5 p-6">
        {[0, 1, 2, 3].map((i) => (
          <div key={i}>
            <Skeleton className="h-4 w-24" />
            <Skeleton className="mt-2 h-5 w-5/6" />
            <Skeleton className="mt-2 h-4 w-full" />
          </div>
        ))}
      </Panel>
    );
  }

  const { data } = state;
  if (data?.error) return <Notice tone={data.error === "limit" ? "warning" : "info"}>{MARKET_ERRORS[data.error] || "The news couldn't be loaded. Try again in a minute."}</Notice>;
  const items = data?.items || [];

  return (
    <Panel className="p-6">
      <PanelTitle title="In the news" description="Headlines from the last three weeks. Finfluent doesn’t write or check them." />
      {items.length === 0 ? (
        <EmptyState icon={Newspaper} title="No recent headlines">
          {asset.currency === "INR" ? "News for Indian listings isn’t in the free data feed yet." : "Nothing has been reported about this listing lately."}
        </EmptyState>
      ) : (
        <ul className="mt-4 divide-y divide-ink-100">
          {items.map((n) => (
            <li key={n.url} className="py-4">
              <p className="text-[13px] text-ink-500">
                {n.source}
                {n.time ? `, ${ago(n.time)}` : ""}
              </p>
              <a href={n.url} target="_blank" rel="noopener noreferrer" className="group mt-1 inline-flex items-start gap-1.5 text-[16.5px] font-semibold leading-snug text-ink hover:text-lavender-dark">
                {n.title}
                <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0 text-ink-300 group-hover:text-lavender-dark" aria-hidden="true" />
              </a>
              {n.summary && <p className="mt-1.5 line-clamp-2 max-w-prose text-[14.5px] leading-relaxed text-ink-600">{n.summary}</p>}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-[13.5px] leading-relaxed text-ink-500">
        News explains why a price moved, after the fact. Reacting to every headline is one of the most common ways people lose money in markets.
      </p>
    </Panel>
  );
}
