// The command menu (Ctrl/⌘ K): jump to any page, calculator or lesson, or
// start a common action, from anywhere in the app.

import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Award, BookA, BookOpen, CalendarCheck, Compass, CornerDownLeft, Fingerprint, GraduationCap, HeartPulse, Layers, LayoutDashboard, LineChart, MessageCircle, PiggyBank, Plus, Scale, Search, ShieldAlert, Target, TrendingUp, UserRound, Wallet } from "lucide-react";
import { TOOLS } from "../lib/tools";
import { COURSE } from "../lib/lessons";
import { TOOL_ICONS } from "./icons";
import { cx } from "../ui";

const COMMANDS = [
  { group: "Actions", label: "Log an expense", to: "/finances?add=1", icon: Plus, keywords: "spend add expense track" },
  { group: "Actions", label: "Create a savings goal", to: "/goals?new=1", icon: Target, keywords: "save target new goal" },
  { group: "Actions", label: "Answer today's question", to: "/dashboard#daily", icon: CalendarCheck, keywords: "daily quiz streak xp" },
  { group: "Actions", label: "Ask the AI coach", to: "/chatbot", icon: MessageCircle, keywords: "chat help question ai" },
  { group: "Actions", label: "Make a practice trade", to: "/practice", icon: TrendingUp, keywords: "buy sell stock paper trading" },
  { group: "Pages", label: "Overview", to: "/dashboard", icon: LayoutDashboard, keywords: "home dashboard" },
  { group: "Pages", label: "Budget", to: "/finances", icon: Wallet, keywords: "expenses spending money" },
  { group: "Pages", label: "Savings goals", to: "/goals", icon: PiggyBank, keywords: "save" },
  { group: "Pages", label: "Action plan", to: "/health", icon: HeartPulse, keywords: "health score plan" },
  { group: "Pages", label: "Lessons", to: "/lessons", icon: GraduationCap, keywords: "learn course" },
  { group: "Pages", label: "Calculators", to: "/tools", icon: BookOpen, keywords: "tools calculator" },
  { group: "Pages", label: "Achievements", to: "/achievements", icon: Award, keywords: "xp level badges certificates streak" },
  { group: "Pages", label: "Money personality", to: "/personality", icon: Fingerprint, keywords: "quiz type" },
  { group: "Pages", label: "Explore investments", to: "/explore", icon: Compass, keywords: "asset classes compare bonds gold crypto reits fd ppf mutual funds" },
  { group: "Pages", label: "Practice portfolio", to: "/practice", icon: TrendingUp, keywords: "paper trading invest" },
  { group: "Pages", label: "Stocks", to: "/livestocks", icon: LineChart, keywords: "shares research" },
  { group: "Pages", label: "ETFs", to: "/etfs", icon: Layers, keywords: "index funds research" },
  { group: "Pages", label: "Net worth", to: "/net-worth", icon: Scale, keywords: "assets debts own owe wealth" },
  { group: "Pages", label: "Spot the scam", to: "/scams", icon: ShieldAlert, keywords: "fraud upi otp safety quiz" },
  { group: "Pages", label: "Glossary", to: "/glossary", icon: BookA, keywords: "words terms meaning definition" },
  { group: "Pages", label: "Profile", to: "/profile", icon: UserRound, keywords: "account settings currency" },
  ...TOOLS.map((t) => ({ group: "Calculators", label: t.name, to: `/tools/${t.slug}`, icon: TOOL_ICONS[t.slug] ?? BookOpen, keywords: t.short })),
  ...COURSE.map((l) => ({ group: "Lessons", label: l.title, to: `/learn/${l.slug}`, icon: GraduationCap, keywords: `${l.level} lesson` })),
];

const GROUP_ORDER = ["Actions", "Pages", "Calculators", "Lessons"];

