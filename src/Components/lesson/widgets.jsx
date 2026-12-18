// Small interactive models that sit inside lessons: move a slider and see
// what happens. Each takes the reader's currency and a few starting values
// from the lesson. The maths is deliberately simple and the copy says so.

import { useMemo, useState } from "react";
import { Area, AreaChart, CartesianGrid, Line, LineChart, ReferenceDot, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { doublingTime, emergencyFund, goalPlan, loan, sip } from "../../lib/calc";
import { formatMoney } from "../../lib/format";
import { cx, Segmented } from "../../ui";

/* ---------------------------------------------------------- building blocks */

const INR = (c) => c === "INR";

function Slider({ label, value, min, max, step = 1, onChange, show }) {
  const fill = `${((value - min) / (max - min)) * 100}%`;
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3 text-[14px] font-semibold text-ink-700">
        {label}
        <span className="figures text-[15px] text-ink">{show ? show(value) : value}</span>
      </span>
      <input type="range" className="range mt-2.5" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} style={{ "--fill": fill }} aria-label={label} />
    </label>
  );
}

function Stat({ label, value, tone, note }) {
  return (
    <div className="min-w-0">
      <p className="text-[13.5px] font-semibold text-ink-500">{label}</p>
      <p className={cx("figures mt-0.5 text-[22px] font-semibold leading-tight", tone === "good" && "text-note", tone === "bad" && "text-rose", tone === "lav" && "text-lavender-dark")}>{value}</p>
      {note && <p className="mt-0.5 text-[13px] text-ink-500">{note}</p>}
    </div>
  );
}

function Frame({ title, children, note }) {
  return (
    <figure className="my-7 rounded-panel border border-lavender/30 bg-white p-5 shadow-[0_1px_0_rgba(31,26,61,0.04)] sm:p-6">
      <figcaption className="flex items-center gap-2 text-[15px] font-semibold text-lavender-dark">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-lavender-tint text-[12px]" aria-hidden="true">
          ▶
        </span>
        Try it: {title}
      </figcaption>
      <div className="mt-4">{children}</div>
      {note && <p className="mt-4 text-[13px] leading-relaxed text-ink-500">{note}</p>}
    </figure>
  );
}

