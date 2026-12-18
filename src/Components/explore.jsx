// Explore investments: every main way to invest, side by side for India and
// the US. A live price strip, a risk-and-reward map, a growth simulator with
// each option's worst year, and an expandable breakdown of each option.

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CartesianGrid, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis } from "recharts";
import { ArrowUpRight, BookOpen, Calculator, ChevronDown, LineChart } from "lucide-react";
import { useSession } from "../lib/session";
import { ASSET_CLASSES, COUNTRIES, LABEL_SPOTS, PROXIES, growthRate, worstYear } from "../lib/assetClasses";
import { formatMoney } from "../lib/format";
import { getQuote } from "../lib/market";
import { lessonBySlug } from "../lib/lessons";
import { toolBySlug } from "../lib/tools";
import { Change, cx, Notice, PageHeader, Panel, PanelTitle, Segmented } from "../ui";
import { Term } from "../ui/Term";

const RISK_WORDS = ["", "Very low", "Low", "Medium", "High", "Very high"];
const CHART_NAMES = { cash: "Cash", schemes: "Govt schemes", govbonds: "Govt bonds", corpbonds: "Company bonds", index: "Index funds", active: "Active funds", stocks: "Single stocks", global: "International", gold: "Gold", property: "Property" };
const RISK_COLORS = ["", "#16775A", "#2FA47F", "#8174E0", "#F0A230", "#C0394F"];

function RiskMeter({ level }) {
  return (
    <span className="inline-flex items-center gap-2" title={`${RISK_WORDS[level]} risk`}>
      <span className="flex gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className="h-2.5 w-2.5 rounded-[3px]" style={{ background: i <= level ? RISK_COLORS[level] : "#E5E4EC" }} />
        ))}
      </span>
      <span className="text-[13.5px] text-ink-600">{RISK_WORDS[level]}</span>
    </span>
  );
}

/* ---------------------------------------------------------- live strip */

function LiveStrip() {
  const [quotes, setQuotes] = useState({});
  useEffect(() => {
    let live = true;
    Promise.all(PROXIES.map((p) => getQuote(p.symbol).then((q) => [p.symbol, q]))).then((rows) => live && setQuotes(Object.fromEntries(rows)));
    return () => {
      live = false;
    };
  }, []);
  const ready = PROXIES.filter((p) => quotes[p.symbol] && !quotes[p.symbol].error);
  if (!ready.length) return null;
  return (
    <section aria-label="Live prices" className="mb-6">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-panel border border-ink-100 bg-ink-100 sm:grid-cols-3 xl:grid-cols-6">
        {ready.map((p) => {
          const q = quotes[p.symbol];
          return (
            <Link key={p.symbol} to={`/etfs?symbol=${p.symbol}`} className="group bg-white p-4 transition-colors hover:bg-ink-50">
              <p className="text-[13px] font-semibold text-ink-500">{p.label}</p>
              <p className="figures mt-1 text-[18px] font-semibold">{formatMoney(q.price, "USD", { decimals: 2 })}</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[13px]">
                <Change value={q.changePct} />
                <span className="figures text-ink-400">{p.symbol}</span>
              </p>
            </Link>
          );
        })}
      </div>
      <p className="mt-2 text-[13px] text-ink-500">Live prices of a US-listed fund for each kind of investment. Click one to research it.</p>
    </section>
  );
}

/* ---------------------------------------------------------- risk map */

function MapTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  return (
    <div className="max-w-[240px] rounded-control border border-ink-100 bg-white px-3 py-2 text-sm shadow-lift">
      <p className="font-semibold">{p.name}</p>
      <p className="mt-0.5 text-ink-600">
        About {p.ret}% a year, with typical yearly swings of about {p.swing}%.
      </p>
    </div>
  );
}

