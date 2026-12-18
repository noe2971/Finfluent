// The signed-in app frame: navigation on the left (a drawer on phones),
// the current page on the right.

import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  Compass,
  Award,
  Calculator,
  Fingerprint,
  Flame,
  GraduationCap,
  HeartPulse,
  LayoutDashboard,
  Layers,
  LineChart,
  LogOut,
  Menu,
  MessageCircle,
  MoreHorizontal,
  PiggyBank,
  Scale,
  Search,
  ShieldAlert,
  TrendingUp,
  Wallet,
  X,
} from "lucide-react";
import { useSession } from "../lib/session";
import { profileCompleteness } from "../lib/money";
import { levelInfo, streak as streakOf, totalXp } from "../lib/progress";
import { Logo } from "../ui/Guilloche";
import { cx } from "../ui";
import { CommandPalette, useCommandShortcut } from "./command";

const NAV = [
  {
    items: [
      { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
      { to: "/achievements", label: "Achievements", icon: Award },
    ],
  },
  {
    heading: "Your money",
    items: [
      { to: "/finances", label: "Budget", icon: Wallet },
      { to: "/goals", label: "Savings goals", icon: PiggyBank },
      { to: "/net-worth", label: "Net worth", icon: Scale },
      { to: "/health", label: "Action plan", icon: HeartPulse },
    ],
  },
  {
    heading: "Learn",
    items: [
      { to: "/lessons", label: "Lessons", icon: GraduationCap },
      { to: "/chatbot", label: "AI coach", icon: MessageCircle },
      { to: "/tools", label: "Calculators", icon: Calculator },
      { to: "/personality", label: "Money personality", icon: Fingerprint },
      { to: "/scams", label: "Spot the scam", icon: ShieldAlert },
    ],
  },
  {
    heading: "Invest",
    items: [
      { to: "/explore", label: "Explore investments", icon: Compass },
      { to: "/practice", label: "Practice portfolio", icon: TrendingUp },
      { to: "/livestocks", label: "Stocks", icon: LineChart },
      { to: "/etfs", label: "ETFs", icon: Layers },
    ],
  },
];

const TABS = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/finances", label: "Budget", icon: Wallet },
  { to: "/lessons", label: "Learn", icon: GraduationCap },
  { to: "/chatbot", label: "Coach", icon: MessageCircle },
];

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/** Level, XP and streak at a glance; opens Achievements. */
function XpCard({ onNavigate }) {
  const { profile } = useSession();
  const xp = totalXp(profile);
  const info = levelInfo(xp);
  const s = streakOf(profile);
  return (
    <Link
      to="/achievements"
      onClick={onNavigate}
      className="mx-3 mb-4 block rounded-panel border border-white/10 bg-white/[0.04] p-3 transition-colors hover:bg-white/[0.07]"
      aria-label={`Level ${info.level}, ${info.title}, ${xp} XP, ${s.current}-day streak. Open achievements.`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-2.5">
          <span className="numeral grid h-8 w-8 place-items-center rounded-full bg-marigold text-[15px] text-ink-950">{info.level}</span>
          <span className="leading-tight">
            <span className="block text-[14.5px] font-semibold text-white">{info.title}</span>
            <span className="figures block text-[13px] text-ink-300">
              {info.next ? `${xp.toLocaleString()} of ${info.next.min.toLocaleString()} XP` : `${xp.toLocaleString()} XP`}
            </span>
          </span>
        </span>
        <span className={cx("flex items-center gap-1 text-[14px] font-semibold", s.current ? "text-marigold-light" : "text-ink-300")} title={`Best streak: ${s.best} days`}>
          <Flame className="h-4 w-4" style={s.activeToday ? { animation: "flame 1.6s ease-in-out infinite" } : undefined} aria-hidden="true" />
          <span className="figures">{s.current}</span>
        </span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10" title={info.next ? `${info.toNext} XP to ${info.next.title}` : "Top level reached"}>
        <div className="h-full rounded-full bg-gradient-to-r from-marigold to-marigold-light" style={{ width: `${info.progress * 100}%` }} />
      </div>
    </Link>
  );
}

function Initials({ name, photo }) {
  if (photo) return <img src={photo} alt="" className="h-9 w-9 shrink-0 rounded-full object-cover" />;
  const letters = (name || "?")
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lavender text-sm font-semibold text-white">
      {letters}
    </span>
  );
}