function rank(command, q) {
  if (!q) return command.group === "Lessons" ? -1 : 1;
  const label = command.label.toLowerCase();
  if (label.startsWith(q)) return 3;
  if (label.split(/\s+/).some((w) => w.startsWith(q))) return 2;
  if (label.includes(q) || (command.keywords || "").toLowerCase().includes(q)) return 1;
  return -1;
}

export function CommandPalette({ open, onClose }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef(null);
  const list = useRef(null);
  const restore = useRef(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const scored = COMMANDS.map((c) => ({ c, r: rank(c, q) })).filter((x) => x.r >= 0);
    scored.sort((a, b) => GROUP_ORDER.indexOf(a.c.group) - GROUP_ORDER.indexOf(b.c.group) || b.r - a.r);
    return scored.map((x) => x.c).slice(0, q ? 30 : 40);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    restore.current = document.activeElement;
    setQuery("");
    setActive(0);
    const t = setTimeout(() => input.current?.focus(), 10);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
      restore.current?.focus?.();
    };
  }, [open]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    list.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!open) return null;

  const go = (command) => {
    onClose();
    navigate(command.to);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "Tab") {
      e.preventDefault();
    }
  };

  let lastGroup = null;
  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[10vh]" role="dialog" aria-modal="true" aria-label="Search Finfluent">
      <button type="button" className="absolute inset-0 bg-ink-950/50 backdrop-blur-[2px]" aria-label="Close search" tabIndex={-1} onClick={onClose} />
      <div className="relative w-full max-w-xl overflow-hidden rounded-panel bg-white shadow-float" style={{ animation: "fade-up .18s ease-out both" }}>
        <div className="flex items-center gap-3 border-b border-ink-100 px-4">
          <Search className="h-5 w-5 shrink-0 text-ink-400" aria-hidden="true" />
          <input
            ref={input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search pages, calculators and lessons"
            className="h-14 w-full bg-transparent text-[16px] text-ink outline-none placeholder:text-ink-400"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-results"
            aria-activedescendant={results[active] ? `command-${active}` : undefined}
            aria-autocomplete="list"
          />
          <kbd className="hidden shrink-0 rounded border border-ink-200 px-1.5 py-0.5 text-[12px] text-ink-500 sm:block">Esc</kbd>
        </div>
        <ul ref={list} id="command-results" role="listbox" className="scrollbar-thin max-h-[min(60vh,440px)] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-8 text-center text-[15px] text-ink-500">Nothing matches “{query}”.</li>}
          {results.map((c, i) => {
            const heading = c.group !== lastGroup ? c.group : null;
            lastGroup = c.group;
            const Icon = c.icon;
            return (
              <li key={`${c.group}-${c.to}`} role="presentation">
                {heading && <p className="px-3 pb-1 pt-3 text-[13px] font-semibold text-ink-500">{heading}</p>}
                <button
                  type="button"
                  id={`command-${i}`}
                  data-index={i}
                  role="option"
                  aria-selected={i === active}
                  tabIndex={-1}
                  onMouseMove={() => setActive(i)}
                  onClick={() => go(c)}
                  className={cx("flex w-full items-center gap-3 rounded-control px-3 py-2.5 text-left text-[15px]", i === active ? "bg-lavender-tint text-ink" : "text-ink-700")}
                >
                  <Icon className={cx("h-[18px] w-[18px] shrink-0", i === active ? "text-lavender-dark" : "text-ink-400")} aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate">{c.label}</span>
                  {i === active && <CornerDownLeft className="h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-4 border-t border-ink-100 bg-ink-50 px-4 py-2 text-[13px] text-ink-500">
          <span>
            <kbd className="font-sans">↑</kbd> <kbd className="font-sans">↓</kbd> to move
          </span>
          <span>
            <kbd className="font-sans">Enter</kbd> to open
          </span>
        </div>
      </div>
    </div>
  );
}

/** Opens the menu on Ctrl/⌘ K. */
export function useCommandShortcut(setOpen) {
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [setOpen]);
}
