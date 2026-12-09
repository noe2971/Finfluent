// Free money calculators: the hub at /tools and one page per calculator at
// /tools/:slug. Public for visitors (good for search) and inside the app for
// members. Inputs are kept in the URL so any result can be shared.

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { BookOpen, Check, Copy, MessageCircle, Target } from "lucide-react";
import { toast } from "react-toastify";
import { useSession } from "../lib/session";
import { useVisitorCurrency } from "../lib/visitor";
import { usePageMeta, SITE_URL } from "../lib/meta";
import { TOOLS, toolBySlug, toolExample } from "../lib/tools";
import { lessonBySlug } from "../lib/lessons";
import * as calc from "../lib/calc";
import { formatMoney, formatMoneyShort } from "../lib/format";
import { GrowthChart, StackedBars } from "../ui/charts";
import { cx, Notice, Panel, Segmented } from "../ui";
import { TOOL_ICONS } from "./icons";

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

/* ------------------------------------------------------------ plumbing */

/** Members use their profile currency; visitors pick rupees or dollars. */
function useToolCurrency() {
  const { user, profile } = useSession();
  const [visitor, setVisitor] = useVisitorCurrency();
  if (user && profile?.currency) return [profile.currency, null];
  return [visitor, setVisitor];
}

/**
 * Numeric inputs mirrored into the URL (?monthly=5000&rate=12…) so results
 * can be shared. Values saved under another currency are ignored.
 */
function useCalcParams(defaults, currency) {
  const [params, setParams] = useSearchParams();
  const [values, setValues] = useState(() => {
    const cur = params.get("cur");
    const usable = !cur || cur === currency;
    const out = {};
    for (const [k, d] of Object.entries(defaults)) {
      const raw = usable ? params.get(k) : null;
      const n = raw === null ? NaN : Number(raw);
      out[k] = Number.isFinite(n) ? n : d;
    }
    return out;
  });

  useEffect(() => {
    const t = setTimeout(() => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          for (const [k, v] of Object.entries(values)) next.set(k, String(Math.round(v * 100) / 100));
          next.set("cur", currency);
          return next;
        },
        { replace: true }
      );
    }, 350);
    return () => clearTimeout(t);
  }, [values, currency, setParams]);

  const set = (key) => (v) => setValues((prev) => ({ ...prev, [key]: v }));
  return [values, set];
}

const symbolFor = (currency) =>
  new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en", { style: "currency", currency, maximumFractionDigits: 0 })
    .formatToParts(0)
    .find((p) => p.type === "currency")?.value ?? currency;

const group = (n, currency) => new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en", { maximumFractionDigits: 2 }).format(n);

/** A labelled number box with a slider underneath. Typing past the slider's range is allowed. */
function NumberField({ label, value, onChange, min, max, step = 1, prefix, suffix, hint, currency, limit }) {
  const id = useId();
  const [text, setText] = useState(null);
  const fill = `${((clamp(value, min, max) - min) / (max - min)) * 100}%`;
  const hardMax = limit ?? max * 10;

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-[15px] font-semibold text-ink-700">
          {label}
        </label>
        <div className="flex items-center rounded-control border border-ink-200 bg-white transition focus-within:border-lavender-dark focus-within:ring-4 focus-within:ring-lavender/15">
          {prefix && <span className="pl-3 text-[15px] text-ink-500">{prefix}</span>}
          <input
            id={id}
            inputMode="decimal"
            autoComplete="off"
            className="figures w-[7.5rem] bg-transparent py-2 pl-2 pr-3 text-right text-[16px] font-semibold text-ink outline-none"
            value={text ?? group(value, currency)}
            onFocus={() => setText(String(value))}
            onChange={(e) => {
              setText(e.target.value);
              const n = parseFloat(e.target.value.replace(/[^0-9.]/g, ""));
              if (Number.isFinite(n)) onChange(clamp(n, 0, hardMax));
            }}
            onBlur={() => {
              setText(null);
              onChange(clamp(value, min, hardMax));
            }}
          />
          {suffix && <span className="pr-3 text-[15px] text-ink-500">{suffix}</span>}
        </div>
      </div>
      <input
        type="range"
        className="range mt-3.5"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={clamp(value, min, max)}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ "--fill": fill }}
      />
      {hint && <p className="mt-2 text-[14px] leading-relaxed text-ink-500">{hint}</p>}
    </div>
  );
}

function Stat({ label, value, tone }) {
  return (
    <div className="px-5 py-4 sm:px-6">
      <dt className="text-[14px] text-ink-500">{label}</dt>
      <dd className={cx("numeral mt-1.5 text-[22px]", tone === "note" && "text-note", tone === "rose" && "text-rose", tone === "marigold" && "text-marigold-dark")}>
        {value}
      </dd>
    </div>
  );
}