function Navigation({ onNavigate, onSearch }) {
  const { user, profile, signOut } = useSession();
  const navigate = useNavigate();
  const name = profile.name || user?.displayName || user?.email?.split("@")[0] || "Your profile";
  const complete = profileCompleteness(profile);

  const handleSignOut = async () => {
    await signOut();
    navigate("/", { replace: true });
  };

  return (
    <div className="flex h-full flex-col">
      <div className="px-6 pb-4 pt-5">
        <NavLink to="/dashboard" onClick={onNavigate} aria-label="Finfluent overview">
          <Logo tone="light" />
        </NavLink>
      </div>
      <button
        type="button"
        onClick={() => {
          onNavigate?.();
          onSearch?.();
        }}
        className="mx-3 mb-2.5 flex items-center gap-2.5 rounded-control border border-white/10 px-3 py-[7px] text-left text-[14.5px] text-ink-300 transition-colors hover:border-white/20 hover:text-white"
      >
        <Search className="h-4 w-4" aria-hidden="true" />
        <span className="flex-1">Search</span>
        <kbd className="rounded border border-white/15 px-1.5 text-[12px] font-sans text-ink-300">{isMac ? "⌘K" : "Ctrl K"}</kbd>
      </button>
      <XpCard onNavigate={onNavigate} />

      <nav className="scrollbar-thin flex-1 space-y-3.5 overflow-y-auto px-3 pb-1" aria-label="Main">
        {NAV.map((group, i) => (
          <div key={i}>
            {group.heading && <p className="mb-1 px-3 text-[13px] font-medium text-ink-300">{group.heading}</p>}
            <ul className="space-y-0.5">
              {group.items.map(({ to, label, icon: Icon }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      cx(
                        "group relative flex items-center gap-3 rounded-control px-3 py-[6px] text-[15px] font-medium transition-colors",
                        isActive ? "bg-white/10 text-white" : "text-ink-200 hover:bg-white/5 hover:text-white"
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={cx(
                            "absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-note-light transition-opacity",
                            isActive ? "opacity-100" : "opacity-0"
                          )}
                          aria-hidden="true"
                        />
                        <Icon className={cx("h-[18px] w-[18px]", isActive ? "text-note-light" : "text-ink-300 group-hover:text-ink-200")} aria-hidden="true" />
                        {label}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="flex items-center gap-1 border-t border-white/10 p-3">
        <NavLink
          to="/profile"
          onClick={onNavigate}
          className={({ isActive }) =>
            cx("flex min-w-0 flex-1 items-center gap-3 rounded-control px-3 py-2 transition-colors", isActive ? "bg-white/10" : "hover:bg-white/5")
          }
        >
          <Initials name={profile.name || user?.displayName} photo={profile.profilePhoto} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[15px] font-medium text-white">{name}</span>
            <span className="block text-[13px] text-ink-300">
              {complete < 100 ? `Profile ${complete}% complete` : "View profile"}
            </span>
          </span>
        </NavLink>
        <button
          type="button"
          onClick={handleSignOut}
          title="Sign out"
          aria-label="Sign out"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-control text-ink-300 transition-colors hover:bg-white/5 hover:text-white"
        >
          <LogOut className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function BottomTabs({ onMore, moreOpen }) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-100 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
      aria-label="Quick links"
    >
      <ul className="grid h-16 grid-cols-5">
        {TABS.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                cx("flex h-full flex-col items-center justify-center gap-1 text-[12px] font-medium", isActive ? "text-ink" : "text-ink-500")
              }
            >
              {({ isActive }) => (
                <>
                  <span className={cx("grid h-7 w-12 place-items-center rounded-full transition-colors", isActive && "bg-lavender-tint")}>
                    <Icon className={cx("h-5 w-5", isActive ? "text-lavender-dark" : "text-ink-400")} aria-hidden="true" />
                  </span>
                  {label}
                </>
              )}
            </NavLink>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={onMore}
            aria-expanded={moreOpen}
            className="flex h-full w-full flex-col items-center justify-center gap-1 text-[12px] font-medium text-ink-500"
          >
            <span className="grid h-7 w-12 place-items-center rounded-full">
              <MoreHorizontal className="h-5 w-5 text-ink-400" aria-hidden="true" />
            </span>
            More
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default function AppShell({ children }) {
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  useCommandShortcut(setSearching);
  const location = useLocation();
  const closeButton = useRef(null);
  const mainRef = useRef(null);

  // Close the phone drawer on navigation. (ScrollManager handles scrolling.)
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="min-h-screen bg-paper">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-control focus:bg-white focus:px-4 focus:py-2 focus:shadow-lift">
        Skip to content
      </a>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 bg-ink lg:block">
        <Navigation onSearch={() => setSearching(true)} />
      </aside>

      {/* Phone top bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-ink-100 bg-paper/90 px-4 py-3 backdrop-blur lg:hidden">
        <Link to="/dashboard" aria-label="Finfluent overview">
          <Logo />
        </Link>
        <div className="flex items-center gap-1">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSearching(true)} aria-label="Search">
            <Search className="h-5 w-5" />
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Phone drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className="absolute inset-0 bg-ink/40" aria-label="Close menu" tabIndex={-1} onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-[min(18rem,85vw)] bg-ink shadow-float">
            <button
              ref={closeButton}
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-6 rounded-control p-2 text-ink-200 hover:bg-white/10 hover:text-white"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
            <Navigation onNavigate={() => setOpen(false)} onSearch={() => setSearching(true)} />
          </aside>
        </div>
      )}

      <main id="main" ref={mainRef} className="pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0 lg:pl-64">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 lg:px-10 lg:py-12">{children}</div>
      </main>

      <BottomTabs onMore={() => setOpen(true)} moreOpen={open} />
      <CommandPalette open={searching} onClose={() => setSearching(false)} />
    </div>
  );
}
