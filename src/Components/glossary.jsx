// Money words in plain English, set like a dictionary: a large letter for
// each section, searchable, and every term linkable as /glossary#slug.

import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Search, X } from "lucide-react";
import { GLOSSARY } from "../lib/glossary";
import { toolBySlug } from "../lib/tools";
import { lessonBySlug } from "../lib/lessons";
import { usePageMeta } from "../lib/meta";
import { useSession } from "../lib/session";
import { cx } from "../ui";

const PAGE_NAMES = { "/scams": "Spot the scam", "/net-worth": "Net worth tracker", "/practice": "Practice portfolio", "/personality": "Money personality quiz" };

function related(entry) {
  if (entry.tool) {
    const t = toolBySlug(entry.tool);
    if (t) return { to: `/tools/${t.slug}`, label: t.name };
  }
  if (entry.lesson) {
    const l = lessonBySlug(entry.lesson);
    if (l) return { to: `/learn/${l.slug}`, label: `Lesson: ${l.title}` };
  }
  if (entry.page) return { to: entry.page, label: PAGE_NAMES[entry.page] ?? "Open" };
  return null;
}

export default function Glossary() {
  const { user } = useSession();
  const { hash } = useLocation();
  const [query, setQuery] = useState("");
  usePageMeta({
    title: "Money glossary: finance terms in plain English",
    description: "SIP, NAV, XIRR, expense ratio, 80C, repo rate and 45 more money words explained in a sentence or two, with calculators to try each idea.",
    path: "/glossary",
  });

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOSSARY;
    return GLOSSARY.filter((g) => g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q));
  }, [query]);

  const groups = useMemo(() => {
    const map = new Map();
    list.forEach((g) => {
      const letter = g.term[0].toUpperCase();
      map.set(letter, [...(map.get(letter) ?? []), g]);
    });
    return [...map.entries()];
  }, [list]);

  const letters = useMemo(() => [...new Set(GLOSSARY.map((g) => g.term[0].toUpperCase()))], []);
  const active = hash ? decodeURIComponent(hash.slice(1)) : null;

  // Clear the search when following a link to a term, so the term is on the page.
  useEffect(() => {
    if (active) setQuery("");
  }, [active]);

  return (
    <div className={cx("mx-auto max-w-5xl", !user && "px-5 py-10 sm:px-8 lg:py-14")}>
      <header className="max-w-3xl">
        <h1 className="text-[40px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[52px]">Money words, in plain English</h1>
        <p className="mt-3 text-[18px] leading-relaxed text-ink-600">
          {GLOSSARY.length} terms you’ll meet in banking, investing and tax, each explained in a sentence or two, with a calculator or lesson to try the idea.
        </p>
      </header>

      <div className="sticky top-0 z-10 mt-8 border-b border-ink-100 bg-paper/90 py-3 backdrop-blur-md">
        <label className="relative block max-w-md">
          <span className="sr-only">Search the glossary</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search, e.g. SIP or inflation"
            className="field pl-10 pr-10"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-ink-500 hover:bg-ink-50" aria-label="Clear search">
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </label>
        {!query && (
          <nav aria-label="Jump to letter" className="mt-3 flex flex-wrap gap-1">
            {letters.map((l) => (
              <a key={l} href={`#letter-${l}`} className="numeral grid h-8 min-w-8 place-items-center rounded-md px-1.5 text-[15px] text-ink-600 hover:bg-ink hover:text-paper">
                {l}
              </a>
            ))}
          </nav>
        )}
      </div>

      {groups.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-[18px] font-semibold">No terms match “{query}”.</p>
          <p className="mt-2 text-ink-600">
            Try a shorter word, or{" "}
            <Link to={user ? `/chatbot?q=${encodeURIComponent(`What does ${query} mean?`)}` : "/login"} className="font-semibold text-lavender-dark underline underline-offset-2">
              ask the AI coach
            </Link>
            .
          </p>
        </div>
      ) : (
        <div className="mt-4">
          {groups.map(([letter, entries]) => (
            <section key={letter} id={`letter-${letter}`} className="grid scroll-mt-40 gap-x-10 border-b border-ink-100 py-8 last:border-0 md:grid-cols-[96px_1fr]">
              <h2 className="font-display text-[56px] font-bold leading-none text-ink-200 md:text-[72px]" aria-label={`Letter ${letter}`}>
                {letter}
              </h2>
              <dl className="mt-2 divide-y divide-ink-100 md:mt-0">
                {entries.map((g) => {
                  const link = related(g);
                  return (
                    <div key={g.slug} id={g.slug} className={cx("scroll-mt-40 rounded-control py-5 transition-colors first:pt-1", active === g.slug && "-mx-4 bg-marigold-tint px-4 first:pt-5")}>
                      <dt className="text-[21px] font-semibold text-ink">
                        <a href={`#${g.slug}`} className="hover:underline hover:underline-offset-4">
                          {g.term}
                        </a>
                      </dt>
                      <dd className="mt-1.5 max-w-prose text-[16.5px] leading-relaxed text-ink-700">{g.definition}</dd>
                      {link && (
                        <dd className="mt-2.5">
                          <Link to={link.to} className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-note-dark hover:underline hover:underline-offset-4">
                            {link.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </dd>
                      )}
                    </div>
                  );
                })}
              </dl>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