/** Inputs on the left; the answer, figures and chart on the right. */
function CalcLayout({ inputs, label, value, sub, stats = [], chart, insight, extra }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,390px)_1fr]">
      <Panel className="space-y-7 p-6 lg:sticky lg:top-6 lg:self-start">{inputs}</Panel>
      <div className="min-w-0 space-y-5">
        <Panel className="overflow-hidden">
          <div className="grain relative bg-ink px-6 py-6 text-paper sm:px-8 sm:py-7">
            <p className="text-[15px] text-ink-200">{label}</p>
            <p className="numeral mt-2 break-words text-[40px] text-note-bright sm:text-[54px]" aria-live="polite">
              {value}
            </p>
            {sub && <p className="mt-2.5 text-[15px] text-ink-200">{sub}</p>}
          </div>
          {stats.length > 0 && (
            <dl className={cx("grid divide-ink-100 border-b border-ink-100", stats.length > 2 ? "grid-cols-2 sm:grid-cols-3 sm:divide-x" : "grid-cols-2 divide-x")}>
              {stats.map((s) => (
                <Stat key={s.label} {...s} />
              ))}
            </dl>
          )}
          {chart && <div className="px-3 pb-4 pt-5 sm:px-6">{chart}</div>}
        </Panel>
        {insight && <Notice tone="info">{insight}</Notice>}
        {extra}
      </div>
    </div>
  );
}

/* --------------------------------------------------------- calculators */

function SipCalc({ currency }) {
  const inr = currency === "INR";
  const [v, set] = useCalcParams({ monthly: inr ? 5000 : 200, rate: inr ? 12 : 10, years: 15, stepUp: 0 }, currency);
  const r = useMemo(() => calc.sip(v), [v]);
  const late = useMemo(() => calc.sip({ ...v, years: Math.max(0, v.years - 5) }), [v]);
  const m = (x) => formatMoney(Math.round(x), currency);
  const growthShare = r.value > 0 ? Math.round((r.gains / r.value) * 100) : 0;
  return (
    <CalcLayout
      inputs={
        <>
          <NumberField label="Monthly investment" value={v.monthly} onChange={set("monthly")} min={inr ? 500 : 10} max={inr ? 100000 : 5000} step={inr ? 500 : 10} prefix={symbolFor(currency)} currency={currency} />
          <NumberField label="Expected return" value={v.rate} onChange={set("rate")} min={1} max={20} step={0.5} suffix="% a year" currency={currency} limit={50} />
          <NumberField label="Time invested" value={v.years} onChange={set("years")} min={1} max={40} suffix="years" currency={currency} limit={80} />
          <NumberField
            label="Raise it each year by"
            value={v.stepUp}
            onChange={set("stepUp")}
            min={0}
            max={20}
            suffix="%"
            currency={currency}
            limit={50}
            hint="Optional. Many people raise their SIP when their pay goes up."
          />
        </>
      }
      label={`In ${v.years} years you could have`}
      value={m(r.value)}
      sub={r.value >= 1e5 ? `About ${formatMoneyShort(r.value, currency)}, if returns average ${v.rate}% a year.` : `If returns average ${v.rate}% a year.`}
      stats={[
        { label: "You put in", value: m(r.invested) },
        { label: "Growth", value: m(r.gains), tone: "note" },
        { label: "Growth's share", value: `${growthShare}%` },
      ]}
      chart={<GrowthChart data={r.series} currency={currency} />}
      insight={
        v.years > 5
          ? `Start 5 years later with the same monthly amount and you'd end up with ${m(late.value)}, which is ${m(r.value - late.value)} less. Time in the market does the heavy lifting.`
          : "Even small amounts add up: the longer each instalment stays invested, the more it can grow."
      }
    />
  );
}