function RiskMap({ country }) {
  const points = ASSET_CLASSES.filter((a) => a.plot).map((a) => ({ id: a.id, name: CHART_NAMES[a.id] || a.short, ...a.plot[country], risk: a.risk }));
  const spots = LABEL_SPOTS[country];
  const Dot = ({ cx, cy, payload }) => {
    const [dx, dy, anchor] = spots[payload.id] || [10, 4, "start"];
    return (
      <g>
        <circle cx={cx} cy={cy} r={7} fill={RISK_COLORS[payload.risk]} stroke="#fff" strokeWidth={2} />
        <text x={cx + dx} y={cy + dy} textAnchor={anchor} fontSize={12} fontWeight={600} fill="#1F1A3D" style={{ paintOrder: "stroke", stroke: "#fff", strokeWidth: 3 }}>
          {payload.name}
        </text>
      </g>
    );
  };
  return (
    <Panel className="p-6">
      <PanelTitle title="Risk and reward" description="Higher returns have always come with bigger swings. Hover a dot for details." />
      <div className="mt-4 h-[340px]" role="img" aria-label={`Long-run return against yearly swings: ${points.map((p) => `${p.name} about ${p.ret}% a year, swings of ${p.swing}%`).join("; ")}`}>
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 16, right: 24, bottom: 24, left: 0 }}>
            <CartesianGrid stroke="#E5E4EC" />
            <XAxis type="number" dataKey="swing" domain={[0, 40]} tickFormatter={(v) => `${v}%`} tick={{ fontSize: 12, fill: "#86839E" }} label={{ value: "Typical yearly swing", position: "insideBottom", offset: -14, fontSize: 12.5, fill: "#5E5A7A" }} />
            <YAxis type="number" dataKey="ret" domain={[0, 14]} tickFormatter={(v) => `${v}%`} tick={{ fontSize: 12, fill: "#86839E" }} width={44} label={{ value: "Yearly return", angle: -90, position: "insideLeft", offset: 12, fontSize: 12.5, fill: "#5E5A7A" }} />
            <ZAxis range={[90, 90]} />
            <Tooltip content={<MapTooltip />} cursor={{ strokeDasharray: "3 3" }} />
            <Scatter data={points} shape={Dot} />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-3 text-[13.5px] leading-relaxed text-ink-500">
        Rough long-run figures for {country === "IN" ? "India" : "the US"}, before tax and fees. Government savings schemes sit with cash. Crypto and futures and options are off the chart: their swings are far too large to fit.
      </p>
    </Panel>
  );
}

/* ---------------------------------------------------------- simulator */

