// A tour of the signed-in app, using real screens from a sample account.
// Replaces the old walkthrough video, which showed a previous version.

import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Calculator, GraduationCap, LayoutDashboard, MessageCircle, Scale, Wallet } from "lucide-react";
import { cx } from "../../ui";

const STOPS = [
  { id: "dashboard", icon: LayoutDashboard, title: "Your month at a glance", body: "What’s left to spend, a daily question and your money health score, the moment you sign in.", path: "dashboard" },
  { id: "budget", icon: Wallet, title: "Track spending in seconds", body: "Log a purchase in two taps and see where the month went.", path: "finances" },
  { id: "lessons", icon: GraduationCap, title: "Learn in five-minute bites", body: "Short lessons and quizzes in three tracks, with a certificate for each one.", path: "lessons" },
  { id: "coach", icon: MessageCircle, title: "Ask the AI coach", body: "Plain answers that know your budget, in more than 50 languages.", path: "chatbot" },
  { id: "calculators", icon: Calculator, title: "Run the numbers", body: "Twelve calculators, from SIPs to old versus new tax regime.", path: "tools/income-tax-calculator" },
  { id: "networth", icon: Scale, title: "Watch your net worth", body: "What you own minus what you owe, saved each month so you can see the trend.", path: "net-worth" },
  { id: "practice", icon: BarChart3, title: "Practise investing", body: "₹1 lakh of pretend money at real market prices. Mistakes cost nothing.", path: "practice" },
];

export default function Tour() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const stop = STOPS[active];

  // On phones the tabs scroll sideways: keep the chosen one in view.
  const choose = (i, focus = false) => {
    setActive(i);
    const tab = tabs.current[i];
    if (focus) tab?.focus();
    const strip = tab?.parentElement;
    if (tab && strip && strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: tab.offsetLeft - 20, behavior: "smooth" });
  };

  const onKey = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    choose((active + step + STOPS.length) % STOPS.length, true);
  };

  return (
    <section id="how" className="grain relative scroll-mt-8 overflow-hidden bg-ink text-paper">
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-3xl">
          <h2 className="text-[38px] font-bold leading-[1.05] tracking-[-0.02em] text-paper sm:text-[52px]">Inside the app</h2>
          <p className="mt-4 max-w-prose text-[18px] leading-relaxed text-ink-200">Real screens from a sample account. Everything here is free.</p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-12">
          <div role="tablist" aria-label="Parts of the app" aria-orientation="vertical" onKeyDown={onKey} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
            {STOPS.map((s, i) => {
              const selected = i === active;
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  ref={(el) => (tabs.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`tour-tab-${s.id}`}
                  aria-selected={selected}
                  aria-controls="tour-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => choose(i)}
                  className={cx(
                    "group relative flex shrink-0 items-start gap-3.5 rounded-control px-4 py-3 text-left transition-colors lg:py-3.5",
                    selected ? "bg-white/10" : "hover:bg-white/5"
                  )}
                >
                  <span className={cx("absolute inset-y-3 left-0 hidden w-[3px] rounded-full lg:block", selected ? "bg-note-bright" : "bg-transparent")} aria-hidden="true" />
                  <Icon className={cx("mt-0.5 h-5 w-5 shrink-0", selected ? "text-note-bright" : "text-ink-300 group-hover:text-ink-200")} aria-hidden="true" />
                  <span>
                    <span className={cx("block whitespace-nowrap text-[16px] font-semibold lg:whitespace-normal", selected ? "text-paper" : "text-ink-200")}>{s.title}</span>
                    <span className={cx("mt-1 hidden text-[14.5px] leading-relaxed text-ink-300", selected && "lg:block")}>{s.body}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div id="tour-panel" role="tabpanel" aria-labelledby={`tour-tab-${stop.id}`} className="min-w-0">
            <p className="mb-4 text-[16px] leading-relaxed text-ink-200 lg:hidden">{stop.body}</p>
            <figure className="overflow-hidden rounded-[14px] border border-white/15 bg-ink-950 shadow-note">
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </span>
                <span className="figures mx-auto truncate rounded-md bg-white/10 px-3 py-1 text-[13px] text-ink-200">finfluent.tech/{stop.path}</span>
                <span className="w-[42px]" aria-hidden="true" />
              </div>
              <div className="relative aspect-[16/10] bg-paper">
                {STOPS.map((s, i) => (
                  <img
                    key={s.id}
                    src={`/tour/${s.id}.jpg`}
                    alt={i === active ? `${s.title}: the ${s.path.split("/")[0]} screen in Finfluent` : ""}
                    aria-hidden={i !== active}
                    width="1440"
                    height="900"
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className={cx("absolute inset-0 h-full w-full object-cover object-left-top transition-opacity duration-300", i === active ? "opacity-100" : "opacity-0")}
                  />
                ))}
              </div>
            </figure>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/login" state={{ mode: "signup" }} className="btn btn-glow">
                Create your free account <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <span className="text-[15px] text-ink-300">Takes a minute. No card needed.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