function CompoundCalc({ currency }) {
  const inr = currency === "INR";
  const [v, set] = useCalcParams({ principal: inr ? 100000 : 5000, rate: inr ? 10 : 8, years: 15, perYear: 1, monthlyAdd: 0 }, currency);
  const r = useMemo(() => calc.lumpSum(v), [v]);
  const simple = v.principal * (1 + (v.rate / 100) * v.years) + v.monthlyAdd * 12 * v.years;
  const doubling = calc.doublingTime(v.rate);
  const m = (x) => formatMoney(Math.round(x), currency);
  return (
    <CalcLayout
      inputs={
        <>
          <NumberField label="Amount invested today" value={v.principal} onChange={set("principal")} min={inr ? 1000 : 100} max={inr ? 5000000 : 200000} step={inr ? 1000 : 100} prefix={symbolFor(currency)} currency={currency} />
          <NumberField label="Interest rate" value={v.rate} onChange={set("rate")} min={1} max={20} step={0.25} suffix="% a year" currency={currency} limit={50} />
          <NumberField label="Time" value={v.years} onChange={set("years")} min={1} max={50} suffix="years" currency={currency} limit={80} />
          <div>
            <p className="mb-2 text-[15px] font-semibold text-ink-700">Interest added</p>
            <Segmented
              label="How often interest is added"
              value={v.perYear}
              onChange={set("perYear")}
              options={[
                { value: 1, label: "Yearly" },
                { value: 4, label: "Quarterly" },
                { value: 12, label: "Monthly" },
              ]}
            />
          </div>
          <NumberField label="Add each month" value={v.monthlyAdd} onChange={set("monthlyAdd")} min={0} max={inr ? 50000 : 2000} step={inr ? 500 : 10} prefix={symbolFor(currency)} currency={currency} hint="Optional top-ups." />
        </>
      }
      label={`After ${v.years} years`}
      value={m(r.value)}
      sub={r.value >= 1e5 ? `About ${formatMoneyShort(r.value, currency)}.` : `At ${v.rate}% a year.`}
      stats={[
        { label: "You put in", value: m(r.invested) },
        { label: "Interest earned", value: m(r.gains), tone: "note" },
        { label: "Doubles about every", value: Number.isFinite(doubling.exact) ? `${doubling.exact.toFixed(1)} years` : "Never" },
      ]}
      chart={<GrowthChart data={r.series} currency={currency} />}
      insight={`With simple interest (paid only on the original amount) you'd have ${m(simple)}. Compounding adds ${m(Math.max(0, r.value - simple))} on top, because interest earns interest. Quick check: the Rule of 72 says ${v.rate}% doubles money in about ${(72 / v.rate).toFixed(1)} years.`}
    />
  );
}

function GoalCalc({ currency }) {
  const inr = currency === "INR";
  const { user } = useSession();
  const [params, setParams] = useSearchParams();
  const [name, setName] = useState(() => params.get("name") || "New laptop");
  useEffect(() => {
    const t = setTimeout(() => setParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("name", name);
      return next;
    }, { replace: true }), 400);
    return () => clearTimeout(t);
  }, [name, setParams]);
  const [v, set] = useCalcParams({ target: inr ? 60000 : 1200, years: 2, rate: inr ? 6 : 4, current: 0, inflation: 0 }, currency);
  const r = useMemo(() => calc.goalPlan(v), [v]);
  const m = (x) => formatMoney(Math.round(x), currency);
  const months = Math.max(1, Math.round(v.years * 12));
  const plain = Math.max(0, v.target - v.current) / months;
  const goalLink = `/goals?${new URLSearchParams({ name, target: String(Math.round(r.futureTarget)), months: String(months), saved: String(v.current) })}`;
  return (
    <CalcLayout
      inputs={
        <>
          <div>
            <label htmlFor="goal-name" className="text-[15px] font-semibold text-ink-700">
              What are you saving for?
            </label>
            <input id="goal-name" className="field mt-2" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} />
          </div>
          <NumberField label="It costs" value={v.target} onChange={set("target")} min={inr ? 1000 : 50} max={inr ? 5000000 : 100000} step={inr ? 1000 : 50} prefix={symbolFor(currency)} currency={currency} />
          <NumberField label="I want it in" value={v.years} onChange={set("years")} min={0.5} max={20} step={0.5} suffix="years" currency={currency} limit={50} />
          <NumberField label="Already saved" value={v.current} onChange={set("current")} min={0} max={inr ? 2000000 : 50000} step={inr ? 1000 : 50} prefix={symbolFor(currency)} currency={currency} />
          <NumberField label="Interest on savings" value={v.rate} onChange={set("rate")} min={0} max={15} step={0.5} suffix="% a year" currency={currency} limit={50} />
          <NumberField label="Price rises by" value={v.inflation} onChange={set("inflation")} min={0} max={10} step={0.5} suffix="% a year" currency={currency} limit={30} hint="Optional. Things often cost more by the time you buy them." />
        </>
      }
      label={`To afford “${name || "your goal"}” in ${v.years} ${v.years === 1 ? "year" : "years"}, save`}
      value={`${m(r.monthly)} a month`}
      sub={v.inflation > 0 ? `By then it will cost about ${m(r.futureTarget)}.` : `That's ${m(r.monthly / 4.345)} a week.`}
      stats={[
        { label: "Goal", value: m(r.futureTarget) },
        { label: "Without interest", value: `${m(plain)} a month` },
        { label: "Interest helps by", value: `${m(Math.max(0, plain - r.monthly))} a month`, tone: "note" },
      ]}
      chart={<GrowthChart data={r.series} currency={currency} series={[{ key: "invested", name: "Saved", color: "#F0A230" }, { key: "value", name: "With interest", color: "#16775A" }]} />}
      insight="Short goals (under 3 years) belong somewhere safe, like a savings account or fixed deposit. Shares can fall just before you need the money."
      extra={
        user ? (
          <Link to={goalLink} className="btn btn-money w-full sm:w-auto">
            <Target className="h-4 w-4" aria-hidden="true" /> Save this as a goal
          </Link>
        ) : null
      }
    />
  );
}

