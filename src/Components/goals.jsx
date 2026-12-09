// Savings goals: name it, price it, date it, then add money as you save.
// Stored in profile.savingsGoals as
// [{ id, name, icon, target, saved, deadline, createdAt, deposits: [{ date, amount }] }].

import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Bike,
  Gift,
  GraduationCap,
  House,
  Laptop,
  PartyPopper,
  PiggyBank,
  Plane,
  Plus,
  ShieldCheck,
  Smartphone,
  Target,
  Trash2,
} from "lucide-react";
import { toast } from "react-toastify";
import { useSession } from "../lib/session";
import { useRewards, celebrate } from "../lib/rewards";
import { formatDate, formatMoney, formatMoneyShort, parseDate, toNumber, todayISO } from "../lib/format";
import { goalsList } from "../lib/progress";
import { cx, EmptyState, PageHeader, Panel, Ring } from "../ui";

export const GOAL_ICONS = {
  piggy: PiggyBank,
  shield: ShieldCheck,
  phone: Smartphone,
  laptop: Laptop,
  plane: Plane,
  study: GraduationCap,
  bike: Bike,
  gift: Gift,
  home: House,
};

const TEMPLATES = [
  { name: "Emergency fund", icon: "shield", INR: 100000, USD: 6000, months: 12 },
  { name: "New phone", icon: "phone", INR: 30000, USD: 800, months: 6 },
  { name: "Laptop", icon: "laptop", INR: 60000, USD: 1200, months: 10 },
  { name: "A trip", icon: "plane", INR: 50000, USD: 1500, months: 8 },
  { name: "Course fees", icon: "study", INR: 80000, USD: 2000, months: 12 },
  { name: "Bike", icon: "bike", INR: 90000, USD: 900, months: 12 },
];

const monthsBetween = (from, to) => (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());

