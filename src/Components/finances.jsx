// Budget: set a monthly budget, log spending, and read it back like a passbook.

import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { Bar, BarChart, CartesianGrid, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChevronLeft, ChevronRight, Download, Pencil, Plus, Receipt, Trash2 } from "lucide-react";
import { useSession } from "../lib/session";
import { useRewards } from "../lib/rewards";
import { formatDate, formatMoney, formatMoneyShort, hasNumber, parseDate, toNumber, todayISO } from "../lib/format";
import { CATEGORY_COLORS, EXPENSE_CATEGORIES, categoryOf, spendingByCategory } from "../lib/money";
import { cx, EmptyState, Field, Notice, PageHeader, Panel, PanelTitle, Spinner } from "../ui";

const sum = (list) => list.reduce((s, e) => s + toNumber(e.amount), 0);

const monthKeyOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
const monthDate = (key) => {
  const [y, m] = key.split("-").map(Number);
  return new Date(y, m - 1, 1);
};
const shiftMonth = (key, n) => {
  const d = monthDate(key);
  d.setMonth(d.getMonth() + n);
  return monthKeyOf(d);
};
const monthLabel = (key, opts = { month: "long", year: "numeric" }) => monthDate(key).toLocaleDateString(undefined, opts);

const QUICK = [
  { name: "Groceries", category: "Food" },
  { name: "Coffee", category: "Food" },
  { name: "Cab ride", category: "Transport" },
  { name: "Phone recharge", category: "Bills" },
  { name: "Food delivery", category: "Food" },
];

/** Frequent purchases first (with the last amount paid), then common ones. */
function quickPicks(expenses) {
  const seen = new Map();
  for (const e of expenses) {
    const key = String(e.name || "").trim().toLowerCase();
    if (!key) continue;
    const entry = seen.get(key) ?? { name: String(e.name).trim(), count: 0 };
    entry.count += 1;
    entry.amount = toNumber(e.amount);
    entry.category = categoryOf(e);
    seen.set(key, entry);
  }
  const frequent = [...seen.values()].filter((x) => x.count > 1).sort((a, b) => b.count - a.count).slice(0, 4);
  const names = new Set(frequent.map((x) => x.name.toLowerCase()));
  return [...frequent, ...QUICK.filter((q) => !names.has(q.name.toLowerCase()))].slice(0, 6);
}