function EmiCalc({ currency }) {
  const inr = currency === "INR";
  const [v, set] = useCalcParams({ principal: inr ? 1000000 : 20000, rate: inr ? 9 : 7, years: 5, extra: 0 }, currency);
  const base = useMemo(() => calc.loan({ principal: v.principal, rate: v.rate, years: v.years }), [v.principal, v.rate, v.years]);
  const r = useMemo(() => calc.loan({ principal: v.principal, rate: v.rate, years: v.years, extraMonthly: v.extra }), [v]);
  const [showTable, setShowTable] = useState(false);
  const m = (x) => formatMoney(Math.round(x), currency);
  const savedMonths = base.months - r.months;
  return (
    <CalcLayout
      inputs={
        <>
          <NumberField label="Loan amount" value={v.principal} onChange={set("principal")} min={inr ? 10000 : 500} max={inr ? 10000000 : 1000000} step={inr ? 10000 : 500} prefix={symbolFor(currency)} currency={currency} />
          <NumberField label="Interest rate" value={v.rate} onChange={set("rate")} min={1} max={30} step={0.1} suffix="% a year" currency={currency} limit={60} />
          <NumberField label="Loan length" value={v.years} onChange={set("years")} min={1} max={30} suffix="years" currency={currency} limit={40} />
          <NumberField label="Pay extra each month" value={v.extra} onChange={set("extra")} min={0} max={inr ? 50000 : 2000} step={inr ? 500 : 10} prefix={symbolFor(currency)} currency={currency} hint="Optional. See how overpaying shortens the loan." />
        </>
      }
      label="Your monthly payment (EMI)"
      value={m(base.emi)}
      sub={v.extra > 0 ? `Plus ${m(v.extra)} extra, so ${m(base.emi + v.extra)} a month.` : `For ${v.years * 12} months.`}
      stats={[
        { label: "Total interest", value: m(r.totalInterest), tone: "rose" },
        { label: "Total you repay", value: m(r.totalPaid) },
        v.extra > 0
          ? { label: "Paid off sooner by", value: `${Math.floor(savedMonths / 12)}y ${savedMonths % 12}m`, tone: "note" }
          : { label: "Interest as share", value: `${Math.round((r.totalInterest / r.totalPaid) * 100)}%` },
      ]}
      chart={
        <StackedBars
          data={r.yearly.map((y) => ({ year: y.year, principal: Math.round(y.principal), interest: Math.round(y.interest) }))}
          currency={currency}
          keys={[
            { key: "principal", name: "Loan repaid", color: "#16775A" },
            { key: "interest", name: "Interest", color: "#C0394F" },
          ]}
        />
      }
      insight={
        v.extra > 0
          ? `Paying ${m(v.extra)} extra a month saves ${m(base.totalInterest - r.totalInterest)} in interest.`
          : "Early payments are mostly interest. Paying a little extra each month cuts the total interest sharply."
      }
      extra={
        <Panel className="overflow-hidden">
          <button type="button" onClick={() => setShowTable((s) => !s)} aria-expanded={showTable} className="flex w-full items-center justify-between px-6 py-4 text-left text-[15px] font-semibold hover:bg-ink-50">
            Year-by-year breakdown
            <span className="text-ink-500">{showTable ? "Hide" : "Show"}</span>
          </button>
          {showTable && (
            <div className="overflow-x-auto border-t border-ink-100">
              <table className="figures w-full min-w-[480px] text-[15px]">
                <thead>
                  <tr className="bg-ink-50 text-left text-[14px] text-ink-500">
                    <th scope="col" className="px-6 py-2.5 font-medium">Year</th>
                    <th scope="col" className="py-2.5 text-right font-medium">Loan repaid</th>
                    <th scope="col" className="py-2.5 text-right font-medium">Interest</th>
                    <th scope="col" className="px-6 py-2.5 text-right font-medium">Still owed</th>
                  </tr>
                </thead>
                <tbody>
                  {r.yearly.map((y) => (
                    <tr key={y.year} className="border-t border-ink-100">
                      <td className="px-6 py-2.5">{y.year}</td>
                      <td className="py-2.5 text-right">{m(y.principal)}</td>
                      <td className="py-2.5 text-right text-rose">{m(y.interest)}</td>
                      <td className="px-6 py-2.5 text-right font-semibold">{m(y.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
      }
    />
  );
}

function EmergencyCalc({ currency }) {
  const inr = currency === "INR";
  const [v, set] = useCalcParams({ essentials: inr ? 25000 : 2000, months: 6, saved: 0, monthlySaving: inr ? 5000 : 300 }, currency);
  const r = useMemo(() => calc.emergencyFund(v), [v]);
  const m = (x) => formatMoney(Math.round(x), currency);
  const pct = r.target > 0 ? Math.min(100, Math.round((v.saved / r.target) * 100)) : 0;
  return (
    <CalcLayout
      inputs={
        <>
          <NumberField
            label="Essential costs a month"
            value={v.essentials}
            onChange={set("essentials")}
            min={inr ? 2000 : 200}
            max={inr ? 300000 : 15000}
            step={inr ? 1000 : 50}
            prefix={symbolFor(currency)}
            currency={currency}
            hint="Rent, food, bills, transport, loan payments: what you'd still pay if your income stopped."
          />
          <div>
            <p className="mb-2 text-[15px] font-semibold text-ink-700">Months of cover</p>
            <Segmented
              label="Months of cover"
              value={v.months}
              onChange={set("months")}
              options={[3, 6, 9, 12].map((n) => ({ value: n, label: `${n}` }))}
            />
            <p className="mt-2 text-[14px] leading-relaxed text-ink-500">3 is a minimum; 6 suits most people; more if your income is irregular.</p>
          </div>
          <NumberField label="Saved so far" value={v.saved} onChange={set("saved")} min={0} max={inr ? 1000000 : 50000} step={inr ? 1000 : 100} prefix={symbolFor(currency)} currency={currency} />
          <NumberField label="I can save each month" value={v.monthlySaving} onChange={set("monthlySaving")} min={0} max={inr ? 100000 : 5000} step={inr ? 500 : 25} prefix={symbolFor(currency)} currency={currency} />
        </>
      }
      label="Your emergency fund target"
      value={m(r.target)}
      sub={r.gap > 0 ? (r.monthsToGoal ? `You'll get there in about ${r.monthsToGoal} ${r.monthsToGoal === 1 ? "month" : "months"} at your saving rate.` : "Set a monthly amount to see when you'll get there.") : "You're fully covered. Nice work."}
      stats={[
        { label: "Still to save", value: m(r.gap), tone: r.gap > 0 ? "marigold" : "note" },
        { label: "You're covered for", value: `${r.coverage.toFixed(1)} months` },
        { label: "Progress", value: `${pct}%`, tone: "note" },
      ]}
      chart={
        <div className="px-3 pb-2">
          <div className="h-4 overflow-hidden rounded-full bg-ink-100" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Emergency fund progress">
            <div className="h-full rounded-full bg-note transition-[width] duration-500" style={{ width: `${pct}%` }} />
          </div>
          <div className="figures mt-2 flex justify-between text-[14px] text-ink-500">
            <span>{m(0)}</span>
            <span>{m(r.target)}</span>
          </div>
        </div>
      }
      insight="Keep it somewhere safe and quick to reach, like a savings account or a liquid fund, not in shares that could be down when you need it."
    />
  );
}

function RetirementCalc({ currency }) {
  const inr = currency === "INR";
  const [v, set] = useCalcParams(
    { age: 22, retireAge: 60, monthlySpend: inr ? 30000 : 2500, inflation: inr ? 6 : 3, rate: inr ? 12 : 10, withdrawal: 4, saved: 0 },
    currency
  );
  const r = useMemo(() => calc.retirement(v), [v]);
  const m = (x) => formatMoney(Math.round(x), currency);
  const later = useMemo(() => calc.retirement({ ...v, age: Math.min(v.retireAge - 1, v.age + 10) }), [v]);
  return (
    <CalcLayout
      inputs={
        <>
          <NumberField label="Your age" value={v.age} onChange={set("age")} min={16} max={60} suffix="years" currency={currency} limit={80} />
          <NumberField label="Retire at" value={v.retireAge} onChange={set("retireAge")} min={40} max={75} suffix="years" currency={currency} limit={90} />
          <NumberField label="Monthly spending today" value={v.monthlySpend} onChange={set("monthlySpend")} min={inr ? 5000 : 500} max={inr ? 300000 : 20000} step={inr ? 1000 : 100} prefix={symbolFor(currency)} currency={currency} />
          <NumberField label="Inflation" value={v.inflation} onChange={set("inflation")} min={1} max={10} step={0.5} suffix="% a year" currency={currency} limit={20} />
          <NumberField label="Return on investments" value={v.rate} onChange={set("rate")} min={3} max={15} step={0.5} suffix="% a year" currency={currency} limit={30} />
          <NumberField label="Withdraw each year" value={v.withdrawal} onChange={set("withdrawal")} min={2.5} max={6} step={0.5} suffix="%" currency={currency} limit={10} hint="The 4% rule: take out 4% of your pot in your first year of retirement." />
          <NumberField label="Saved for retirement so far" value={v.saved} onChange={set("saved")} min={0} max={inr ? 10000000 : 500000} step={inr ? 10000 : 1000} prefix={symbolFor(currency)} currency={currency} />
        </>
      }
      label={`To retire at ${v.retireAge}, invest`}
      value={`${m(r.monthly)} a month`}
      sub={`Your target pot is about ${formatMoneyShort(r.corpus, currency)} (${r.multiple.toFixed(0)}× a year's spending at retirement).`}
      stats={[
        { label: "Pot needed", value: formatMoneyShort(r.corpus, currency) },
        { label: "Monthly spending then", value: m(r.spendAtRetirement) },
        { label: "Years to go", value: `${r.years}` },
      ]}
      chart={<GrowthChart data={r.series.map((p) => ({ ...p, year: v.age + p.year }))} currency={currency} xLabel={(a) => `Age ${a}`} />}
      insight={
        v.age + 10 < v.retireAge
          ? `Waiting 10 years to start would mean investing ${m(later.monthly)} a month instead. Inflation means ${m(v.monthlySpend)} of spending today will cost about ${m(r.spendAtRetirement)} a month at ${v.retireAge}.`
          : `Inflation means ${m(v.monthlySpend)} of spending today will cost about ${m(r.spendAtRetirement)} a month at ${v.retireAge}.`
      }
    />
  );
}

function InflationCalc({ currency }) {
  const inr = currency === "INR";
  const [v, set] = useCalcParams({ amount: inr ? 10000 : 1000, rate: inr ? 6 : 3, years: 20 }, currency);
  const r = useMemo(() => calc.inflation(v), [v]);
  const m = (x) => formatMoney(Math.round(x), currency);
  return (
    <CalcLayout
      inputs={
        <>
          <NumberField label="Amount today" value={v.amount} onChange={set("amount")} min={inr ? 100 : 10} max={inr ? 1000000 : 100000} step={inr ? 100 : 10} prefix={symbolFor(currency)} currency={currency} />
          <NumberField label="Inflation" value={v.rate} onChange={set("rate")} min={1} max={15} step={0.5} suffix="% a year" currency={currency} limit={50} hint={inr ? "India's inflation has averaged roughly 5–6% in recent years." : "Many countries target about 2% a year; it has often run higher."} />
          <NumberField label="Years from now" value={v.years} onChange={set("years")} min={1} max={50} suffix="years" currency={currency} limit={80} />
        </>
      }
      label={`What costs ${m(v.amount)} today will cost`}
      value={m(r.futureCost)}
      sub={`in ${v.years} years, at ${v.rate}% inflation.`}
      stats={[
        { label: `${m(v.amount)} will buy what`, value: `${m(r.futureWorth)} buys today`, tone: "rose" },
        { label: "Prices rise by", value: `${Math.round((r.futureCost / v.amount - 1) * 100)}%` },
      ]}
      chart={
        <GrowthChart
          data={r.series}
          currency={currency}
          series={[
            { key: "cost", name: "Price of the same things", color: "#C0394F" },
            { key: "worth", name: "What your cash can buy", color: "#8174E0" },
          ]}
        />
      }
      insight="Money kept as cash loses buying power every year. To stay ahead, your savings need to grow faster than prices."
    />
  );
}

const BUCKETS = {
  needs: { color: "#1F1A3D", examples: "Rent, groceries, bills, transport, insurance, loan payments" },
  wants: { color: "#8174E0", examples: "Eating out, shopping, trips, subscriptions, hobbies" },
  save: { color: "#16775A", examples: "Emergency fund, SIPs, retirement, paying off debt early" },
};

function BudgetCalc({ currency }) {
  const inr = currency === "INR";
  const [v, set] = useCalcParams({ income: inr ? 40000 : 3000 }, currency);
  const split = calc.split503020(v.income);
  const growth = calc.sip({ monthly: split[2].amount, rate: inr ? 12 : 10, years: 10 });
  const m = (x) => formatMoney(Math.round(x), currency);
  return (
    <CalcLayout
      inputs={
        <NumberField label="Monthly take-home pay" value={v.income} onChange={set("income")} min={inr ? 5000 : 500} max={inr ? 500000 : 20000} step={inr ? 1000 : 100} prefix={symbolFor(currency)} currency={currency} hint="What lands in your account after tax." />
      }
      label="Save and invest each month"
      value={m(split[2].amount)}
      sub={`Invested at ${inr ? 12 : 10}% a year, that could grow to ${formatMoneyShort(growth.value, currency)} in 10 years.`}
      stats={split.map((b) => ({ label: `${b.label} (${b.share}%)`, value: m(b.amount) }))}
      chart={
        <div className="space-y-5 px-3 pb-2">
          <div className="flex h-5 overflow-hidden rounded-full" aria-hidden="true">
            {split.map((b) => (
              <div key={b.key} style={{ width: `${b.share}%`, background: BUCKETS[b.key].color }} />
            ))}
          </div>
          <ul className="space-y-4">
            {split.map((b) => (
              <li key={b.key} className="flex gap-3">
                <span className="mt-1.5 h-3 w-3 shrink-0 rounded-full" style={{ background: BUCKETS[b.key].color }} aria-hidden="true" />
                <div>
                  <p className="font-semibold">
                    {b.label}: <span className="figures">{m(b.amount)}</span>
                  </p>
                  <p className="text-[15px] text-ink-600">{BUCKETS[b.key].examples}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      }
      insight="The split is a starting point, not a rule. If rent takes more than half your pay, trim wants first and keep saving something every month."
    />
  );
}

const CALCULATORS = {
  "sip-calculator": SipCalc,
  "compound-interest-calculator": CompoundCalc,
  "goal-planner": GoalCalc,
  "emi-calculator": EmiCalc,
  "emergency-fund-calculator": EmergencyCalc,
  "retirement-calculator": RetirementCalc,
  "inflation-calculator": InflationCalc,
  "budget-planner": BudgetCalc,
};

const ABOUT = {
  "sip-calculator": [
    "A SIP (systematic investment plan) invests the same amount every month, usually into a mutual fund. Each instalment grows for as long as it stays invested, so your earliest money does the most work.",
    "This calculator assumes you invest at the start of each month and that returns compound monthly at the yearly rate ÷ 12. Real returns go up and down from year to year; the rate is a long-run average, not a promise.",
  ],
  "compound-interest-calculator": [
    "Compound interest is interest on your interest. Each time interest is added, the next round is worked out on a slightly bigger amount, so growth speeds up over time.",
    "The more often interest is added (monthly rather than yearly), the slightly faster your money grows.",
  ],
  "goal-planner": [
    "Big purchases feel easier as a monthly number. Tell the planner what you want, what it costs and when, and it works out the monthly saving, counting interest and anything you've already put aside.",
    "Add expected price rises for goals that are years away: a course or a car will likely cost more by the time you buy it.",
  ],
  "emi-calculator": [
    "An EMI (equated monthly instalment) is the fixed monthly payment that repays a loan and its interest over the loan's term. Early on, most of each payment is interest; later, most of it repays the loan.",
    "Comparing total interest is the clearest way to compare loans. Overpaying even a little each month can shave years off a loan.",
  ],
  "emergency-fund-calculator": [
    "An emergency fund is money set aside for surprises: a job loss, a medical bill, a broken phone. It stops a bad month from turning into debt.",
    "Aim for 3 to 6 months of essential costs, or more if your income is irregular or others depend on you.",
  ],
  "retirement-calculator": [
    "This estimates the pot you'd need to keep today's lifestyle in retirement, after inflation, and the monthly investment needed to build it.",
    "It uses a withdrawal rate: the share of your pot you take out in the first year. The well-known 4% rule means a pot of 25 times your yearly spending. With higher inflation, as in India, many planners use 3–3.5%, which means a bigger pot.",
  ],
  "inflation-calculator": [
    "Inflation is the rate at which prices rise. When prices rise, each rupee or dollar buys a little less, so cash slowly loses value.",
    "That's why long-term savings need to earn more than inflation just to stand still.",
  ],
  "budget-planner": [
    "The 50/30/20 rule splits take-home pay into three parts: 50% for needs, 30% for wants and 20% for saving, investing or paying off debt.",
    "It's a simple way to start a budget. Track your real spending for a month, then adjust the split to fit your life.",
  ],
};

const COACH_QUESTIONS = {
  "sip-calculator": "How do I choose a good SIP, and how much should I invest each month?",
  "compound-interest-calculator": "How does compound interest work, and how can I make the most of it?",
  "goal-planner": "What's the best way to save for a goal that's a few years away?",
  "emi-calculator": "How can I pay off a loan faster and pay less interest?",
  "emergency-fund-calculator": "How big should my emergency fund be, and where should I keep it?",
  "retirement-calculator": "How should someone my age start planning for retirement?",
  "inflation-calculator": "How can I protect my savings from inflation?",
  "budget-planner": "How do I use the 50/30/20 rule with my income?",
};

/* --------------------------------------------------------------- pages */

function CurrencySwitch({ currency, onChange }) {
  if (!onChange) return null;
  return (
    <Segmented
      label="Currency"
      value={currency}
      onChange={onChange}
      options={[
        { value: "INR", label: "₹ Rupees" },
        { value: "USD", label: "$ Dollars" },
      ]}
    />
  );
}

/** Visitors get a centred page; members get the app frame's own padding. */
function Frame({ children }) {
  const { user } = useSession();
  return user ? <div>{children}</div> : <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">{children}</div>;
}

export function ToolsHub() {
  const [currency, setCurrency] = useToolCurrency();
  usePageMeta({
    title: "Free money calculators",
    description: "Free SIP, compound interest, loan EMI, goal, emergency fund, retirement, inflation and 50/30/20 budget calculators.",
    path: "/tools",
  });
  return (
    <Frame>
      <header className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[40px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[52px]">Money calculators</h1>
          <p className="mt-3 max-w-prose text-[18px] leading-relaxed text-ink-600">
            Work out the numbers behind every money decision. Free, private and nothing to sign up for.
          </p>
        </div>
        <CurrencySwitch currency={currency} onChange={setCurrency} />
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((tool) => {
          const Icon = TOOL_ICONS[tool.slug];
          return (
            <Link
              key={tool.slug}
              to={`/tools/${tool.slug}`}
              className="group flex flex-col rounded-panel border border-ink-100 bg-white p-6 transition hover:-translate-y-0.5 hover:border-ink-200 hover:shadow-lift"
            >
              <span className="grid h-11 w-11 place-items-center rounded-control bg-ink text-note-bright transition-colors group-hover:bg-note group-hover:text-white">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="mt-5 text-[19px] font-semibold text-ink">{tool.name}</span>
              <span className="mt-1.5 flex-1 text-[15.5px] leading-relaxed text-ink-600">{tool.description}</span>
              <span className="figures mt-4 border-t border-ink-100 pt-3 text-[14.5px] leading-relaxed text-ink-500">{toolExample(tool.slug, currency)}</span>
            </Link>
          );
        })}
      </div>
    </Frame>
  );
}

export function ToolPage() {
  const { slug } = useParams();
  const tool = toolBySlug(slug);
  const { user } = useSession();
  const [currency, setCurrency] = useToolCurrency();
  const [copied, setCopied] = useState(false);
  const copiedTimer = useRef(null);
  useEffect(() => () => clearTimeout(copiedTimer.current), []);

  usePageMeta({ title: tool?.name, description: tool?.description, path: `/tools/${slug}` });
  if (!tool) return <Navigate to="/tools" replace />;

  const Calc = CALCULATORS[slug];
  const Icon = TOOL_ICONS[slug];
  const lesson = lessonBySlug(tool.lesson);
  const question = COACH_QUESTIONS[slug];
  const coachLink = `/chatbot?q=${encodeURIComponent(question)}`;

  const share = async () => {
    const url = `${SITE_URL}${window.location.pathname}${window.location.search}`;
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ title: `${tool.name} | Finfluent`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      clearTimeout(copiedTimer.current);
      copiedTimer.current = setTimeout(() => setCopied(false), 2500);
    } catch (error) {
      if (error?.name !== "AbortError") toast.error("Couldn't copy the link. Copy it from the address bar instead.");
    }
  };

  return (
    <Frame>
      <nav aria-label="Breadcrumb" className="mb-5 text-[15px] text-ink-500">
        <Link to="/tools" className="font-medium hover:text-ink">
          Calculators
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-ink-700">{tool.name}</span>
      </nav>
      <header className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex items-start gap-4">
          <span className="mt-1 hidden h-12 w-12 shrink-0 place-items-center rounded-control bg-ink text-note-bright sm:grid">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-[36px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[46px]">{tool.name}</h1>
            <p className="mt-2 max-w-prose text-[17px] leading-relaxed text-ink-600">{tool.description}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <CurrencySwitch currency={currency} onChange={setCurrency} />
          <button type="button" onClick={share} className="btn btn-secondary">
            {copied ? <Check className="h-4 w-4 text-note" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            {copied ? "Link copied" : "Share this result"}
          </button>
        </div>
      </header>

      <Calc key={currency} currency={currency} />

      <section className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="panel p-6 sm:p-8">
          <h2 className="text-[26px]">How it works</h2>
          <div className="mt-4 max-w-prose space-y-3 text-[16px] leading-relaxed text-ink-700">
            {ABOUT[slug].map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-5 text-[14px] text-ink-500">For learning only. Results are estimates, not financial advice.</p>
        </div>
        <div className="flex flex-col gap-4">
          {lesson && (
            <Link to={`/learn/${lesson.slug}`} className="panel group flex items-start gap-4 p-6 transition hover:border-ink-200 hover:shadow-lift">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lavender-tint text-lavender-dark">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[14px] text-ink-500">Learn the idea</span>
                <span className="mt-0.5 block text-[17px] font-semibold group-hover:text-lavender-dark">{lesson.title}</span>
                <span className="mt-1 block text-[14.5px] text-ink-500">{lesson.minutes} with a 3-question quiz</span>
              </span>
            </Link>
          )}
          <Link
            to={user ? coachLink : "/login"}
            state={user ? undefined : { mode: "signup", from: coachLink }}
            className="group flex items-start gap-4 rounded-panel bg-ink p-6 text-paper transition hover:bg-ink-800"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-lavender-light">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[14px] text-ink-300">{user ? "Ask the AI coach" : "Ask the AI coach (free account)"}</span>
              <span className="mt-0.5 block text-[16.5px] font-semibold leading-snug">“{question}”</span>
            </span>
          </Link>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-[26px]">More calculators</h2>
        <div className="mt-5 flex flex-wrap gap-2">
          {TOOLS.filter((t) => t.slug !== slug).map((t) => {
            const I = TOOL_ICONS[t.slug];
            return (
              <Link key={t.slug} to={`/tools/${t.slug}`} className="chip chip-off py-2">
                <I className="h-4 w-4 text-ink-500" aria-hidden="true" />
                {t.name}
              </Link>
            );
          })}
        </div>
      </section>
    </Frame>
  );
}