const Grid = ({ children, cols = 2 }) => <div className={cx("grid gap-5", cols === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>{children}</div>;
const Stats = ({ children }) => <div className="mt-5 grid grid-cols-2 gap-4 rounded-control bg-ink-50/70 p-4 sm:grid-cols-3">{children}</div>;

const money = (c, opts) => (v) => formatMoney(v, c, opts);
const pct = (d = 0) => (v) => `${Number(v).toFixed(d)}%`;
const yrs = (v) => `${v} ${v === 1 ? "year" : "years"}`;
const axisMoney = (c) => (v) => formatMoney(v, c, { compact: true });
const tick = { fontSize: 12, fill: "#86839E" };

function Bar({ value, max, color = "#8174E0", label }) {
  return (
    <div>
      {label && <p className="mb-1 flex justify-between text-[13.5px] text-ink-600">{label}</p>}
      <div className="h-3 rounded-full bg-ink-50">
        <div className="h-full rounded-full transition-[width] duration-300" style={{ width: `${Math.max(1, Math.min(100, (value / max) * 100))}%`, background: color }} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- compounding */

function Compound({ currency, start, monthly, rate = 10, years = 20 }) {
  const [s, setS] = useState(start ?? (INR(currency) ? 50000 : 1000));
  const [m, setM] = useState(monthly ?? (INR(currency) ? 5000 : 200));
  const [r, setR] = useState(rate);
  const [y, setY] = useState(years);
  const res = useMemo(() => sip({ monthly: m, rate: r, years: y, initial: s }), [s, m, r, y]);
  const data = res.series.map((p) => ({ year: p.year, put: Math.round(p.invested), growth: Math.round(p.value - p.invested) }));
  const big = INR(currency);
  return (
    <Frame title="watch money compound" note="Assumes the same return every year and money added at the start of each month. Real returns jump around.">
      <Grid>
        <Slider label="Start with" value={s} min={0} max={big ? 1000000 : 20000} step={big ? 10000 : 500} onChange={setS} show={money(currency)} />
        <Slider label="Add each month" value={m} min={0} max={big ? 50000 : 2000} step={big ? 500 : 25} onChange={setM} show={money(currency)} />
        <Slider label="Yearly return" value={r} min={0} max={15} step={0.5} onChange={setR} show={pct(1)} />
        <Slider label="Years" value={y} min={1} max={40} onChange={setY} show={yrs} />
      </Grid>
      <Stats>
        <Stat label="You'd have" value={formatMoney(res.value, currency, { compact: res.value >= 1e7 })} tone="lav" />
        <Stat label="You put in" value={formatMoney(res.invested, currency, { compact: res.invested >= 1e7 })} />
        <Stat label="Growth on top" value={formatMoney(res.gains, currency, { compact: res.gains >= 1e7 })} tone="good" note={res.value > 0 ? `${Math.round((res.gains / res.value) * 100)}% of the total` : undefined} />
      </Stats>
      <div className="mt-5 h-[200px]" role="img" aria-label={`After ${y} years: ${formatMoney(res.invested, currency)} put in and ${formatMoney(res.gains, currency)} of growth.`}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#EEEDF3" vertical={false} />
            <XAxis dataKey="year" tick={tick} tickLine={false} axisLine={false} />
            <YAxis tickFormatter={axisMoney(currency)} tick={tick} tickLine={false} axisLine={false} width={56} />
            <Tooltip formatter={(v, k) => [formatMoney(v, currency), k === "put" ? "Put in" : "Growth"]} labelFormatter={(l) => `Year ${l}`} />
            <Area type="monotone" dataKey="put" stackId="1" stroke="#86839E" fill="#E5E4EC" />
            <Area type="monotone" dataKey="growth" stackId="1" stroke="#16775A" fill="#16775A" fillOpacity={0.25} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Frame>
  );
}

function Rule72() {
  const [r, setR] = useState(8);
  const d = doublingTime(r);
  const times = Math.floor(40 / d.exact);
  return (
    <Frame title="the Rule of 72" note="The rule is a shortcut: divide 72 by the yearly rate. It's close for rates between about 4% and 15%.">
      <Slider label="Yearly return" value={r} min={1} max={20} step={0.5} onChange={setR} show={pct(1)} />
      <Stats>
        <Stat label="72 ÷ rate" value={`${d.rule72.toFixed(1)} years`} tone="lav" />
        <Stat label="Exact doubling time" value={`${d.exact.toFixed(1)} years`} />
        <Stat label="Doublings in 40 years" value={`${times}×, so ${2 ** times}x the money`} tone="good" />
      </Stats>
    </Frame>
  );
}

function Inflation({ currency, rate }) {
  const big = INR(currency);
  const [amt, setAmt] = useState(big ? 100000 : 1000);
  const [r, setR] = useState(rate ?? (big ? 5 : 3));
  const [y, setY] = useState(10);
  const buys = amt / (1 + r / 100) ** y;
  const need = amt * (1 + r / 100) ** y;
  return (
    <Frame title="what inflation does to cash" note="Uses one steady inflation rate. Prices of things you buy most, like rent, school fees or healthcare, can rise faster.">
      <Grid cols={3}>
        <Slider label="Amount today" value={amt} min={big ? 10000 : 100} max={big ? 1000000 : 10000} step={big ? 10000 : 100} onChange={setAmt} show={money(currency)} />
        <Slider label="Inflation a year" value={r} min={1} max={10} step={0.5} onChange={setR} show={pct(1)} />
        <Slider label="Years" value={y} min={1} max={30} onChange={setY} show={yrs} />
      </Grid>
      <Stats>
        <Stat label="Cash under the mattress buys" value={formatMoney(buys, currency)} tone="bad" note="in today's prices" />
        <Stat label="Lost buying power" value={`${Math.round((1 - buys / amt) * 100)}%`} tone="bad" />
        <Stat label="Needed then to buy the same" value={formatMoney(need, currency)} />
      </Stats>
    </Frame>
  );
}

function RealReturn() {
  const [n, setN] = useState(7);
  const [inf, setInf] = useState(5);
  const [tax, setTax] = useState(30);
  const afterTax = n * (1 - tax / 100);
  const real = ((1 + afterTax / 100) / (1 + inf / 100) - 1) * 100;
  return (
    <Frame title="your real return" note="Real return = what you earn after tax, minus inflation (worked out exactly, not just subtracted).">
      <Grid cols={3}>
        <Slider label="Interest or return" value={n} min={0} max={15} step={0.25} onChange={setN} show={pct(2)} />
        <Slider label="Inflation" value={inf} min={0} max={10} step={0.25} onChange={setInf} show={pct(2)} />
        <Slider label="Your tax rate" value={tax} min={0} max={40} step={1} onChange={setTax} show={pct(0)} />
      </Grid>
      <Stats>
        <Stat label="Before tax" value={pct(2)(n)} />
        <Stat label="After tax" value={pct(2)(afterTax)} />
        <Stat label="After tax and inflation" value={pct(2)(real)} tone={real < 0 ? "bad" : "good"} note={real < 0 ? "You're losing buying power" : "You're growing buying power"} />
      </Stats>
    </Frame>
  );
}

function Fees({ currency }) {
  const big = INR(currency);
  const [m, setM] = useState(big ? 10000 : 300);
  const [y, setY] = useState(25);
  const [low, setLow] = useState(0.2);
  const [high, setHigh] = useState(1.5);
  const r = 10;
  const a = sip({ monthly: m, rate: r - low, years: y }).value;
  const b = sip({ monthly: m, rate: r - high, years: y }).value;
  return (
    <Frame title="what fees cost you" note={`Both funds earn ${r}% a year before fees; only the yearly fee (expense ratio) differs.`}>
      <Grid>
        <Slider label="Invest each month" value={m} min={big ? 1000 : 50} max={big ? 100000 : 3000} step={big ? 1000 : 50} onChange={setM} show={money(currency)} />
        <Slider label="Years" value={y} min={5} max={40} onChange={setY} show={yrs} />
        <Slider label="Low-cost fund fee" value={low} min={0} max={1} step={0.05} onChange={setLow} show={pct(2)} />
        <Slider label="Expensive fund fee" value={high} min={0.5} max={2.5} step={0.05} onChange={setHigh} show={pct(2)} />
      </Grid>
      <div className="mt-5 space-y-3">
        <Bar value={a} max={a} color="#16775A" label={<><span>Low-cost fund</span><span className="figures font-semibold text-ink">{formatMoney(a, currency, { compact: a >= 1e7 })}</span></>} />
        <Bar value={b} max={a} color="#C0394F" label={<><span>Expensive fund</span><span className="figures font-semibold text-ink">{formatMoney(b, currency, { compact: b >= 1e7 })}</span></>} />
      </div>
      <p className="mt-4 text-[15px]">
        The higher fee costs you <strong className="figures text-rose">{formatMoney(a - b, currency, { compact: a - b >= 1e7 })}</strong>, about {Math.round(((a - b) / a) * 100)}% of what you could have had.
      </p>
    </Frame>
  );
}

/* ---------------------------------------------------------- everyday money */

function Budget({ currency }) {
  const big = INR(currency);
  const [inc, setInc] = useState(big ? 60000 : 3500);
  const [needs, setNeeds] = useState(50);
  const [wants, setWants] = useState(30);
  const save = Math.max(0, 100 - needs - wants);
  const parts = [
    { label: "Needs", share: needs, color: "#5446C2" },
    { label: "Wants", share: wants, color: "#F0A230" },
    { label: "Saving and investing", share: save, color: "#16775A" },
  ];
  return (
    <Frame title="split your take-home pay" note="50/30/20 is a starting point. In an expensive city, needs may take 60% or more; then trim wants, not savings.">
      <Grid cols={3}>
        <Slider label="Take-home pay a month" value={inc} min={big ? 10000 : 500} max={big ? 300000 : 15000} step={big ? 1000 : 100} onChange={setInc} show={money(currency)} />
        <Slider label="Needs" value={needs} min={20} max={80} onChange={(v) => { setNeeds(v); if (v + wants > 100) setWants(100 - v); }} show={pct(0)} />
        <Slider label="Wants" value={wants} min={0} max={100 - needs} onChange={setWants} show={pct(0)} />
      </Grid>
      <div className="mt-5 flex h-4 overflow-hidden rounded-full" aria-hidden="true">
        {parts.map((p) => (
          <span key={p.label} style={{ width: `${p.share}%`, background: p.color }} className="transition-[width] duration-300" />
        ))}
      </div>
      <Stats>
        {parts.map((p) => (
          <Stat key={p.label} label={`${p.label} (${p.share}%)`} value={formatMoney((inc * p.share) / 100, currency)} tone={p.label.startsWith("Saving") ? (save < 10 ? "bad" : "good") : undefined} />
        ))}
      </Stats>
      {save < 10 && <p className="mt-3 text-[14px] font-medium text-rose">Saving under 10% leaves little room for emergencies or goals.</p>}
    </Frame>
  );
}

function Emergency({ currency }) {
  const big = INR(currency);
  const [ess, setEss] = useState(big ? 30000 : 2000);
  const [months, setMonths] = useState(6);
  const [saved, setSaved] = useState(big ? 40000 : 1500);
  const [per, setPer] = useState(big ? 8000 : 300);
  const r = emergencyFund({ essentials: ess, months, saved, monthlySaving: per });
  return (
    <Frame title="size your emergency fund" note="Essentials are what you must pay even in a bad month: rent, food, bills, loan payments, insurance.">
      <Grid>
        <Slider label="Essential spending a month" value={ess} min={big ? 5000 : 300} max={big ? 150000 : 8000} step={big ? 1000 : 100} onChange={setEss} show={money(currency)} />
        <Slider label="Months to cover" value={months} min={3} max={12} onChange={setMonths} show={(v) => `${v} months`} />
        <Slider label="Already saved" value={saved} min={0} max={big ? 500000 : 30000} step={big ? 5000 : 250} onChange={setSaved} show={money(currency)} />
        <Slider label="You can add a month" value={per} min={0} max={big ? 50000 : 2000} step={big ? 500 : 25} onChange={setPer} show={money(currency)} />
      </Grid>
      <Stats>
        <Stat label="Your target" value={formatMoney(r.target, currency)} tone="lav" />
        <Stat label="Still to save" value={formatMoney(r.gap, currency)} />
        <Stat label="Time to get there" value={r.gap === 0 ? "Done" : r.monthsToGoal ? `${r.monthsToGoal} months` : "Add something monthly"} tone={r.gap === 0 ? "good" : undefined} />
      </Stats>
      <div className="mt-4">
        <Bar value={saved} max={r.target} color="#16775A" label={<><span>Covered now</span><span className="figures">{r.coverage.toFixed(1)} months</span></>} />
      </div>
    </Frame>
  );
}

function CreditCard({ currency }) {
  const big = INR(currency);
  const [bal, setBal] = useState(big ? 50000 : 2000);
  const [apr, setApr] = useState(big ? 42 : 24);
  const [fixed, setFixed] = useState(big ? 5000 : 150);
  const run = (payFn) => {
    let b = bal;
    let interest = 0;
    let m = 0;
    while (b > 0.5 && m < 600) {
      const int = (b * apr) / 100 / 12;
      interest += int;
      b += int;
      const pay = Math.min(b, payFn(b));
      if (pay <= int && m > 0) return { months: Infinity, interest };
      b -= pay;
      m++;
    }
    return { months: m, interest };
  };
  const min = run((b) => Math.max(big ? 200 : 25, b * (big ? 0.05 : 0.02)));
  const fix = run(() => fixed);
  const show = (r) => (r.months === Infinity || r.months >= 600 ? "Never" : r.months >= 24 ? `${(r.months / 12).toFixed(1)} years` : `${r.months} months`);
  return (
    <Frame title="the minimum-payment trap" note={`Minimum payment modelled as ${big ? "5% of the balance (at least ₹200)" : "2% of the balance (at least $25)"}. Cards vary; check your statement. No new spending is added.`}>
      <Grid cols={3}>
        <Slider label="Card balance" value={bal} min={big ? 5000 : 200} max={big ? 300000 : 15000} step={big ? 1000 : 100} onChange={setBal} show={money(currency)} />
        <Slider label="Interest rate (APR)" value={apr} min={10} max={48} step={1} onChange={setApr} show={pct(0)} />
        <Slider label="Fixed payment a month" value={fixed} min={big ? 1000 : 50} max={big ? 50000 : 2000} step={big ? 500 : 25} onChange={setFixed} show={money(currency)} />
      </Grid>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-control border border-rose/30 bg-rose-tint/50 p-4">
          <p className="text-[14px] font-semibold text-rose">Paying only the minimum</p>
          <p className="figures mt-1 text-[20px] font-semibold">{show(min)}</p>
          <p className="text-[14px] text-ink-600">Interest paid: {formatMoney(min.interest, currency)}</p>
        </div>
        <div className="rounded-control border border-note/30 bg-note-tint/50 p-4">
          <p className="text-[14px] font-semibold text-note-dark">Paying {formatMoney(fixed, currency)} a month</p>
          <p className="figures mt-1 text-[20px] font-semibold">{show(fix)}</p>
          <p className="text-[14px] text-ink-600">Interest paid: {fix.months === Infinity ? "keeps growing" : formatMoney(fix.interest, currency)}</p>
        </div>
      </div>
    </Frame>
  );
}

function Utilization({ currency }) {
  const big = INR(currency);
  const [limit, setLimit] = useState(big ? 100000 : 3000);
  const [used, setUsed] = useState(big ? 25000 : 900);
  const u = limit ? (used / limit) * 100 : 0;
  const band = u < 10 ? ["Excellent", "good"] : u < 30 ? ["Good", "good"] : u < 50 ? ["Starting to hurt", "bad"] : ["Hurting your score", "bad"];
  return (
    <Frame title="credit utilisation" note="Utilisation is the balance on your statement divided by your total limit. Paying before the statement date lowers it.">
      <Grid>
        <Slider label="Total credit limit" value={limit} min={big ? 10000 : 300} max={big ? 500000 : 20000} step={big ? 5000 : 100} onChange={(v) => { setLimit(v); setUsed(Math.min(used, v)); }} show={money(currency)} />
        <Slider label="Balance on your statement" value={used} min={0} max={limit} step={big ? 1000 : 50} onChange={setUsed} show={money(currency)} />
      </Grid>
      <Stats>
        <Stat label="Utilisation" value={pct(0)(u)} tone={band[1]} />
        <Stat label="Effect on your score" value={band[0]} tone={band[1]} />
        <Stat label="Keep the balance under" value={formatMoney(limit * 0.3, currency)} note="30% of the limit; under 10% is best" />
      </Stats>
    </Frame>
  );
}

// home: mortgage-sized amounts and terms instead of a personal or car loan.
function Emi({ currency, principal, rate, years, home = false }) {
  const big = INR(currency);
  const range = home ? (big ? [500000, 20000000, 100000] : [50000, 1000000, 5000]) : big ? [50000, 5000000, 50000] : [1000, 100000, 1000];
  const [p, setP] = useState(principal ?? (home ? (big ? 5000000 : 350000) : big ? 1000000 : 25000));
  const [r, setR] = useState(rate ?? (home ? (big ? 8.5 : 6.5) : big ? 10 : 7));
  const [y, setY] = useState(years ?? (home ? (big ? 20 : 30) : 5));
  const res = useMemo(() => loan({ principal: p, rate: r, years: y }), [p, r, y]);
  const total = res.totalPaid;
  return (
    <Frame title="what a loan really costs" note="An EMI (equated monthly instalment) stays the same each month; early payments are mostly interest.">
      <Grid cols={3}>
        <Slider label="Loan amount" value={p} min={range[0]} max={range[1]} step={range[2]} onChange={setP} show={money(currency, { compact: big })} />
        <Slider label="Interest rate" value={r} min={1} max={30} step={0.25} onChange={setR} show={pct(2)} />
        <Slider label="Years" value={y} min={1} max={30} onChange={setY} show={yrs} />
      </Grid>
      <Stats>
        <Stat label="Monthly payment" value={formatMoney(res.emi, currency)} tone="lav" />
        <Stat label="Total interest" value={formatMoney(total - p, currency, { compact: big })} tone="bad" />
        <Stat label="You pay back" value={formatMoney(total, currency, { compact: big })} note={`${(total / p).toFixed(2)}x what you borrowed`} />
      </Stats>
    </Frame>
  );
}

function Goal({ currency }) {
  const big = INR(currency);
  const [t, setT] = useState(big ? 500000 : 10000);
  const [y, setY] = useState(5);
  const [r, setR] = useState(7);
  const res = goalPlan({ target: t, years: y, rate: r });
  const plain = t / (y * 12);
  return (
    <Frame title="turn a goal into a monthly number" note="Pick a return that matches where the money will sit: about 4–7% for deposits or debt funds, more for shares but only over many years.">
      <Grid cols={3}>
        <Slider label="Goal amount" value={t} min={big ? 50000 : 1000} max={big ? 5000000 : 100000} step={big ? 10000 : 500} onChange={setT} show={money(currency, { compact: big })} />
        <Slider label="Years away" value={y} min={1} max={20} onChange={setY} show={yrs} />
        <Slider label="Expected return" value={r} min={0} max={12} step={0.5} onChange={setR} show={pct(1)} />
      </Grid>
      <Stats>
        <Stat label="Save each month" value={formatMoney(res.monthly, currency)} tone="lav" />
        <Stat label="Without any growth" value={formatMoney(plain, currency)} />
        <Stat label="Growth does" value={formatMoney(Math.max(0, t - res.monthly * y * 12), currency)} tone="good" note="of the work" />
      </Stats>
    </Frame>
  );
}

/* ---------------------------------------------------------- investing */

const PATHS = {
  dip: { label: "Falls, then recovers", prices: [100, 92, 80, 70, 64, 70, 76, 82, 88, 94, 100, 106] },
  rise: { label: "Steady rise", prices: [100, 103, 105, 108, 110, 113, 116, 118, 121, 124, 127, 130] },
  choppy: { label: "Choppy", prices: [100, 110, 95, 105, 90, 108, 96, 112, 100, 115, 104, 110] },
};

function Dca({ currency }) {
  const big = INR(currency);
  const per = big ? 5000 : 100;
  const [path, setPath] = useState("dip");
  const prices = PATHS[path].prices;
  const units = prices.map((p) => per / p);
  const totalUnits = units.reduce((a, b) => a + b, 0);
  const invested = per * prices.length;
  const avgCost = invested / totalUnits;
  const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length;
  const last = prices[prices.length - 1];
  const sipValue = totalUnits * last;
  const lumpValue = (invested / prices[0]) * last;
  const data = prices.map((p, i) => ({ m: i + 1, price: p }));
  return (
    <Frame title="investing the same amount every month" note={`${formatMoney(per, currency)} invested each month for 12 months, compared with investing all ${formatMoney(invested, currency)} in month 1. Made-up prices.`}>
      <Segmented value={path} onChange={setPath} options={Object.entries(PATHS).map(([value, p]) => ({ value, label: p.label }))} label="Price path" />
      <div className="mt-4 h-[160px]" role="img" aria-label={`Price path: ${prices.join(", ")}`}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 6, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#EEEDF3" vertical={false} />
            <XAxis dataKey="m" tick={tick} tickLine={false} axisLine={false} tickFormatter={(v) => `M${v}`} />
            <YAxis tick={tick} tickLine={false} axisLine={false} width={36} domain={["dataMin - 5", "dataMax + 5"]} />
            <Tooltip formatter={(v) => [formatMoney(v, currency), "Price"]} labelFormatter={(l) => `Month ${l}`} />
            <ReferenceLine y={avgCost} stroke="#16775A" strokeDasharray="4 3" />
            <Line dataKey="price" stroke="#5446C2" strokeWidth={2.5} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <Stats>
        <Stat label="Your average cost" value={formatMoney(avgCost, currency, { decimals: 2 })} tone="good" note={`Average price was ${formatMoney(avgPrice, currency, { decimals: 2 })}`} />
        <Stat label="Monthly investing is worth" value={formatMoney(sipValue, currency)} />
        <Stat label="All in month 1 is worth" value={formatMoney(lumpValue, currency)} tone={lumpValue > sipValue ? "good" : "bad"} />
      </Stats>
      <p className="mt-3 text-[14.5px] text-ink-700">
        {lumpValue > sipValue ? "When prices mostly rise, investing everything at once wins: the money is in the market longer." : "When prices dip first, monthly investing buys more units cheaply and comes out ahead."} Your average cost (green line) is always at or below the average price, because a fixed amount buys more units when prices are low.
      </p>
    </Frame>
  );
}

function Diversify() {
  const [n, setN] = useState(5);
  const [rho, setRho] = useState(0.3);
  const s = 35;
  const vol = (k) => s * Math.sqrt(rho + (1 - rho) / k);
  const data = Array.from({ length: 50 }, (_, i) => ({ n: i + 1, v: +vol(i + 1).toFixed(1) }));
  return (
    <Frame title="how spreading out cuts risk" note="Each share is assumed to swing 35% a year, with the same link (correlation) to the others. Real portfolios are messier, but the shape holds.">
      <Grid>
        <Slider label="Number of companies" value={n} min={1} max={50} onChange={setN} />
        <Slider label="How closely they move together" value={rho} min={0} max={0.9} step={0.05} onChange={setRho} show={(v) => v.toFixed(2)} />
      </Grid>
      <div className="mt-4 h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 6, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#EEEDF3" vertical={false} />
            <XAxis dataKey="n" tick={tick} tickLine={false} axisLine={false} />
            <YAxis tick={tick} tickLine={false} axisLine={false} width={36} domain={[0, 40]} tickFormatter={(v) => `${v}%`} />
            <Tooltip formatter={(v) => [`${v}%`, "Yearly swing"]} labelFormatter={(l) => `${l} companies`} />
            <Line dataKey="v" stroke="#5446C2" strokeWidth={2.5} dot={false} />
            <ReferenceDot x={n} y={+vol(n).toFixed(1)} r={6} fill="#16775A" stroke="#fff" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <Stats>
        <Stat label="Typical yearly swing" value={pct(1)(vol(n))} tone="lav" />
        <Stat label="Risk removed" value={pct(0)((1 - vol(n) / s) * 100)} tone="good" />
        <Stat label="Risk you can't spread away" value={pct(1)(s * Math.sqrt(rho))} note="The market's own swings" />
      </Stats>
    </Frame>
  );
}

// US stocks and bonds, 1926–2023, rounded (Vanguard model portfolios).
const MIXES = [
  [0, 6.3, -13], [10, 6.8, -12], [20, 7.2, -10], [30, 7.7, -14], [40, 8.1, -18], [50, 8.6, -23], [60, 9.0, -27], [70, 9.4, -31], [80, 9.8, -35], [90, 10.1, -39], [100, 10.3, -43],
];

function Allocation({ currency }) {
  const [st, setSt] = useState(60);
  const row = MIXES.find((r) => r[0] === st);
  const big = INR(currency);
  const amt = big ? 1000000 : 10000;
  return (
    <Frame title="choose your mix" note="Rounded figures for US shares and bonds from 1926 to 2023, based on Vanguard's model portfolios. Indian shares have swung more: the Nifty 50 fell 52% in 2008.">
      <Slider label="Shares in your mix" value={st} min={0} max={100} step={10} onChange={setSt} show={(v) => `${v}% shares, ${100 - v}% bonds`} />
      <div className="mt-4 flex h-4 overflow-hidden rounded-full" aria-hidden="true">
        <span style={{ width: `${st}%` }} className="bg-lavender-dark transition-[width] duration-300" />
        <span style={{ width: `${100 - st}%` }} className="bg-note transition-[width] duration-300" />
      </div>
      <Stats>
        <Stat label="Average yearly return" value={`about ${row[1]}%`} tone="good" />
        <Stat label="Worst single year" value={`${row[2]}%`} tone="bad" />
        <Stat label={`${formatMoney(amt, currency, { compact: big })} in that worst year`} value={formatMoney(amt * (1 + row[2] / 100), currency, { compact: big })} note="Could you hold on?" />
      </Stats>
    </Frame>
  );
}

function Drawdown() {
  const [loss, setLoss] = useState(30);
  const need = (1 / (1 - loss / 100) - 1) * 100;
  const yearsAt8 = Math.log(1 / (1 - loss / 100)) / Math.log(1.08);
  return (
    <Frame title="why big losses hurt so much" note="A fall and a rise of the same percentage don't cancel out, because the rise starts from a smaller amount.">
      <Slider label="Fall in value" value={loss} min={5} max={90} step={5} onChange={setLoss} show={(v) => `−${v}%`} />
      <Stats>
        <Stat label="Gain needed to get back" value={`+${need.toFixed(0)}%`} tone="bad" />
        <Stat label="Years to recover at 8% a year" value={yearsAt8.toFixed(1)} />
        <Stat label="100 becomes" value={100 - loss} note={`and must grow ${need.toFixed(0)}% to get back to 100`} />
      </Stats>
    </Frame>
  );
}

function BondPrice() {
  const [coupon, setCoupon] = useState(7);
  const [yieldNow, setYield] = useState(7);
  const [years, setYears] = useState(10);
  const face = 1000;
  const c = (face * coupon) / 100;
  const y = yieldNow / 100;
  const price = y === 0 ? c * years + face : c * ((1 - (1 + y) ** -years) / y) + face * (1 + y) ** -years;
  const diff = ((price - face) / face) * 100;
  return (
    <Frame title="why bond prices move when rates change" note="A bond with a face value of 1,000 paying its coupon once a year. Longer bonds move more for the same change in rates.">
      <Grid cols={3}>
        <Slider label="Coupon the bond pays" value={coupon} min={1} max={12} step={0.25} onChange={setCoupon} show={pct(2)} />
        <Slider label="Rate on new bonds today" value={yieldNow} min={1} max={12} step={0.25} onChange={setYield} show={pct(2)} />
        <Slider label="Years until it ends" value={years} min={1} max={30} onChange={setYears} show={yrs} />
      </Grid>
      <Stats>
        <Stat label="Price of the bond" value={price.toFixed(0)} tone="lav" />
        <Stat label="Versus face value" value={`${diff >= 0 ? "+" : ""}${diff.toFixed(1)}%`} tone={diff >= 0 ? "good" : "bad"} />
        <Stat label="It trades at" value={Math.abs(diff) < 0.05 ? "Par" : diff > 0 ? "A premium" : "A discount"} note={diff < 0 ? "New bonds pay more, so this one is worth less" : diff > 0 ? "It pays more than new bonds" : "Same as new bonds"} />
      </Stats>
    </Frame>
  );
}

function Pe({ currency }) {
  const big = INR(currency);
  const [price, setPrice] = useState(big ? 1500 : 150);
  const [eps, setEps] = useState(big ? 60 : 6);
  const [g, setG] = useState(15);
  const pe = price / eps;
  return (
    <Frame title="price-to-earnings" note="A high P/E means investors expect strong growth. The PEG ratio divides P/E by expected growth; around 1 is often called fair, but it's a rough guide.">
      <Grid cols={3}>
        <Slider label="Share price" value={price} min={big ? 100 : 10} max={big ? 5000 : 500} step={big ? 10 : 1} onChange={setPrice} show={money(currency)} />
        <Slider label="Earnings per share (yearly)" value={eps} min={big ? 5 : 0.5} max={big ? 300 : 30} step={big ? 1 : 0.1} onChange={setEps} show={money(currency, { decimals: big ? 0 : 2 })} />
        <Slider label="Expected earnings growth" value={g} min={1} max={40} onChange={setG} show={pct(0)} />
      </Grid>
      <Stats>
        <Stat label="P/E ratio" value={`${pe.toFixed(1)}x`} tone="lav" note={`You pay ${pe.toFixed(0)} for each 1 of yearly profit`} />
        <Stat label="Earnings yield" value={pct(1)((1 / pe) * 100)} note="Profit as a % of the price" />
        <Stat label="PEG ratio" value={(pe / g).toFixed(2)} tone={pe / g > 2 ? "bad" : undefined} />
      </Stats>
    </Frame>
  );
}

function Options({ currency }) {
  const [kind, setKind] = useState("call");
  const [side, setSide] = useState("buy");
  const [strike, setStrike] = useState(100);
  const [prem, setPrem] = useState(5);
  const sign = side === "buy" ? 1 : -1;
  const payoff = (s) => sign * ((kind === "call" ? Math.max(0, s - strike) : Math.max(0, strike - s)) - prem);
  const data = Array.from({ length: 61 }, (_, i) => {
    const s = 70 + i;
    return { s, p: +payoff(s).toFixed(2) };
  });
  const be = kind === "call" ? strike + prem : strike - prem;
  const maxLoss = side === "buy" ? `${formatMoney(prem, currency)} (the premium)` : kind === "call" ? "No limit" : formatMoney(strike - prem, currency);
  const maxGain = side === "sell" ? `${formatMoney(prem, currency)} (the premium)` : kind === "call" ? "No limit" : formatMoney(strike - prem, currency);
  return (
    <Frame title="option payoff at expiry" note="Profit or loss per share on the expiry date, ignoring costs and taxes. In India, one contract covers a whole lot of shares, so multiply accordingly.">
      <div className="flex flex-wrap gap-3">
        <Segmented value={kind} onChange={setKind} options={[{ value: "call", label: "Call" }, { value: "put", label: "Put" }]} label="Option type" />
        <Segmented value={side} onChange={setSide} options={[{ value: "buy", label: "Buy" }, { value: "sell", label: "Sell (write)" }]} label="Buy or sell" />
      </div>
      <div className="mt-4">
        <Grid>
          <Slider label="Strike price" value={strike} min={85} max={115} onChange={setStrike} show={money(currency)} />
          <Slider label="Premium" value={prem} min={1} max={15} step={0.5} onChange={setPrem} show={money(currency, { decimals: 2 })} />
        </Grid>
      </div>
      <div className="mt-4 h-[200px]" role="img" aria-label={`Payoff for ${side}ing a ${kind}: break-even at ${be}`}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 6, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="pay" x1="0" y1="0" x2="0" y2="1">
                <stop offset="50%" stopColor="#16775A" stopOpacity={0.25} />
                <stop offset="50%" stopColor="#C0394F" stopOpacity={0.25} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#EEEDF3" vertical={false} />
            <XAxis dataKey="s" tick={tick} tickLine={false} axisLine={false} label={{ value: "Share price at expiry", position: "insideBottom", offset: -2, fontSize: 12, fill: "#5E5A7A" }} height={34} />
            <YAxis tick={tick} tickLine={false} axisLine={false} width={36} />
            <Tooltip formatter={(v) => [formatMoney(v, currency, { decimals: 2 }), "Profit or loss"]} labelFormatter={(l) => `Price ${l}`} />
            <ReferenceLine y={0} stroke="#1F1A3D" />
            <ReferenceLine x={strike} stroke="#86839E" strokeDasharray="4 3" />
            <Area type="linear" dataKey="p" stroke={side === "buy" ? "#5446C2" : "#C0394F"} strokeWidth={2.5} fill="none" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <Stats>
        <Stat label="Break-even price" value={formatMoney(be, currency, { decimals: 2 })} tone="lav" />
        <Stat label="Most you can lose" value={maxLoss} tone="bad" />
        <Stat label="Most you can make" value={maxGain} tone="good" />
      </Stats>
    </Frame>
  );
}

function Match({ currency }) {
  const [salary, setSalary] = useState(80000);
  const [you, setYou] = useState(3);
  const [rate, setRate] = useState(50);
  const [cap, setCap] = useState(6);
  const yours = (salary * you) / 100;
  const matched = (salary * Math.min(you, cap) * rate) / 100 / 100;
  const missed = (salary * Math.max(0, cap - you) * rate) / 100 / 100;
  const c = currency === "INR" ? "USD" : currency;
  return (
    <Frame title="the employer match" note="A common formula is 50% of what you put in, up to 6% of pay. Check your plan's own match and vesting rules.">
      <Grid>
        <Slider label="Yearly salary" value={salary} min={30000} max={250000} step={5000} onChange={setSalary} show={money(c)} />
        <Slider label="You contribute" value={you} min={0} max={20} onChange={setYou} show={pct(0)} />
        <Slider label="Employer matches" value={rate} min={25} max={100} step={25} onChange={setRate} show={(v) => `${v}% of it`} />
        <Slider label="Up to" value={cap} min={2} max={10} onChange={setCap} show={(v) => `${v}% of pay`} />
      </Grid>
      <Stats>
        <Stat label="You put in a year" value={formatMoney(yours, c)} />
        <Stat label="Free money from your employer" value={formatMoney(matched, c)} tone="good" note={yours ? `An instant ${Math.round((matched / yours) * 100)}% return` : undefined} />
        <Stat label="Match you're leaving behind" value={formatMoney(missed, c)} tone={missed > 0 ? "bad" : "good"} />
      </Stats>
    </Frame>
  );
}

const WIDGETS = {
  compound: Compound,
  rule72: Rule72,
  inflation: Inflation,
  realreturn: RealReturn,
  fees: Fees,
  budget: Budget,
  emergency: Emergency,
  creditcard: CreditCard,
  utilization: Utilization,
  emi: Emi,
  goal: Goal,
  dca: Dca,
  diversify: Diversify,
  allocation: Allocation,
  drawdown: Drawdown,
  bondprice: BondPrice,
  pe: Pe,
  options: Options,
  match: Match,
};

export default function Widget({ name, currency, ...props }) {
  const W = WIDGETS[name];
  if (!W) return null;
  return <W currency={currency} {...props} />;
}
