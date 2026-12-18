// Net worth: what you own minus what you owe, saved as a monthly snapshot so
// the trend builds up over time. Stored in profile.netWorth as
// { assets: [{ id, name, kind, value }], debts: [...], history: [{ month, own, owe }] }.
// The first visit is pre-filled from the profile (savings, emergency fund,
// goals and debts), so nobody starts from a blank page.

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Plus, Trash2, TrendingDown, TrendingUp } from "lucide-react";
import { useSession } from "../lib/session";
import { useRewards } from "../lib/rewards";
import { formatMoney, formatMoneyShort, toNumber } from "../lib/format";
import { goalsList } from "../lib/progress";
import { GrowthChart } from "../ui/charts";
import { cx, Notice, PageHeader, Panel } from "../ui";

const ASSET_KINDS = [
  { kind: "cash", label: "Cash and savings", color: "#16775A" },
  { kind: "deposits", label: "Fixed deposits", color: "#2FA47F" },
  { kind: "investments", label: "Shares and funds", color: "#8174E0" },
  { kind: "retirement", label: "PPF, EPF and NPS", color: "#5446C2" },
  { kind: "gold", label: "Gold", color: "#F0A230" },
  { kind: "property", label: "Property", color: "#1F1A3D" },
  { kind: "other", label: "Other", color: "#B4B2C5" },
];

const DEBT_KINDS = [
  { kind: "card", label: "Credit card" },
  { kind: "personal", label: "Personal loan" },
  { kind: "education", label: "Education loan" },
  { kind: "vehicle", label: "Car or bike loan" },
  { kind: "home", label: "Home loan" },
  { kind: "other", label: "Other" },
];

