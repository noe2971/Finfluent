// Header and footer for the public pages (landing page, calculators,
// lessons and the personality quiz) that visitors see before signing in.

import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Mail, Menu, X } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { Logo } from "../ui/Guilloche";
import { cx } from "../ui";
import { TOOLS } from "../lib/tools";
import { LESSONS } from "../lib/lessons";

const FOOTER_TOOLS = ["sip-calculator", "income-tax-calculator", "emi-calculator", "fd-calculator", "ppf-calculator", "debt-payoff-calculator", "retirement-calculator", "budget-planner"];

const NAV = [
  { to: "/learn", label: "Lessons" },
  { to: "/tools", label: "Calculators" },
  { to: "/scams", label: "Spot the scam" },
  { to: "/glossary", label: "Glossary" },
  { to: "/personality", label: "Money personality" },
];

/** The site header. `tone="dark"` floats it over the landing page's hero. */
export function SiteHeader({ tone = "light" }) {
  const dark = tone === "dark";
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  const link = cx(
    "rounded-control px-3 py-2 text-[15px] font-medium transition-colors",
    dark ? "text-ink-200 hover:text-white" : "text-ink-600 hover:bg-ink-50 hover:text-ink"
  );

  return (
    <header className={cx("relative z-30", !dark && "border-b border-ink-100 bg-paper/85 backdrop-blur-md")}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8" aria-label="Main">
        <Link to="/" aria-label="Finfluent home" className="shrink-0">
          <Logo tone={dark ? "light" : "ink"} />
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) =>
            item.to.includes("#") ? (
              <Link key={item.to} to={item.to} className={link}>
                {item.label}
              </Link>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => cx(link, isActive && (dark ? "text-white" : "bg-ink-50 text-ink"))}
              >
                {item.label}
              </NavLink>
            )
          )}
        </div>
        <div className="flex items-center gap-2">
          <Link to="/login" className={cx("btn btn-sm hidden sm:inline-flex", dark ? "text-paper hover:bg-white/10" : "btn-ghost")}>
            Sign in
          </Link>
          <Link to="/login" state={{ mode: "signup" }} className={cx("btn btn-sm", dark ? "btn-glow" : "btn-money")}>
            Join free
          </Link>
          <button
            type="button"
            className={cx("btn btn-sm lg:hidden", dark ? "text-paper hover:bg-white/10" : "btn-ghost")}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="site-menu" className="absolute inset-x-3 top-full z-40 rounded-panel border border-ink-100 bg-white p-2 shadow-float lg:hidden">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} className="block rounded-control px-4 py-3 text-[16px] font-medium text-ink hover:bg-ink-50">
              {item.label}
            </Link>
          ))}
          <Link to="/login" className="block rounded-control px-4 py-3 text-[16px] font-medium text-ink hover:bg-ink-50 sm:hidden">
            Sign in
          </Link>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  const heading = "mb-3 text-[15px] font-semibold text-paper";
  const item = "text-[15px] text-ink-300 transition-colors hover:text-white";
  return (
    <footer className="bg-ink-950 text-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-ink-300">
            Free lessons, calculators and an AI coach that help anyone understand money.
          </p>
          <div className="mt-6 flex flex-col gap-2">
            <a href="mailto:noeljubychandy@gmail.com" className={cx(item, "inline-flex items-center gap-2")}>
              <Mail className="h-4 w-4" aria-hidden="true" /> noeljubychandy@gmail.com
            </a>
            <a href="https://instagram.com/finfluent29" target="_blank" rel="noopener noreferrer" className={cx(item, "inline-flex items-center gap-2")}>
              <FaInstagram className="h-4 w-4" aria-hidden="true" /> @finfluent29
            </a>
          </div>
        </div>
        <div>
          <p className={heading}>Calculators</p>
          <ul className="space-y-2">
            {FOOTER_TOOLS.map((slug) => TOOLS.find((t) => t.slug === slug)).filter(Boolean).map((t) => (
              <li key={t.slug}>
                <Link to={`/tools/${t.slug}`} className={item}>
                  {t.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/tools" className={cx(item, "font-semibold text-paper")}>
                All {TOOLS.length} calculators
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className={heading}>Lessons</p>
          <ul className="space-y-2">
            {LESSONS.slice(0, 8).map((l) => (
              <li key={l.slug}>
                <Link to={`/learn/${l.slug}`} className={item}>
                  {l.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/learn" className={cx(item, "font-semibold text-paper")}>
                All lessons
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className={heading}>Finfluent</p>
          <ul className="space-y-2">
            <li>
              <Link to="/personality" className={item}>
                Money personality quiz
              </Link>
            </li>
            <li>
              <Link to="/scams" className={item}>
                Spot the scam
              </Link>
            </li>
            <li>
              <Link to="/glossary" className={item}>
                Money glossary
              </Link>
            </li>
            <li>
              <Link to="/#story" className={item}>
                Our story
              </Link>
            </li>
            <li>
              <Link to="/#faq" className={item}>
                Questions
              </Link>
            </li>
            <li>
              <Link to="/login" state={{ mode: "signup" }} className={item}>
                Create a free account
              </Link>
            </li>
            <li>
              <Link to="/login" className={item}>
                Sign in
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-[14px] text-ink-300 sm:flex-row sm:justify-between sm:px-8">
          <p>© {year} Finfluent</p>
          <p className="max-w-xl sm:text-right">Finfluent is an educational service. Nothing here is personal financial advice.</p>
        </div>
      </div>
    </footer>
  );
}

/** A public page with the light header and the footer. */
export function PublicPage({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