function addMonthsISO(months) {
  const d = new Date();
  d.setMonth(d.getMonth() + months);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Progress, pace and the monthly amount still needed. */
export function goalStatus(goal, now = new Date()) {
  const target = toNumber(goal.target);
  const saved = toNumber(goal.saved);
  const progress = target > 0 ? Math.min(1, saved / target) : 0;
  const left = Math.max(0, target - saved);
  if (saved >= target && target > 0) return { progress, left: 0, state: "done", label: "Reached", monthly: 0 };
  // Dates are calendar days ("2027-03-09"); parse them in local time.
  const deadline = parseDate(goal.deadline);
  if (!deadline) return { progress, left, state: "open", label: "No date set", monthly: null };
  const monthsLeft = Math.max(1, monthsBetween(now, deadline) + (deadline.getDate() >= now.getDate() ? 0 : -1));
  const monthly = left / Math.max(1, monthsLeft);
  if (deadline < now) return { progress, left, state: "late", label: "Past its date", monthly: left, monthsLeft: 0 };
  const created = (goal.createdAt && new Date(goal.createdAt)) || now;
  const span = deadline - created;
  const expected = span > 0 ? Math.min(1, (now - created) / span) : 0;
  const onTrack = progress + 0.05 >= expected;
  return { progress, left, state: onTrack ? "on" : "behind", label: onTrack ? "On track" : "Behind", monthly, monthsLeft };
}

const STATE_TONE = {
  done: "bg-note text-white",
  on: "bg-note-tint text-note-dark",
  behind: "bg-marigold-tint text-marigold-dark",
  late: "bg-rose-tint text-rose-dark",
  open: "bg-ink-50 text-ink-600",
};

function GoalForm({ currency, initial, onCancel, onSave, saving }) {
  const [form, setForm] = useState(initial);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const due = parseDate(form.deadline);
  const months = due ? Math.max(1, monthsBetween(new Date(), due) + (due.getDate() >= new Date().getDate() ? 0 : -1)) : null;
  const monthly = months ? Math.max(0, toNumber(form.target) - toNumber(form.saved)) / months : null;
  const valid = form.name.trim() && toNumber(form.target) > 0;

  return (
    <Panel className="p-6 sm:p-7" style={{ animation: "fade-up .3s ease-out both" }}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (valid) onSave(form);
        }}
      >
        <p className="text-[17px] font-semibold">New savings goal</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="g-name" className="field-label">
              What are you saving for?
            </label>
            <input id="g-name" className="field" value={form.name} onChange={set("name")} maxLength={40} placeholder="New laptop" required />
          </div>
          <div>
            <label htmlFor="g-target" className="field-label">
              Target amount ({currency})
            </label>
            <input id="g-target" className="field figures" inputMode="decimal" value={form.target} onChange={set("target")} placeholder="60000" required />
          </div>
          <div>
            <label htmlFor="g-saved" className="field-label">
              Already saved
            </label>
            <input id="g-saved" className="field figures" inputMode="decimal" value={form.saved} onChange={set("saved")} placeholder="0" />
          </div>
          <div>
            <label htmlFor="g-date" className="field-label">
              Target date
            </label>
            <input id="g-date" type="date" className="field" value={form.deadline} min={todayISO()} onChange={set("deadline")} />
          </div>
          <div>
            <p className="field-label">Icon</p>
            <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Goal icon">
              {Object.entries(GOAL_ICONS).map(([key, Icon]) => (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={form.icon === key}
                  aria-label={key}
                  onClick={() => setForm((f) => ({ ...f, icon: key }))}
                  className={cx(
                    "grid h-10 w-10 place-items-center rounded-control border transition-colors",
                    form.icon === key ? "border-ink bg-ink text-paper" : "border-ink-200 bg-white text-ink-600 hover:border-ink-300"
                  )}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
        {monthly !== null && toNumber(form.target) > 0 && (
          <p className="mt-5 rounded-control bg-lavender-tint px-4 py-3 text-[15px] text-ink-800">
            That’s <span className="figures font-semibold">{formatMoney(Math.ceil(monthly), currency)}</span> a month for {months}{" "}
            {months === 1 ? "month" : "months"}.
          </p>
        )}
        <div className="mt-6 flex flex-wrap gap-2">
          <button type="submit" className="btn btn-money" disabled={!valid || saving}>
            Create goal
          </button>
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </Panel>
  );
}

function GoalCard({ goal, currency, onDeposit, onDelete }) {
  const Icon = GOAL_ICONS[goal.icon] ?? PiggyBank;
  const status = goalStatus(goal);
  const [amount, setAmount] = useState("");
  const m = (v) => formatMoney(v, currency);
  const add = (e) => {
    e.preventDefault();
    const n = toNumber(amount);
    if (n > 0) {
      onDeposit(goal, n);
      setAmount("");
    }
  };
  return (
    <Panel className={cx("flex flex-col p-6", status.state === "done" && "border-note/40")}>
      <div className="flex items-start gap-4">
        <Ring value={status.progress} size={72} stroke={7} tone={status.state === "done" ? "note" : "lavender"} label={`${Math.round(status.progress * 100)}% saved`}>
          <Icon className="h-6 w-6 text-ink-700" aria-hidden="true" />
        </Ring>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="truncate font-sans text-[18px] font-semibold tracking-normal">{goal.name}</h2>
            <span className={cx("tag", STATE_TONE[status.state])}>{status.label}</span>
          </div>
          <p className="figures mt-1 text-[15px] text-ink-600">
            <span className="font-semibold text-ink">{m(toNumber(goal.saved))}</span> of {m(toNumber(goal.target))} ({Math.round(status.progress * 100)}%)
          </p>
          <p className="mt-1 text-[14.5px] text-ink-500">
            {status.state === "done"
              ? "Goal reached. Time to enjoy it, or set the next one."
              : status.monthly !== null && goal.deadline
              ? `${m(Math.ceil(status.monthly))} a month to reach it by ${formatDate(goal.deadline, { month: "short", year: "numeric" })}`
              : `${m(status.left)} to go`}
          </p>
        </div>
      </div>
      {status.state !== "done" && (
        <form onSubmit={add} className="mt-5 flex gap-2">
          <label htmlFor={`dep-${goal.id}`} className="sr-only">
            Amount to add to {goal.name}
          </label>
          <input
            id={`dep-${goal.id}`}
            className="field figures flex-1"
            inputMode="decimal"
            placeholder={`Add money (${currency})`}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <button type="submit" className="btn btn-primary shrink-0" disabled={!(toNumber(amount) > 0)}>
            <Plus className="h-4 w-4" aria-hidden="true" /> Add
          </button>
        </form>
      )}
      <div className="mt-4 flex items-center justify-between border-t border-ink-100 pt-3 text-[14px] text-ink-500">
        <span>{goal.deposits?.length ? `${goal.deposits.length} ${goal.deposits.length === 1 ? "deposit" : "deposits"}` : "No deposits yet"}</span>
        <button type="button" onClick={() => onDelete(goal)} className="inline-flex items-center gap-1.5 rounded-control px-2 py-1 font-medium hover:bg-rose-tint hover:text-rose-dark">
          <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
        </button>
      </div>
    </Panel>
  );
}

export default function Goals() {
  const { profile, getProfile, updateProfile } = useSession();
  const { reward } = useRewards();
  const [params, setParams] = useSearchParams();
  const currency = profile.currency || "USD";
  const inr = currency === "INR";
  const goals = useMemo(() => goalsList(profile), [profile]);
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);

  // Arriving from the goal planner: open the form already filled in.
  // From the command menu (?new=1): open an empty form.
  useEffect(() => {
    if (params.get("new")) {
      setDraft({ name: "", icon: "piggy", target: "", saved: "", deadline: addMonthsISO(12) });
      setParams({}, { replace: true });
      return;
    }
    const name = params.get("name");
    if (!name) return;
    const months = Math.max(1, Math.round(toNumber(params.get("months")) || 12));
    setDraft({ name, icon: "piggy", target: String(Math.round(toNumber(params.get("target")))), saved: params.get("saved") || "", deadline: addMonthsISO(months) });
    setParams({}, { replace: true });
  }, [params, setParams]);

  const startFrom = (t) =>
    setDraft({ name: t?.name ?? "", icon: t?.icon ?? "piggy", target: t ? String(t[inr ? "INR" : "USD"]) : "", saved: "", deadline: addMonthsISO(t?.months ?? 12) });

  const create = async (form) => {
    setSaving(true);
    const goal = {
      id: `g${Date.now().toString(36)}`,
      name: form.name.trim().slice(0, 40),
      icon: form.icon,
      target: toNumber(form.target),
      saved: toNumber(form.saved),
      deadline: form.deadline || null,
      createdAt: new Date().toISOString(),
      deposits: toNumber(form.saved) > 0 ? [{ date: todayISO(), amount: toNumber(form.saved) }] : [],
    };
    try {
      await reward("goal", { label: "Goal created", extra: { savingsGoals: [...goalsList(getProfile()), goal] } });
      setDraft(null);
    } catch {
      toast.error("The goal couldn't be saved. Try again.");
    } finally {
      setSaving(false);
    }
  };

  const deposit = async (goal, amount) => {
    const list = goalsList(getProfile());
    const updated = list.map((g) =>
      g.id === goal.id
        ? { ...g, saved: toNumber(g.saved) + amount, deposits: [...(g.deposits || []), { date: todayISO(), amount }].slice(-100) }
        : g
    );
    const reached = toNumber(goal.saved) < toNumber(goal.target) && toNumber(goal.saved) + amount >= toNumber(goal.target);
    try {
      await reward("goal-deposit", { label: `Saved towards “${goal.name}”`, extra: { savingsGoals: updated } });
      if (reached) {
        celebrate();
        toast.success(
          <span className="flex items-center gap-2">
            <PartyPopper className="h-5 w-5 text-marigold" aria-hidden="true" /> You reached “{goal.name}”!
          </span>
        );
      }
    } catch {
      toast.error("That deposit couldn't be saved. Try again.");
    }
  };

  const remove = async (goal) => {
    const before = goalsList(getProfile());
    try {
      await updateProfile({ savingsGoals: before.filter((g) => g.id !== goal.id) });
      toast(
        ({ closeToast }) => (
          <div className="flex items-center justify-between gap-4">
            <span>Deleted “{goal.name}”.</span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={async () => {
                closeToast();
                await updateProfile({ savingsGoals: [...goalsList(getProfile()), goal] }).catch(() => toast.error("Couldn't restore the goal."));
              }}
            >
              Undo
            </button>
          </div>
        ),
        { autoClose: 6000 }
      );
    } catch {
      toast.error("The goal couldn't be deleted. Try again.");
    }
  };

  const totalSaved = goals.reduce((s, g) => s + toNumber(g.saved), 0);
  const totalTarget = goals.reduce((s, g) => s + toNumber(g.target), 0);

  return (
    <div>
      <PageHeader
        title="Savings goals"
        description="Give every goal a price and a date. We'll work out the monthly amount and keep track as you save."
        actions={
          !draft && (
            <button type="button" className="btn btn-money" onClick={() => startFrom(null)}>
              <Plus className="h-4 w-4" aria-hidden="true" /> New goal
            </button>
          )
        }
      />

      {goals.length > 0 && (
        <dl className="panel mb-6 grid grid-cols-3 divide-x divide-ink-100">
          <div className="p-4 sm:p-5">
            <dt className="text-[13.5px] text-ink-500 sm:text-[14px]">Saved</dt>
            <dd className="numeral mt-1.5 text-[19px] sm:text-[28px]">{formatMoneyShort(totalSaved, currency, { style: "note" })}</dd>
          </div>
          <div className="p-4 sm:p-5">
            <dt className="text-[13.5px] text-ink-500 sm:text-[14px]">Targets</dt>
            <dd className="numeral mt-1.5 text-[19px] sm:text-[28px]">{formatMoneyShort(totalTarget, currency, { style: "note" })}</dd>
          </div>
          <div className="p-4 sm:p-5">
            <dt className="text-[13.5px] text-ink-500 sm:text-[14px]">Reached</dt>
            <dd className="numeral mt-1.5 text-[19px] sm:text-[28px]">
              {goals.filter((g) => goalStatus(g).state === "done").length} of {goals.length}
            </dd>
          </div>
        </dl>
      )}

      {draft && (
        <div className="mb-6">
          <GoalForm currency={currency} initial={draft} onCancel={() => setDraft(null)} onSave={create} saving={saving} />
        </div>
      )}

      {goals.length === 0 && !draft ? (
        <Panel>
          <EmptyState
            icon={Target}
            title="No goals yet"
            action={
              <button type="button" className="btn btn-money" onClick={() => startFrom(null)}>
                Create your first goal
              </button>
            }
          >
            Saving is easier with a target. Pick one below or make your own. Each new goal earns 20 XP.
          </EmptyState>
        </Panel>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {goals.map((g) => (
            <GoalCard key={g.id} goal={g} currency={currency} onDeposit={deposit} onDelete={remove} />
          ))}
        </div>
      )}

      {!draft && (
        <section className="mt-10" aria-labelledby="ideas">
          <h2 id="ideas" className="font-sans text-[17px] font-semibold tracking-normal">
            Quick start
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {TEMPLATES.map((t) => {
              const Icon = GOAL_ICONS[t.icon];
              return (
                <button key={t.name} type="button" className="chip chip-off py-2" onClick={() => startFrom(t)}>
                  <Icon className="h-4 w-4 text-ink-500" aria-hidden="true" /> {t.name}
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-[15px] text-ink-500">
            Not sure what to aim for? Work it out with the{" "}
            <Link to="/tools/goal-planner" className="font-semibold text-lavender-dark underline underline-offset-4">
              goal planner
            </Link>
            .
          </p>
        </section>
      )}
    </div>
  );
}