const kindOf = (list, kind) => list.find((k) => k.kind === kind) ?? list[list.length - 1];
const newId = () => (crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`);
const thisMonth = () => new Date().toISOString().slice(0, 7);
const monthName = (ym, style = "long") => {
  const [y, m] = ym.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("en-GB", { month: style, year: style === "long" ? undefined : "2-digit" });
};
const sum = (rows) => rows.reduce((s, r) => s + Math.max(0, toNumber(r.value)), 0);

function guessDebtKind(name) {
  const n = name.toLowerCase();
  if (/card/.test(n)) return "card";
  if (/home|house|mortgage/.test(n)) return "home";
  if (/car|bike|vehicle|auto/.test(n)) return "vehicle";
  if (/educat|student/.test(n)) return "education";
  if (/personal/.test(n)) return "personal";
  return "other";
}

/** A starting list built from what the profile already knows. */
function fromProfile(profile) {
  const assets = [];
  if (toNumber(profile.savingsAmount) > 0) assets.push({ id: newId(), name: "Savings", kind: "cash", value: toNumber(profile.savingsAmount) });
  if (toNumber(profile.emergencyFundAmount) > 0) assets.push({ id: newId(), name: "Emergency fund", kind: "cash", value: toNumber(profile.emergencyFundAmount) });
  const goals = goalsList(profile).reduce((s, g) => s + toNumber(g.saved), 0);
  if (goals > 0) assets.push({ id: newId(), name: "Savings goals", kind: "cash", value: goals });
  const debts = Object.entries(profile.liabilities && typeof profile.liabilities === "object" ? profile.liabilities : {})
    .filter(([, v]) => toNumber(v) > 0)
    .map(([name, v]) => ({ id: newId(), name, kind: guessDebtKind(name), value: toNumber(v) }));
  return { assets, debts, history: [] };
}

function clean(saved) {
  const rows = (list) => (Array.isArray(list) ? list.filter((r) => r && typeof r === "object").map((r) => ({ id: r.id || newId(), name: String(r.name ?? ""), kind: r.kind || "other", value: toNumber(r.value) })) : []);
  return {
    assets: rows(saved?.assets),
    debts: rows(saved?.debts),
    history: Array.isArray(saved?.history) ? saved.history.filter((h) => /^\d{4}-\d{2}$/.test(h?.month)).map((h) => ({ month: h.month, own: toNumber(h.own), owe: toNumber(h.owe) })) : [],
  };
}

/** An amount box that shows grouped digits (1,50,000) except while typing. */
function AmountInput({ label, value, currency, onChange }) {
  const [text, setText] = useState(null);
  const grouped = value ? new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en").format(value) : "";
  return (
    <label className="flex items-center rounded-control border border-ink-200 bg-white focus-within:border-lavender-dark focus-within:ring-4 focus-within:ring-lavender/15">
      <span className="sr-only">{label}</span>
      <input
        inputMode="decimal"
        autoComplete="off"
        value={text ?? grouped}
        placeholder="0"
        onFocus={() => setText(value ? String(value) : "")}
        onBlur={() => setText(null)}
        onChange={(e) => {
          setText(e.target.value);
          onChange(toNumber(e.target.value.replace(/[^0-9.]/g, "")));
        }}
        className="figures w-24 bg-transparent px-3 py-2 text-right text-[15.5px] font-semibold outline-none sm:w-32"
      />
    </label>
  );
}

function Rows({ title, total, rows, kinds, onChange, currency, tone }) {
  const update = (id, patch) => onChange(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const remove = (id) => onChange(rows.filter((r) => r.id !== id));
  const add = (kind) => onChange([...rows, { id: newId(), name: kindOf(kinds, kind).label, kind, value: 0 }]);
  const unused = kinds.filter((k) => !rows.some((r) => r.kind === k.kind));
  return (
    <Panel className="p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-sans text-[18px] font-semibold">{title}</h2>
        <p className={cx("numeral text-[22px]", tone === "rose" ? "text-rose" : "text-note")}>{formatMoney(total, currency)}</p>
      </div>
      {rows.length > 0 ? (
        <ul className="mt-4 divide-y divide-ink-100">
          {rows.map((r) => (
            <li key={r.id} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 py-2.5">
              <div className="min-w-0">
                <input
                  value={r.name}
                  onChange={(e) => update(r.id, { name: e.target.value })}
                  aria-label="Name"
                  className="w-full truncate rounded-md border border-transparent bg-transparent px-2 py-1 text-[15.5px] font-medium text-ink hover:border-ink-100 focus:border-lavender-dark focus:outline-none"
                />
                <select
                  value={r.kind}
                  onChange={(e) => update(r.id, { kind: e.target.value })}
                  aria-label="Type"
                  className="ml-1 mt-0.5 max-w-full rounded-md bg-transparent py-0.5 text-[13.5px] text-ink-500 hover:text-ink focus:outline-none"
                >
                  {kinds.map((k) => (
                    <option key={k.kind} value={k.kind}>
                      {k.label}
                    </option>
                  ))}
                </select>
              </div>
              <AmountInput label={`Amount for ${r.name || "this item"}`} value={r.value} currency={currency} onChange={(value) => update(r.id, { value })} />
              <button type="button" onClick={() => remove(r.id)} className="grid h-9 w-9 place-items-center rounded-full text-ink-400 hover:bg-rose-tint hover:text-rose" aria-label={`Remove ${r.name || "item"}`}>
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 rounded-control bg-ink-50 px-4 py-3 text-[15px] text-ink-600">{tone === "rose" ? "No debts. Nice." : "Add your savings, investments and anything else of value."}</p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {(unused.length ? unused : kinds.slice(-1)).slice(0, 5).map((k) => (
          <button key={k.kind} type="button" onClick={() => add(k.kind)} className="chip chip-off py-1.5 text-[14px]">
            <Plus className="h-3.5 w-3.5" aria-hidden="true" /> {k.label}
          </button>
        ))}
      </div>
    </Panel>
  );
}

export default function NetWorth() {
  const { profile } = useSession();
  const { reward } = useRewards();
  const currency = profile.currency || "USD";
  const initial = useMemo(() => (profile.netWorth ? clean(profile.netWorth) : fromProfile(profile)), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [assets, setAssets] = useState(initial.assets);
  const [debts, setDebts] = useState(initial.debts);
  const [history, setHistory] = useState(initial.history);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(!profile.netWorth && (initial.assets.length > 0 || initial.debts.length > 0));

  const own = sum(assets);
  const owe = sum(debts);
  const net = own - owe;
  const month = thisMonth();
  const previous = [...history].filter((h) => h.month < month).sort((a, b) => a.month.localeCompare(b.month)).pop();
  const change = previous ? net - (previous.own - previous.owe) : null;
  const m = (v) => formatMoney(Math.round(v), currency);

  const byKind = ASSET_KINDS.map((k) => ({ ...k, value: sum(assets.filter((a) => a.kind === k.kind)) })).filter((k) => k.value > 0);
  const card = sum(debts.filter((d) => d.kind === "card"));
  const cashLike = sum(assets.filter((a) => a.kind === "cash"));
  const costs = toNumber(profile.costs) || toNumber(profile.budget);

  const chartData = useMemo(() => {
    const rows = history.filter((h) => h.month !== month).concat({ month, own, owe });
    return rows.sort((a, b) => a.month.localeCompare(b.month)).map((h) => ({ year: monthName(h.month, "short"), value: h.own - h.owe, own: h.own }));
  }, [history, month, own, owe]);

  const edit = (setter) => (rows) => {
    setter(rows);
    setDirty(true);
  };

  const save = async () => {
    setSaving(true);
    const nextHistory = history.filter((h) => h.month !== month).concat({ month, own, owe }).sort((a, b) => a.month.localeCompare(b.month)).slice(-60);
    const record = {
      assets: assets.filter((a) => a.name.trim() || a.value > 0),
      debts: debts.filter((d) => d.name.trim() || d.value > 0),
      history: nextHistory,
      updatedAt: new Date().toISOString(),
    };
    try {
      await reward("net-worth", { label: "Net worth updated", extra: { netWorth: record } });
      setHistory(nextHistory);
      setDirty(false);
      toast.success(`Saved as your ${monthName(month)} snapshot.`);
    } catch {
      toast.error("Couldn't save. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Net worth"
        description="Everything you own minus everything you owe. Update it once a month and watch the line climb."
        actions={
          <button type="button" onClick={save} disabled={saving || !dirty} className="btn btn-money">
            {saving ? "Saving…" : dirty ? `Save ${monthName(month)}` : "Saved"}
          </button>
        }
      />

      <Panel className="overflow-hidden">
        <div className="grain relative grid gap-6 bg-ink px-6 py-7 text-paper sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-[15px] text-ink-200">Your net worth</p>
            <p className={cx("numeral mt-2 break-words text-[44px] leading-none sm:text-[60px]", net < 0 ? "text-rose-light" : "text-note-bright")} aria-live="polite">
              {net < 0 ? "−" : ""}
              {formatMoney(Math.abs(Math.round(net)), currency)}
            </p>
            {change != null ? (
              <p className="mt-3 flex items-center gap-1.5 text-[15.5px] text-ink-200">
                {change >= 0 ? <TrendingUp className="h-4 w-4 text-note-bright" aria-hidden="true" /> : <TrendingDown className="h-4 w-4 text-rose-light" aria-hidden="true" />}
                <span className="figures font-semibold text-paper">
                  {change >= 0 ? "+" : "−"}
                  {formatMoney(Math.abs(Math.round(change)), currency)}
                </span>
                since {monthName(previous.month)}
              </p>
            ) : (
              <p className="mt-3 text-[15.5px] text-ink-200">Save this month, then update it next month to see how it moves.</p>
            )}
            {net < 0 && <p className="mt-1.5 max-w-md text-[14.5px] text-ink-300">Below zero is common early on, especially with a study loan. What matters is the direction it moves.</p>}
          </div>
          <dl className="grid grid-cols-2 gap-6 sm:gap-10">
            <div>
              <dt className="text-[14px] text-ink-300">You own</dt>
              <dd className="numeral mt-1 text-[24px]">{formatMoneyShort(own, currency)}</dd>
            </div>
            <div>
              <dt className="text-[14px] text-ink-300">You owe</dt>
              <dd className="numeral mt-1 text-[24px]">{formatMoneyShort(owe, currency)}</dd>
            </div>
          </dl>
        </div>
        {byKind.length > 0 && (
          <div className="px-6 py-5 sm:px-8">
            <div className="flex h-3 overflow-hidden rounded-full" role="img" aria-label={`What you own: ${byKind.map((k) => `${k.label} ${Math.round((k.value / own) * 100)}%`).join(", ")}`}>
              {byKind.map((k) => (
                <div key={k.kind} style={{ width: `${(k.value / own) * 100}%`, background: k.color }} />
              ))}
            </div>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[14px] text-ink-600">
              {byKind.map((k) => (
                <li key={k.kind} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: k.color }} aria-hidden="true" />
                  {k.label} <span className="figures text-ink-400">{Math.round((k.value / own) * 100)}%</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Panel>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
        <Rows title="What you own" total={own} rows={assets} kinds={ASSET_KINDS} onChange={edit(setAssets)} currency={currency} tone="note" />
        <Rows title="What you owe" total={owe} rows={debts} kinds={DEBT_KINDS} onChange={edit(setDebts)} currency={currency} tone="rose" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Panel className="p-6">
          <h2 className="font-sans text-[18px] font-semibold">Month by month</h2>
          {chartData.length > 1 ? (
            <div className="mt-4">
              <GrowthChart data={chartData} currency={currency} height={260} series={[{ key: "value", name: "Net worth", color: "#16775A" }]} xLabel={(x) => x} xTick={(x) => x} />
            </div>
          ) : (
            <div className="mt-4 grid h-[150px] place-items-center rounded-control border border-dashed border-ink-200 px-6 text-center">
              <p className="max-w-xs text-[15px] leading-relaxed text-ink-500">Your trend line starts with your second monthly update. Save this month now and set a reminder for next month.</p>
            </div>
          )}
        </Panel>
        <div className="space-y-4">
          {card > 0 && (
            <Notice tone="warning">
              You owe {m(card)} on credit cards, usually the most expensive debt there is.{" "}
              <Link to="/tools/debt-payoff-calculator" className="font-semibold underline underline-offset-2">
                Plan to clear it
              </Link>
              .
            </Notice>
          )}
          {costs > 0 && cashLike < costs * 3 && (
            <Notice tone="info">
              Your cash covers about {Math.max(0, cashLike / costs).toFixed(1)} months of costs. Three to six months is a safer cushion.{" "}
              <Link to="/tools/emergency-fund-calculator" className="font-semibold underline underline-offset-2">
                Work out yours
              </Link>
              .
            </Notice>
          )}
          <Panel className="p-5">
            <p className="text-[15px] leading-relaxed text-ink-600">
              Use today’s values: what you’d get if you sold, and what you’d need to pay off. Leave out your practice portfolio; it’s play money. Everything stays in your private account.
            </p>
          </Panel>
        </div>
      </div>
    </div>
  );
}