function Simulator({ country }) {
  const currency = country === "IN" ? "INR" : "USD";
  const [amount, setAmount] = useState(country === "IN" ? 100000 : 10000);
  const [years, setYears] = useState(10);
  useEffect(() => setAmount(country === "IN" ? 100000 : 10000), [country]);
  const inflation = country === "IN" ? 5 : 3;
  const max = country === "IN" ? 1000000 : 100000;
  const step = country === "IN" ? 10000 : 1000;

  const rows = useMemo(
    () =>
      ASSET_CLASSES.filter((a) => growthRate(a, country) !== null && a.id !== "stocks")
        .map((a) => {
          const r = growthRate(a, country);
          return { a, r, value: amount * (1 + r / 100) ** years, worst: worstYear(a, country) };
        })
        .sort((x, y) => y.value - x.value),
    [amount, years, country]
  );
  const top = rows[0]?.value || 1;
  const needed = amount * (1 + inflation / 100) ** years;

  return (
    <Panel className="p-6">
      <PanelTitle title="What could it grow to?" description="Each option at its rough long-run return. Real returns are never this smooth." />
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="flex items-baseline justify-between text-[14px] font-semibold">
            Invest
            <span className="figures text-ink">{formatMoney(amount, currency)}</span>
          </span>
          <input type="range" className="range mt-3" min={step} max={max} step={step} value={amount} onChange={(e) => setAmount(Number(e.target.value))} style={{ "--fill": `${((amount - step) / (max - step)) * 100}%` }} aria-label="Amount to invest" />
        </label>
        <label className="block">
          <span className="flex items-baseline justify-between text-[14px] font-semibold">
            For
            <span className="figures text-ink">{years} years</span>
          </span>
          <input type="range" className="range mt-3" min={1} max={30} value={years} onChange={(e) => setYears(Number(e.target.value))} style={{ "--fill": `${((years - 1) / 29) * 100}%` }} aria-label="Years invested" />
        </label>
      </div>
      <ul className="mt-6 space-y-3">
        {rows.map(({ a, r, value, worst }) => (
          <li key={a.id}>
            <div className="flex items-baseline justify-between gap-3 text-[14px]">
              <span className="font-semibold">
                {a.short} <span className="font-normal text-ink-500">at {r}%</span>
              </span>
              <span className="figures font-semibold">{formatMoney(value, currency, { compact: value >= 1e7 })}</span>
            </div>
            <div className="relative mt-1.5 h-2 rounded-full bg-ink-50">
              <span className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${(value / top) * 100}%`, background: RISK_COLORS[a.risk] }} />
              <span className="absolute -top-0.5 h-3 w-0.5 bg-ink" style={{ left: `${Math.min(100, (needed / top) * 100)}%` }} aria-hidden="true" />
            </div>
            {worst.pct < 0 && (
              <p className="mt-1 text-[12.5px] text-ink-500">
                Worst year: {worst.label}, down {Math.abs(worst.pct)}%, which would take {formatMoney((amount * Math.abs(worst.pct)) / 100, currency)} off your starting amount.
              </p>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-5 flex items-start gap-2 text-[13.5px] leading-relaxed text-ink-600">
        <span className="mt-1 h-3 w-0.5 shrink-0 bg-ink" aria-hidden="true" />
        <span>
          The black line is what you’d need just to keep up with {inflation}% <Term term="Inflation">inflation</Term>: {formatMoney(needed, currency)}. Anything left of it lost buying power.
        </span>
      </p>
    </Panel>
  );
}

/* ---------------------------------------------------------- the options */

function OptionRow({ a, country, open, onToggle }) {
  const lesson = a.lesson ? lessonBySlug(a.lesson) : null;
  const tool = a.tool ? toolBySlug(a.tool) : null;
  const research = a.research?.[country] || a.research?.US;
  return (
    <li className="panel overflow-hidden">
      <button type="button" onClick={onToggle} aria-expanded={open} className="grid w-full gap-x-6 gap-y-2 p-5 text-left transition-colors hover:bg-ink-50/50 sm:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_auto] sm:items-center sm:p-6">
        <span className="min-w-0">
          <span className="block font-display text-[21px] font-semibold leading-tight">{a.name}</span>
          <span className="mt-1 block text-[14.5px] leading-relaxed text-ink-600">{a.examples[country]}</span>
        </span>
        <span className="grid gap-1.5 text-[14px]">
          <RiskMeter level={a.risk} />
          <span className="text-ink-700">{a.typical[country]}</span>
        </span>
        <ChevronDown className={cx("hidden h-5 w-5 text-ink-400 transition-transform sm:block", open && "rotate-180")} aria-hidden="true" />
      </button>
      {open && (
        <div className="border-t border-ink-100 p-5 sm:p-6" style={{ animation: "fade-up .25s ease-out both" }}>
          <p className="max-w-prose text-[16.5px] leading-relaxed text-ink-800">{a.summary}</p>
          <dl className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2">
            <div>
              <dt className="text-[14px] font-semibold text-ink-500">How you make money</dt>
              <dd className="mt-1 text-[15px] leading-relaxed">{a.earn}</dd>
            </div>
            <div>
              <dt className="text-[14px] font-semibold text-ink-500">Good for</dt>
              <dd className="mt-1 text-[15px] leading-relaxed">{a.suits}</dd>
            </div>
            <div>
              <dt className="text-[14px] font-semibold text-ink-500">What can go wrong</dt>
              <dd className="mt-1">
                <ul className="space-y-1.5 text-[15px] leading-relaxed">
                  {a.risks.map((r) => (
                    <li key={r} className="flex gap-2">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose" aria-hidden="true" />
                      {r}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="text-[14px] font-semibold text-ink-500">Costs and tax in {country === "IN" ? "India" : "the US"}</dt>
              <dd className="mt-1 text-[15px] leading-relaxed">{a.cost[country]}</dd>
            </div>
            <div>
              <dt className="text-[14px] font-semibold text-ink-500">How to start</dt>
              <dd className="mt-1 text-[15px] leading-relaxed">{a.start[country]}</dd>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <dt className="text-[14px] font-semibold text-ink-500">Easy to sell?</dt>
                <dd className="mt-1 text-[15px]">{a.liquidity === "High" ? "Within days" : a.liquidity === "Medium" ? "Usually, at market price" : "Slow or locked in"}</dd>
              </div>
              <div>
                <dt className="text-[14px] font-semibold text-ink-500">To start</dt>
                <dd className="mt-1 text-[15px]">{a.minimum[country]}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[14px] font-semibold text-ink-500">Worst year on record</dt>
                <dd className="mt-1 text-[15px]">
                  {worstYear(a, country).pct < 0 ? (
                    <>
                      <span className="figures font-semibold text-rose">−{Math.abs(worstYear(a, country).pct)}%</span> {worstYear(a, country).label}
                    </>
                  ) : (
                    worstYear(a, country).label
                  )}
                </dd>
              </div>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">
            {lesson && (
              <Link to={`/learn/${lesson.slug}`} className="btn btn-secondary btn-sm">
                <BookOpen className="h-4 w-4" aria-hidden="true" /> Lesson: {lesson.title}
              </Link>
            )}
            {tool && (
              <Link to={`/tools/${tool.slug}`} className="btn btn-secondary btn-sm">
                <Calculator className="h-4 w-4" aria-hidden="true" /> {tool.name}
              </Link>
            )}
            {research && (
              <Link to={`/etfs?symbol=${research}`} className="btn btn-secondary btn-sm">
                <LineChart className="h-4 w-4" aria-hidden="true" /> Research {research}
              </Link>
            )}
            {a.page && (
              <Link to={a.page} className="btn btn-secondary btn-sm">
                <LineChart className="h-4 w-4" aria-hidden="true" /> Research a company
              </Link>
            )}
          </div>
        </div>
      )}
    </li>
  );
}

export default function Explore() {
  const { profile } = useSession();
  const [country, setCountry] = useState(profile.currency === "INR" ? "IN" : "US");
  const [open, setOpen] = useState("index");

  return (
    <>
      <PageHeader
        title="Explore investments"
        description="Every main way to invest, compared: what you earn, what can go wrong, what it costs and how to start, for India and the US."
        actions={<Segmented value={country} onChange={setCountry} options={COUNTRIES} label="Country" />}
      />
      <LiveStrip />
      <div className="grid items-start gap-6 xl:grid-cols-2">
        <RiskMap country={country} />
        <Simulator country={country} />
      </div>

      <section aria-labelledby="options-title" className="mt-10">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 id="options-title" className="text-[28px]">
            Every option, compared
          </h2>
          <p className="text-[14.5px] text-ink-500">From safest to riskiest. Open one for the details.</p>
        </div>
        <ul className="mt-5 space-y-3">
          {ASSET_CLASSES.map((a) => (
            <OptionRow key={a.id} a={a} country={country} open={open === a.id} onToggle={() => setOpen(open === a.id ? null : a.id)} />
          ))}
        </ul>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-2">
        <Link to="/learn/asset-allocation-and-rebalancing" className="panel group flex items-start gap-4 p-6 hover:border-ink-200">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lavender-tint text-lavender-dark">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            <span className="flex items-center gap-1 font-semibold group-hover:text-lavender-dark">
              How to mix them <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="mt-1 block text-[15px] leading-relaxed text-ink-600">The lesson on asset allocation shows how to combine these options for your goals and time horizon.</span>
          </span>
        </Link>
        <Link to="/practice" className="panel group flex items-start gap-4 p-6 hover:border-ink-200">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-note-tint text-note-dark">
            <LineChart className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            <span className="flex items-center gap-1 font-semibold group-hover:text-lavender-dark">
              Try it with pretend money <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="mt-1 block text-[15px] leading-relaxed text-ink-600">Build a practice portfolio from funds, gold and shares, and watch how the mix behaves with real prices.</span>
          </span>
        </Link>
      </section>

      <Notice tone="info" className="mt-8">
        These are rough historical figures for learning, rounded on purpose. They aren’t forecasts or advice, and tax rules change: check the current rules, or ask a SEBI-registered or fee-only adviser, before you decide.
      </Notice>
    </>
  );
}