/** CSV of every expense. Cells that look like formulas are neutralised for spreadsheet apps. */
function exportCsv(expenses, currency) {
  const esc = (v) => {
    let t = String(v ?? "");
    if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`;
    return `"${t.replace(/"/g, '""')}"`;
  };
  const sorted = [...expenses].sort((a, b) => (parseDate(a.date)?.getTime() ?? 0) - (parseDate(b.date)?.getTime() ?? 0));
  const lines = [["Date", "Spent on", "Category", `Amount (${currency})`].map(esc).join(",")];
  sorted.forEach((e) => lines.push([e.date, e.name, categoryOf(e), toNumber(e.amount)].map(esc).join(",")));
  const blob = new Blob(["\ufeff" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `finfluent-expenses-${todayISO()}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function TrendPanel({ expenses, budget, month, currency, keyFor, onPick }) {
  const data = Array.from({ length: 6 }, (_, i) => {
    const key = shiftMonth(month, i - 5);
    return { key, label: monthLabel(key, { month: "short" }), total: sum(expenses.filter((e) => keyFor(e) === key)) };
  });
  const avg = data.reduce((s, d) => s + d.total, 0) / Math.max(1, data.filter((d) => d.total > 0).length);
  return (
    <Panel className="p-6">
      <PanelTitle title="Six-month trend" description={avg > 0 ? `About ${formatMoney(Math.round(avg), currency)} a month on average` : "Spending per month"} />
      <div className="mt-4 h-[200px]">
        <ResponsiveContainer>
          <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#E5E4EC" />
            <XAxis dataKey="label" tick={{ fontSize: 13, fill: "#6E6A8A" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 13, fill: "#6E6A8A" }} axisLine={false} tickLine={false} width={56} tickFormatter={(v) => formatMoneyShort(v, currency, { style: "note" })} />
            <Tooltip
              cursor={{ fill: "rgba(129,116,224,.08)" }}
              formatter={(v) => [formatMoney(v, currency), "Spent"]}
              contentStyle={{ borderRadius: 10, border: "1px solid #E5E4EC", fontSize: 14 }}
            />
            {budget > 0 && (
              <ReferenceLine
                y={budget}
                ifOverflow="extendDomain"
                stroke="#F0A230"
                strokeDasharray="5 4"
                label={{ value: "Budget", position: "insideTopRight", fill: "#8F5806", fontSize: 13 }}
              />
            )}
            <Bar dataKey="total" radius={[6, 6, 0, 0]} maxBarSize={44} onClick={(d) => onPick(d.key)} className="cursor-pointer">
              {data.map((d) => (
                <Cell key={d.key} fill={budget > 0 && d.total > budget ? "#C0394F" : d.key === month ? "#16775A" : "#9FD4C0"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}

function BudgetPanel({ budget, spent, currency, onSave, label, isCurrent, categories = [] }) {
  const [editing, setEditing] = useState(!(budget > 0));
  const [value, setValue] = useState(budget > 0 ? String(budget) : "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const left = budget - spent;
  const used = budget > 0 ? spent / budget : 0;

  const save = async (e) => {
    e.preventDefault();
    const n = toNumber(value);
    if (!(n > 0)) {
      setError("Enter a budget greater than zero.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await onSave(n);
      setEditing(false);
      toast.success("Budget saved");
    } catch (err) {
      setError(err.message || "The budget couldn't be saved. Try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Panel className="flex flex-col p-6">
      <PanelTitle
        title="Monthly budget"
        action={
          !editing && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditing(true)}>
              <Pencil className="h-4 w-4" aria-hidden="true" /> Change
            </button>
          )
        }
      />
      {editing ? (
        <form onSubmit={save} className="mt-4 space-y-3">
          <Field label="How much do you plan to spend each month?" htmlFor="budget" hint={`In ${currency}. You can change this any time.`}>
            <input
              id="budget"
              inputMode="decimal"
              className={cx("field figures text-lg", error && "field-error")}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="30000"
              autoFocus
            />
          </Field>
          {error && <p className="text-sm text-rose">{error}</p>}
          <div className="flex gap-2">
            <button type="submit" className="btn btn-primary" disabled={busy}>
              {busy && <Spinner />} Save budget
            </button>
            {budget > 0 && (
              <button type="button" className="btn btn-ghost" onClick={() => setEditing(false)}>
                Cancel
              </button>
            )}
          </div>
        </form>
      ) : (
        <>
          <p className="numeral mt-4 text-[44px]">{formatMoney(budget, currency)}</p>
          <div className="mt-6 h-2.5 w-full overflow-hidden rounded-full bg-ink-100">
            <div
              className={cx("h-full rounded-full", used > 1 ? "bg-rose" : used > 0.85 ? "bg-marigold" : "bg-note")}
              style={{ width: `${Math.min(used, 1) * 100}%` }}
            />
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-4 text-[15px]">
            <div>
              <dt className="text-ink-500">Spent in {label}</dt>
              <dd className="figures mt-0.5 text-lg font-semibold">{formatMoney(spent, currency)}</dd>
            </div>
            <div>
              <dt className="text-ink-500">{left >= 0 ? "Left" : "Over by"}</dt>
              <dd className={cx("figures mt-0.5 text-lg font-semibold", left < 0 ? "text-rose" : "text-note")}>
                {formatMoney(Math.abs(left), currency)}
              </dd>
            </div>
          </dl>
          {isCurrent && <DailyAllowance left={left} currency={currency} />}
          {categories.length > 0 && (
            <div className="mt-6">
              <p className="text-[14px] font-semibold text-ink-600">Biggest spends in {label}</p>
              <ul className="mt-2.5 space-y-2.5">
                {categories.slice(0, 3).map((c) => (
                  <li key={c.name} className="text-[14.5px]">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} aria-hidden="true" />
                        {c.name}
                      </span>
                      <span className="figures font-semibold">{formatMoney(c.value, currency)}</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ink-50">
                      <div className="h-full rounded-full" style={{ width: `${Math.max(4, (c.value / Math.max(spent, 1)) * 100)}%`, background: c.color }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="mt-auto pt-6 text-[14.5px] text-ink-500">
            Not sure what your budget should be? Try the{" "}
            <Link to="/tools/budget-planner" className="font-semibold text-lavender-dark underline-offset-4 hover:underline">
              50/30/20 planner
            </Link>
            .
          </p>
        </>
      )}
    </Panel>
  );
}

function DailyAllowance({ left, currency }) {
  const now = new Date();
  const daysLeft = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() - now.getDate() + 1;
  return (
    <div className="mt-5 rounded-control bg-paper px-4 py-3 text-[15px]">
      {left > 0 ? (
        <>
          You can spend about <span className="figures font-semibold">{formatMoney(Math.floor(left / daysLeft), currency)}</span> a day for the {daysLeft}{" "}
          {daysLeft === 1 ? "day" : "days"} left this month.
        </>
      ) : (
        <>You’ve used this month’s budget. Anything else you spend comes out of savings.</>
      )}
    </div>
  );
}

function AddExpense({ currency, onAdd, picks }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(todayISO());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const n = toNumber(amount);
    if (!name.trim()) return setError("Say what the money was spent on.");
    if (!(n > 0)) return setError("Enter an amount greater than zero.");
    setBusy(true);
    setError("");
    const entry = { name: name.trim(), amount: n, date: date || todayISO() };
    entry.category = category || categoryOf(entry);
    try {
      await onAdd(entry);
      setName("");
      setAmount("");
      setCategory("");
    } catch (err) {
      setError(err.message || "The expense couldn't be saved. Try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Panel id="add-expense" className="scroll-mt-24 p-6">
      <PanelTitle title="Log an expense" description="Leave the category blank and we’ll pick one from the name. Each one earns 5 XP (up to 3 a day)." />
      {picks.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Quick add">
          {picks.map((q) => (
            <button
              key={q.name}
              type="button"
              className="chip chip-off py-1.5 text-[14px]"
              onClick={() => {
                setName(q.name);
                setCategory(q.category || "");
                if (q.amount) setAmount(String(q.amount));
                document.getElementById(q.amount ? "exp-date" : "exp-amount")?.focus();
              }}
            >
              {q.name}
              {q.amount ? <span className="figures text-ink-500">{formatMoney(q.amount, currency)}</span> : null}
            </button>
          ))}
        </div>
      )}
      <form onSubmit={submit} className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field label="Spent on" htmlFor="exp-name" className="sm:col-span-2">
          <input id="exp-name" className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Groceries" maxLength={80} />
        </Field>
        <Field label={`Amount (${currency})`} htmlFor="exp-amount">
          <input id="exp-amount" inputMode="decimal" className="field figures" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0" />
        </Field>
        <Field label="Date" htmlFor="exp-date">
          <input id="exp-date" type="date" className="field figures" value={date} max={todayISO()} onChange={(e) => setDate(e.target.value)} />
        </Field>
        <Field label="Category" htmlFor="exp-cat" className="sm:col-span-2">
          <select id="exp-cat" className="field" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">Pick for me</option>
            {EXPENSE_CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        {error && <p className="text-sm text-rose sm:col-span-2">{error}</p>}
        <div className="sm:col-span-2">
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? <Spinner /> : <Plus className="h-4 w-4" aria-hidden="true" />} Add expense
          </button>
        </div>
      </form>
    </Panel>
  );
}

export default function Finances() {
  const { profile, profileLoading, getProfile } = useSession();
  const { reward } = useRewards();
  const { updateProfile } = useSession();
  const [params, setParams] = useSearchParams();
  const currency = profile.currency || "USD";
  const expenses = useMemo(() => (Array.isArray(profile.expenses) ? profile.expenses : []), [profile.expenses]);
  const budget = hasNumber(profile.budget) ? toNumber(profile.budget) : 0;
  const currentKey = monthKeyOf(new Date());
  const [month, setMonth] = useState(currentKey);
  const keyFor = (e) => {
    const d = parseDate(e.date);
    return d ? monthKeyOf(d) : currentKey;
  };
  const earliest = expenses.reduce((min, e) => (keyFor(e) < min ? keyFor(e) : min), currentKey);
  const label = monthLabel(month, { month: "long" });

  // ?add=1 (from the dashboard or the command menu) jumps to the form.
  useEffect(() => {
    if (!params.get("add")) return;
    setParams({}, { replace: true });
    // Not cancelled on re-run: clearing the param re-runs this effect.
    setTimeout(() => {
      document.getElementById("add-expense")?.scrollIntoView({ block: "center" });
      document.getElementById("exp-name")?.focus({ preventScroll: true });
    }, 60);
  }, [params, setParams]);

  const monthExpenses = useMemo(
    () => expenses.map((e, index) => ({ ...e, index })).filter((e) => keyFor(e) === month),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [expenses, month]
  );
  const spent = sum(monthExpenses);

  // Passbook rows for the month: the budget left after each entry, newest first.
  const rows = useMemo(() => {
    const ordered = monthExpenses
      .map((e) => ({ ...e, when: parseDate(e.date)?.getTime() ?? 0 }))
      .sort((a, b) => a.when - b.when || a.index - b.index);
    let balance = budget;
    return ordered.map((e) => ({ ...e, balance: (balance -= toNumber(e.amount)) })).reverse();
  }, [monthExpenses, budget]);

  const byCategory = spendingByCategory(monthExpenses);
  const top = byCategory[0]?.value || 1;
  const picks = useMemo(() => quickPicks(expenses), [expenses]);

  const saveList = (list) => updateProfile({ expenses: list, moneySpent: sum(list) });

  const addExpense = async (entry) => {
    const list = [...(Array.isArray(getProfile().expenses) ? getProfile().expenses : []), entry];
    const { gained } = await reward("expense", { label: `Added ${entry.name}`, extra: { expenses: list, moneySpent: sum(list) } });
    if (!gained) toast.success(`Added ${entry.name}`);
    const key = keyFor(entry);
    if (key !== month) setMonth(key);
  };

  const removeExpense = async (index) => {
    const removed = expenses[index];
    const next = expenses.filter((_, i) => i !== index);
    try {
      await saveList(next);
      toast(
        ({ closeToast }) => (
          <div className="flex items-center justify-between gap-4">
            <span>Removed {removed.name}</span>
            <button
              type="button"
              className="font-semibold text-lavender-dark hover:underline"
              onClick={() => {
                saveList([...next.slice(0, index), removed, ...next.slice(index)]).catch(() => toast.error("Couldn't restore it. Add it again."));
                closeToast();
              }}
            >
              Undo
            </button>
          </div>
        ),
        { autoClose: 6000 }
      );
    } catch {
      toast.error("That expense couldn't be removed. Try again.");
    }
  };

  if (profileLoading) {
    return (
      <div className="flex items-center gap-3 text-ink-500">
        <Spinner /> Loading your budget
      </div>
    );
  }

  return (
    <>
      <PageHeader
        title="Budget"
        description="Set what you plan to spend each month and log purchases as they happen. Your balance updates after every entry."
        actions={
          expenses.length > 0 && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => exportCsv(expenses, currency)}>
              <Download className="h-4 w-4" aria-hidden="true" /> Export CSV
            </button>
          )
        }
      />

      {!profile.currency && (
        <Notice tone="info" className="mb-6">
          Amounts are shown in US dollars. You can switch to rupees or another currency in your profile.
        </Notice>
      )}

      <div className="mb-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-full border border-ink-100 bg-white p-1">
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full text-ink-600 hover:bg-ink-50 disabled:opacity-30"
            onClick={() => setMonth((m) => shiftMonth(m, -1))}
            disabled={month <= earliest}
            aria-label="Previous month"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <p className="min-w-[9.5rem] text-center text-[15.5px] font-semibold" aria-live="polite">
            {monthLabel(month)}
          </p>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full text-ink-600 hover:bg-ink-50 disabled:opacity-30"
            onClick={() => setMonth((m) => shiftMonth(m, 1))}
            disabled={month >= currentKey}
            aria-label="Next month"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        {month !== currentKey && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setMonth(currentKey)}>
            Back to this month
          </button>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <BudgetPanel
          budget={budget}
          spent={spent}
          currency={currency}
          label={label}
          isCurrent={month === currentKey}
          categories={byCategory}
          onSave={(n) => updateProfile({ budget: n })}
        />
        <AddExpense currency={currency} onAdd={addExpense} picks={picks} />
      </div>

      {expenses.length > 0 && (
        <div className="mt-6">
          <TrendPanel expenses={expenses} budget={budget} month={month} currency={currency} keyFor={keyFor} onPick={setMonth} />
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Panel className="overflow-hidden">
          <div className="p-6 pb-4">
            <PanelTitle title="Passbook" description={`${label}: every expense, with the budget left after each one`} />
          </div>
          {rows.length === 0 ? (
            <EmptyState icon={Receipt} title={expenses.length ? `Nothing logged in ${label}` : "No expenses yet"}>
              {expenses.length ? "Pick another month above, or log something new." : "Add your first one above. Small purchases count too: they add up fastest."}
            </EmptyState>
          ) : (
            <div className="scrollbar-thin max-h-[560px] overflow-auto">
              <table className="w-full min-w-[560px] text-[15px]">
                <thead className="sticky top-0 bg-white">
                  <tr className="border-y border-ink-100 text-left text-[13px] text-ink-500">
                    <th scope="col" className="px-6 py-2.5 font-medium">Date</th>
                    <th scope="col" className="py-2.5 font-medium">Spent on</th>
                    <th scope="col" className="py-2.5 text-right font-medium">Amount</th>
                    <th scope="col" className="px-4 py-2.5 text-right font-medium">Balance</th>
                    <th scope="col" className="w-12 pr-4"><span className="sr-only">Remove</span></th>
                  </tr>
                </thead>
                <tbody className="figures">
                  {rows.map((e) => {
                    const cat = categoryOf(e);
                    return (
                      <tr key={`${e.index}-${e.name}-${e.amount}`} className="group border-b border-ink-100 last:border-0">
                        <td className="whitespace-nowrap px-6 py-3 text-ink-500">{parseDate(e.date) ? formatDate(e.date, { day: "numeric", month: "short" }) : "No date"}</td>
                        <td className="py-3">
                          <span className="flex items-center gap-2.5">
                            <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: CATEGORY_COLORS[cat] }} aria-hidden="true" />
                            <span className="truncate font-medium">{e.name}</span>
                            <span className="hidden text-[14px] text-ink-500 sm:inline">{cat}</span>
                          </span>
                        </td>
                        <td className="whitespace-nowrap py-3 text-right text-rose">−{formatMoney(e.amount, currency)}</td>
                        <td className={cx("whitespace-nowrap px-4 py-3 text-right font-semibold", e.balance < 0 && "text-rose")}>
                          {budget > 0 ? formatMoney(e.balance, currency) : "—"}
                        </td>
                        <td className="pr-4 text-right">
                          <button
                            type="button"
                            onClick={() => removeExpense(e.index)}
                            className="rounded-md p-1.5 text-ink-400 opacity-60 transition hover:bg-rose-tint hover:text-rose focus:opacity-100 group-hover:opacity-100"
                            aria-label={`Remove ${e.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Panel>

        <Panel className="p-6">
          <PanelTitle title="By category" description={label} />
          {byCategory.length === 0 ? (
            <p className="mt-4 text-[15px] text-ink-500">Categories appear once you log spending.</p>
          ) : (
            <ul className="mt-5 space-y-4">
              {byCategory.map((c) => (
                <li key={c.name}>
                  <div className="mb-1.5 flex items-baseline justify-between text-[15px]">
                    <span>{c.name}</span>
                    <span className="figures font-medium">
                      {formatMoney(c.value, currency)} <span className="font-normal text-ink-500">({Math.round((c.value / spent) * 100)}%)</span>
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-ink-100">
                    <div className="h-2 rounded-full" style={{ width: `${(c.value / top) * 100}%`, background: c.color }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
          {spent > 0 && (
            <p className="mt-6 border-t border-ink-100 pt-4 text-[14.5px] text-ink-500">
              {label} total: <span className="figures font-semibold text-ink">{formatMoney(spent, currency)}</span> across {rows.length}{" "}
              {rows.length === 1 ? "entry" : "entries"}.
            </p>
          )}
        </Panel>
      </div>
    </>
  );
}
