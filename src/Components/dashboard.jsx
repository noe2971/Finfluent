// Overview: today's question, this month's money, the health score,
// goals, practice investing and learning, all in one place.

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleCheck,
  Flame,
  GraduationCap,
  PiggyBank,
  Plus,
  Receipt,
  RefreshCw,
  Scale,
  Sparkles,
  TrendingUp,
  Wallet,
  X,
} from "lucide-react";
import { toast } from "react-toastify";
import { useSession } from "../lib/session";
import { useRewards } from "../lib/rewards";
import { ask, aiErrorMessage } from "../lib/ai";
import { firstName, formatDate, formatMoney, greeting, hasNumber, toNumber, parseDate, todayISO } from "../lib/format";
import { profileCompleteness, profileForAI, spendingByCategory, categoryOf, CATEGORY_COLORS } from "../lib/money";
import { LESSONS, cleanCompleted } from "../lib/lessons";
import { LESSON_CONTENT, questionForDay } from "../lib/lessonContent";
import { dailyState, goalsList, levelInfo, quizScores, QUIZ_PASS, streak as streakOf, totalXp } from "../lib/progress";
import { moneyScore, expensesInMonth } from "../lib/score";
import { goalStatus, GOAL_ICONS } from "./goals";
import { ScoreDial } from "../ui/ScoreDial";
import { AiText, cx, EducationalNote, EmptyState, Notice, Panel, PanelTitle, ProgressBar, Ring, Spinner } from "../ui";
import { GuillocheBand } from "../ui/Guilloche";

function StatusChips({ profile }) {
  const xp = totalXp(profile);
  const info = levelInfo(xp);
  const s = streakOf(profile);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Link to="/achievements" className="inline-flex items-center gap-2 rounded-full border border-ink-100 bg-white py-1.5 pl-1.5 pr-3.5 text-[14.5px] font-medium hover:border-ink-200">
        <span className="numeral grid h-7 w-7 place-items-center rounded-full bg-marigold text-[13px] text-ink-950">{info.level}</span>
        {info.title}
        <span className="figures text-ink-500">{xp.toLocaleString()} XP</span>
      </Link>
      <Link
        to="/achievements"
        className={cx(
          "inline-flex items-center gap-1.5 rounded-full border py-1.5 pl-3 pr-3.5 text-[14.5px] font-medium",
          s.current ? "border-marigold/40 bg-marigold-tint text-marigold-dark" : "border-ink-100 bg-white text-ink-600"
        )}
      >
        <Flame className="h-4 w-4" style={s.activeToday ? { animation: "flame 1.6s ease-in-out infinite" } : undefined} aria-hidden="true" />
        {s.current ? `${s.current}-day streak` : "No streak yet"}
      </Link>
    </div>
  );
}

function Checklist({ profile, onDismiss }) {
  const steps = [
    { label: "Complete your profile", to: "/profile", done: profileCompleteness(profile) >= 80 },
    { label: "Set a monthly budget", to: "/finances", done: toNumber(profile.budget) > 0 },
    { label: "Finish your first lesson", to: "/lessons", done: cleanCompleted(profile.completedLessonIds).length > 0 },
    { label: "Create a savings goal", to: "/goals?new=1", done: goalsList(profile).length > 0 },
    { label: "Find your money personality", to: "/personality", done: !!profile.personality?.type },
    { label: "Make a practice trade", to: "/practice", done: (profile.practice?.trades?.length ?? 0) > 0 },
  ];
  const done = steps.filter((s) => s.done).length;
  if (done === steps.length) return null;
  return (
    <Panel className="mb-6 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <Ring value={done / steps.length} size={52} stroke={5} tone="note" label={`${done} of ${steps.length} steps done`}>
            <span className="figures text-[13px] font-semibold">
              {done}/{steps.length}
            </span>
          </Ring>
          <div>
            <h2 className="font-sans text-[18px] font-semibold tracking-normal">Get set up</h2>
            <p className="text-[15px] text-ink-500">Six quick steps. Each one earns XP and makes your plan sharper.</p>
          </div>
        </div>
        <button type="button" onClick={onDismiss} className="rounded-control p-1.5 text-ink-400 hover:bg-ink-50 hover:text-ink" aria-label="Hide setup steps">
          <X className="h-5 w-5" />
        </button>
      </div>
      <ol className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((s) => (
          <li key={s.label}>
            <Link
              to={s.to}
              className={cx(
                "flex items-center gap-3 rounded-control border px-3.5 py-3 text-[15px] transition-colors",
                s.done ? "border-transparent bg-note-tint/60 text-ink-500" : "border-ink-100 bg-white font-medium hover:border-ink-300"
              )}
            >
              {s.done ? (
                <CircleCheck className="h-5 w-5 shrink-0 text-note" aria-hidden="true" />
              ) : (
                <span className="h-5 w-5 shrink-0 rounded-full border-2 border-ink-200" aria-hidden="true" />
              )}
              <span className={cx("flex-1", s.done && "line-through decoration-ink-300")}>{s.label}</span>
              {!s.done && <ArrowRight className="h-4 w-4 text-ink-400" aria-hidden="true" />}
              <span className="sr-only">{s.done ? "(done)" : ""}</span>
            </Link>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

function DailyQuestion({ profile }) {
  const { reward } = useRewards();
  const today = todayISO();
  const question = useMemo(() => questionForDay(today), [today]);
  const qid = `${question.lessonId}-${question.index}`;
  const saved = dailyState(profile).question;
  const answeredToday = saved?.id === qid ? saved : null;
  const [picked, setPicked] = useState(null);
  const choice = answeredToday ? answeredToday.choice : picked;
  const answered = choice !== null && choice !== undefined;
  const right = choice === question.answer;
  const lesson = LESSONS[question.lessonId];

  const answer = async (i) => {
    if (answered) return;
    setPicked(i);
    const correct = i === question.answer;
    try {
      await reward(correct ? "daily-correct" : "daily-wrong", {
        label: correct ? "Daily question" : "Daily question: thanks for trying",
        question: { id: qid, choice: i, correct },
      });
    } catch {
      toast.error("Your answer couldn't be saved.");
    }
  };

  return (
    <Panel id="daily" className="flex scroll-mt-24 flex-col p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="tag bg-lavender-tint text-lavender-dark">Question of the day</span>
        <span className="text-[14px] text-ink-500">{answered ? (right ? "+15 XP earned" : "+5 XP for trying") : "Answer for 15 XP"}</span>
      </div>
      <p className="mt-4 font-display text-[21px] font-semibold leading-snug sm:text-[23px]">{question.q}</p>
      <div className="mt-4 grid gap-2" role="group" aria-label="Answers">
        {question.options.map((option, i) => {
          const isAnswer = i === question.answer;
          const isPicked = i === choice;
          return (
            <button
              key={option}
              type="button"
              disabled={answered}
              onClick={() => answer(i)}
              className={cx(
                "flex items-center gap-3 rounded-control border px-3.5 py-2.5 text-left text-[15px] font-medium transition",
                !answered && "border-ink-200 bg-white hover:border-lavender-dark hover:bg-lavender-tint/40",
                answered && isAnswer && "border-note bg-note-tint text-ink",
                answered && isPicked && !isAnswer && "border-rose bg-rose-tint text-ink",
                answered && !isAnswer && !isPicked && "border-ink-100 text-ink-400"
              )}
            >
              <span
                className={cx(
                  "grid h-6 w-6 shrink-0 place-items-center rounded-full border text-[12.5px] font-bold",
                  answered && isAnswer ? "border-note bg-note text-white" : answered && isPicked ? "border-rose bg-rose text-white" : "border-ink-200 text-ink-500"
                )}
                aria-hidden="true"
              >
                {answered && isAnswer ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : answered && isPicked ? <X className="h-3.5 w-3.5" strokeWidth={3} /> : String.fromCharCode(65 + i)}
              </span>
              {option}
            </button>
          );
        })}
      </div>
      <div aria-live="polite" className="mt-3">
        {answered && (
          <p className="text-[15px] leading-relaxed text-ink-700" style={{ animation: "fade-up .3s ease-out both" }}>
            <span className={cx("font-semibold", right ? "text-note" : "text-rose")}>{right ? "Correct. " : "Not quite. "}</span>
            {question.why}
          </p>
        )}
      </div>
      <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-[14.5px]">
        <span className="text-ink-500">{answered ? "A new question tomorrow." : `From “${lesson.title}”`}</span>
        <Link to={`/learn/${lesson.slug}`} className="font-semibold text-lavender-dark hover:underline">
          Open the lesson
        </Link>
      </div>
    </Panel>
  );
}

function ScorePanel({ profile }) {
  const score = moneyScore(profile);
  return (
    <Panel className="flex flex-col p-6">
      <PanelTitle
        title="Money health score"
        description="Spend, save, borrow and plan, out of 100"
        action={
          <Link to="/health" className="btn btn-ghost btn-sm">
            Plan <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      {!score.enoughData ? (
        <div className="flex flex-1 flex-col justify-center py-6 text-center">
          <p className="text-[15px] text-ink-600">Add your income and monthly costs to see your score.</p>
          <Link to="/profile" className="btn btn-secondary btn-sm mx-auto mt-4">
            Add them to your profile
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-4 grid items-center gap-6 sm:grid-cols-[200px_1fr]">
            <div className="mx-auto">
              <ScoreDial score={score.total} band={score.band} size={200} />
            </div>
            <ul className="space-y-3">
              {score.pillars.map((p) => (
                <li key={p.key}>
                  <div className="mb-1 flex items-baseline justify-between text-[14.5px]">
                    <span className="font-medium">{p.label}</span>
                    <span className="figures text-ink-500">
                      {p.score}/{p.max}
                    </span>
                  </div>
                  <ProgressBar value={p.score / p.max} tone={p.score >= 20 ? "note" : p.score >= 10 ? "marigold" : "rose"} label={`${p.label} score`} />
                </li>
              ))}
            </ul>
          </div>
          {score.nextStep && (
            <Link to={score.nextStep.to} className="mt-5 flex items-start gap-3 rounded-control bg-paper px-4 py-3 text-[15px] hover:bg-paper-deep">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-lavender-dark" aria-hidden="true" />
              <span>
                <span className="font-semibold">Your next step: </span>
                {score.nextStep.text}
              </span>
            </Link>
          )}
        </>
      )}
    </Panel>
  );
}

function MonthStrip({ profile, currency }) {
  const budget = toNumber(profile.budget);
  const monthExpenses = expensesInMonth(profile.expenses);
  const spent = monthExpenses.reduce((s, e) => s + toNumber(e.amount), 0);
  const income = toNumber(profile.salary) / 12;
  const left = budget - spent;
  const used = budget > 0 ? spent / budget : 0;
  const now = new Date();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const daysLeft = daysInMonth - now.getDate() + 1;
  const perDay = left > 0 ? left / daysLeft : 0;
  const month = now.toLocaleDateString(undefined, { month: "long" });

  if (!hasNumber(profile.budget) || budget <= 0) {
    return (
      <Panel className="overflow-hidden">
        <EmptyState
          icon={Wallet}
          title="Set a monthly budget to see where you stand"
          action={
            <Link to="/finances" className="btn btn-primary">
              Set your budget
            </Link>
          }
        >
          Your budget is the number everything else on this page is measured against.
        </EmptyState>
      </Panel>
    );
  }

  return (
    <section className="grain relative overflow-hidden rounded-panel bg-ink text-paper" aria-label={`${month} budget`}>
      <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <p className="text-[15px] text-ink-200">{left >= 0 ? `Left to spend in ${month}` : `Over budget in ${month}`}</p>
          <p className={cx("numeral mt-2 text-[52px] sm:text-[64px]", left < 0 && "text-rose-light")}>{formatMoney(Math.abs(left), currency)}</p>
          {left > 0 && (
            <p className="mt-2 text-[15px] text-ink-200">
              About <span className="figures font-semibold text-paper">{formatMoney(Math.floor(perDay), currency)}</span> a day for the {daysLeft}{" "}
              {daysLeft === 1 ? "day" : "days"} left.
            </p>
          )}
          <div className="mt-6 max-w-md">
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className={cx("h-full rounded-full transition-[width] duration-700", used > 1 ? "bg-rose" : used > 0.85 ? "bg-marigold" : "bg-note-light")}
                style={{ width: `${Math.min(used, 1) * 100}%` }}
              />
            </div>
            <p className="figures mt-2 text-[14.5px] text-ink-200">
              {Math.round(used * 100)}% of your {formatMoney(budget, currency)} budget used
            </p>
          </div>
        </div>
        <dl className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div>
            <dt className="text-[14px] text-ink-300">Budget</dt>
            <dd className="numeral mt-1 text-[19px] sm:text-[21px]">{formatMoney(budget, currency, { compact: budget >= 1e6 })}</dd>
          </div>
          <div>
            <dt className="text-[14px] text-ink-300">Spent</dt>
            <dd className="numeral mt-1 text-[19px] sm:text-[21px]">{formatMoney(spent, currency, { compact: spent >= 1e6 })}</dd>
          </div>
          <div>
            <dt className="text-[14px] text-ink-300">Income</dt>
            <dd className="numeral mt-1 text-[19px] sm:text-[21px]">{income > 0 ? formatMoney(income, currency, { compact: income >= 1e6 }) : "—"}</dd>
          </div>
        </dl>
      </div>
      <GuillocheBand className="relative h-8 w-full" color="#2FA47F" opacity={0.3} />
    </section>
  );
}

function GoalsPanel({ profile, currency }) {
  const goals = goalsList(profile);
  const open = goals.filter((g) => goalStatus(g).state !== "done").slice(0, 3);
  return (
    <Panel className="flex flex-col p-6">
      <PanelTitle
        title="Savings goals"
        action={
          <Link to="/goals" className="btn btn-ghost btn-sm">
            All <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      {goals.length === 0 ? (
        <div className="flex flex-1 flex-col items-start justify-center py-4">
          <PiggyBank className="h-8 w-8 text-ink-300" aria-hidden="true" />
          <p className="mt-3 text-[15px] text-ink-600">Name something you’re saving for and we’ll work out the monthly amount.</p>
          <Link to="/goals?new=1" className="btn btn-secondary btn-sm mt-4">
            <Plus className="h-4 w-4" aria-hidden="true" /> Create a goal
          </Link>
        </div>
      ) : (
        <ul className="mt-4 space-y-4">
          {(open.length ? open : goals.slice(0, 3)).map((g) => {
            const st = goalStatus(g);
            const Icon = GOAL_ICONS[g.icon] ?? PiggyBank;
            return (
              <li key={g.id}>
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-paper">
                    <Icon className="h-[18px] w-[18px] text-ink-600" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2 text-[15px]">
                      <span className="truncate font-medium">{g.name}</span>
                      <span className="figures shrink-0 text-ink-500">{Math.round(st.progress * 100)}%</span>
                    </div>
                    <ProgressBar value={st.progress} tone={st.state === "behind" || st.state === "late" ? "marigold" : "note"} label={`${g.name} progress`} className="mt-1.5" />
                    <p className="figures mt-1 text-[13.5px] text-ink-500">
                      {formatMoney(toNumber(g.saved), currency)} of {formatMoney(toNumber(g.target), currency)}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}

function NetWorthPanel({ profile, currency }) {
  const history = Array.isArray(profile.netWorth?.history) ? [...profile.netWorth.history].sort((a, b) => String(a.month).localeCompare(String(b.month))) : [];
  const last = history[history.length - 1];
  const prev = history[history.length - 2];
  const net = last ? toNumber(last.own) - toNumber(last.owe) : null;
  const change = last && prev ? net - (toNumber(prev.own) - toNumber(prev.owe)) : null;
  const monthLabel = (ym) => {
    const [y, m] = String(ym).split("-").map(Number);
    return new Date(y, m - 1, 1).toLocaleDateString(undefined, { month: "long" });
  };
  return (
    <Panel className="flex flex-col p-6">
      <PanelTitle
        title="Net worth"
        action={
          <Link to="/net-worth" className="btn btn-ghost btn-sm">
            {last ? "Update" : "Open"} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      {net == null ? (
        <div className="flex flex-1 flex-col items-start justify-center py-4">
          <Scale className="h-8 w-8 text-ink-300" aria-hidden="true" />
          <p className="mt-3 text-[15px] text-ink-600">Add up what you own and what you owe. One number that shows real progress, month by month.</p>
          <Link to="/net-worth" className="btn btn-secondary btn-sm mt-4">
            Work out yours
          </Link>
        </div>
      ) : (
        <div className="mt-4">
          <p className="text-[14px] text-ink-500">As of {monthLabel(last.month)}</p>
          <p className={cx("numeral mt-1 text-[32px]", net < 0 && "text-rose")}>
            {net < 0 ? "−" : ""}
            {formatMoney(Math.abs(Math.round(net)), currency)}
          </p>
          {change != null ? (
            <p className={cx("figures mt-1 text-[15px] font-semibold", change >= 0 ? "text-note" : "text-rose")}>
              {change >= 0 ? "+" : "−"}
              {formatMoney(Math.abs(Math.round(change)), currency)} <span className="font-normal text-ink-500">since {monthLabel(prev.month)}</span>
            </p>
          ) : (
            <p className="mt-1 text-[14.5px] text-ink-500">Update it next month to see the trend.</p>
          )}
        </div>
      )}
    </Panel>
  );
}

function PracticePanel({ profile }) {
  const p = profile.practice?.market ? profile.practice : null;
  const currency = p?.market === "IN" ? "INR" : "USD";
  const history = p?.history ?? [];
  const last = history[history.length - 1]?.value ?? p?.startCash;
  const pct = p ? (last / p.startCash - 1) * 100 : 0;
  const holdings = p ? Object.values(p.holdings || {}).filter((h) => toNumber(h.units) > 0).length : 0;
  return (
    <Panel className="flex flex-col p-6">
      <PanelTitle
        title="Practice portfolio"
        action={
          <Link to="/practice" className="btn btn-ghost btn-sm">
            Open <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      {!p ? (
        <div className="flex flex-1 flex-col items-start justify-center py-4">
          <TrendingUp className="h-8 w-8 text-ink-300" aria-hidden="true" />
          <p className="mt-3 text-[15px] text-ink-600">Invest pretend money at real prices and see how it feels, risk-free.</p>
          <Link to="/practice" className="btn btn-secondary btn-sm mt-4">
            Start practising
          </Link>
        </div>
      ) : (
        <div className="mt-4">
          <p className="text-[14px] text-ink-500">Value at your last visit</p>
          <p className="numeral mt-1 text-[32px]">{formatMoney(last, currency)}</p>
          <p className={cx("figures mt-1 text-[15px] font-semibold", pct >= 0 ? "text-note" : "text-rose")}>
            {pct >= 0 ? "+" : "−"}
            {Math.abs(pct).toFixed(2)}% <span className="font-normal text-ink-500">since {formatDate(p.startedAt, { day: "numeric", month: "short" })}</span>
          </p>
          <p className="mt-3 text-[14.5px] text-ink-500">
            {holdings ? `${holdings} ${holdings === 1 ? "holding" : "holdings"}, ${p.trades?.length ?? 0} trades` : "No holdings yet. Make your first trade."}
          </p>
        </div>
      )}
    </Panel>
  );
}

function LearningPanel({ profile }) {
  const done = cleanCompleted(profile.completedLessonIds);
  const scores = quizScores(profile);
  const next = LESSONS.find((l) => !done.includes(l.id)) ?? LESSONS.find((l) => LESSON_CONTENT[l.id] && (scores[l.id] ?? 0) < QUIZ_PASS);
  return (
    <Panel className="flex flex-col p-6">
      <PanelTitle
        title="Learning"
        action={
          <Link to="/lessons" className="btn btn-ghost btn-sm">
            All <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      <div className="mt-4 flex items-center gap-4">
        <Ring value={done.length / LESSONS.length} size={64} tone="lavender" label={`${done.length} of ${LESSONS.length} lessons done`}>
          <span className="figures text-[14px] font-semibold">
            {done.length}/{LESSONS.length}
          </span>
        </Ring>
        <div>
          <p className="font-semibold">{done.length === LESSONS.length ? "Every lesson finished" : `${LESSONS.length - done.length} lessons to go`}</p>
          <p className="text-[14.5px] text-ink-500">50 XP each, plus 10 per right answer</p>
        </div>
      </div>
      {next && (
        <Link to={`/learn/${next.slug}`} className="mt-auto block rounded-control bg-lavender-tint/60 px-4 py-3 hover:bg-lavender-tint">
          <span className="block text-[13.5px] text-ink-500">{done.includes(next.id) ? "Retake the quiz" : "Up next"}</span>
          <span className="mt-0.5 flex items-center justify-between gap-2 font-semibold">
            {next.title} <GraduationCap className="h-4 w-4 text-lavender-dark" aria-hidden="true" />
          </span>
        </Link>
      )}
    </Panel>
  );
}

function LastMonth({ allExpenses, spent, currency }) {
  const now = new Date();
  const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const last = expensesInMonth(allExpenses, prev).reduce((s, e) => s + toNumber(e.amount), 0);
  if (!last) return null;
  // Compare like with like: last month up to the same day.
  const sameDay = expensesInMonth(allExpenses, prev)
    .filter((e) => (parseDate(e.date)?.getDate() ?? 99) <= now.getDate())
    .reduce((s, e) => s + toNumber(e.amount), 0);
  const diff = spent - sameDay;
  const name = prev.toLocaleDateString(undefined, { month: "long" });
  return (
    <p className="mt-5 border-t border-ink-100 pt-4 text-[14.5px] text-ink-600">
      {diff === 0 ? (
        <>Exactly the same as by this point in {name}.</>
      ) : (
        <>
          <span className={cx("figures font-semibold", diff > 0 ? "text-rose" : "text-note")}>
            {formatMoney(Math.abs(diff), currency)} {diff > 0 ? "more" : "less"}
          </span>{" "}
          than by this point in {name}.
        </>
      )}{" "}
      {name} in total: <span className="figures font-semibold text-ink">{formatMoney(last, currency)}</span>.
    </p>
  );
}

function SpendingPanel({ expenses, allExpenses, currency }) {
  const data = spendingByCategory(expenses);
  const total = data.reduce((s, d) => s + d.value, 0);
  const month = new Date().toLocaleDateString(undefined, { month: "long" });
  return (
    <Panel className="p-6">
      <PanelTitle
        title="Where your money went"
        description={`${month}, by category`}
        action={
          <Link to="/finances" className="btn btn-ghost btn-sm">
            Budget <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      {data.length === 0 ? (
        <EmptyState
          icon={Receipt}
          title={allExpenses?.length ? `Nothing logged in ${month} yet` : "No spending tracked yet"}
          action={
            <Link to="/finances?add=1" className="btn btn-secondary btn-sm">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Log an expense
            </Link>
          }
        >
          Log what you spend and you’ll see it broken down here.
        </EmptyState>
      ) : (
        <div className="mt-4 grid items-center gap-6 sm:grid-cols-[180px_1fr]">
          <div className="relative mx-auto h-[180px] w-[180px]">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="name" innerRadius={58} outerRadius={86} paddingAngle={1.5} stroke="none" isAnimationActive={false}>
                  {data.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => formatMoney(v, currency)} contentStyle={{ borderRadius: 10, border: "1px solid #E5E4EC", fontSize: 14 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
              <div>
                <p className="numeral text-[19px]">{formatMoney(total, currency, { compact: total >= 1e5 })}</p>
                <p className="text-[13px] text-ink-500">spent</p>
              </div>
            </div>
          </div>
          <div>
          <ul className="space-y-2.5">
            {data.slice(0, 6).map((d) => (
              <li key={d.name} className="flex items-center gap-3 text-[15px]">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: d.color }} aria-hidden="true" />
                <span className="flex-1">{d.name}</span>
                <span className="figures text-ink-500">{Math.round((d.value / total) * 100)}%</span>
                <span className="figures w-24 text-right font-medium">{formatMoney(d.value, currency)}</span>
              </li>
            ))}
          </ul>
          <LastMonth allExpenses={allExpenses} spent={total} currency={currency} />
          </div>
        </div>
      )}
    </Panel>
  );
}

function RecentPanel({ expenses, currency }) {
  const recent = [...expenses]
    .map((e, i) => ({ ...e, i, when: parseDate(e.date)?.getTime() ?? 0 }))
    .sort((a, b) => b.when - a.when || b.i - a.i)
    .slice(0, 4);
  return (
    <Panel className="p-6">
      <PanelTitle title="Recent spending" />
      {recent.length === 0 ? (
        <p className="mt-4 text-[15px] text-ink-500">Nothing logged yet.</p>
      ) : (
        <ul className="mt-3 divide-y divide-ink-100">
          {recent.map((e) => {
            const cat = categoryOf(e);
            return (
              <li key={`${e.i}-${e.name}`} className="flex items-center gap-3 py-3">
                <span className="h-8 w-1 shrink-0 rounded-full" style={{ background: CATEGORY_COLORS[cat] }} aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{e.name}</p>
                  <p className="text-[14px] text-ink-500">
                    {cat}, {formatDate(e.date, { day: "numeric", month: "short" })}
                  </p>
                </div>
                <p className="figures font-medium">{formatMoney(e.amount, currency)}</p>
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}

function TipsPanel({ profile, currency, updateProfile }) {
  const saved = profile.aiTips;
  const [tips, setTips] = useState(saved?.text ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const getTips = async () => {
    setBusy(true);
    setError("");
    try {
      const text = await ask(
        `About me: ${profileForAI(profile, currency)}.\n\nGive me three short, specific things I could do this week to improve my finances or learn something useful.`,
        {
          system:
            "You are Finfluent's money coach for people learning personal finance. Reply with exactly three markdown bullet points, each one or two sentences, practical and specific to the person. Bold the first few words of each. No introduction or sign-off. Educational guidance only; do not recommend specific stocks.",
          maxTokens: 350,
        }
      );
      setTips(text);
      updateProfile({ aiTips: { text, createdAt: new Date().toISOString() } }).catch(() => {});
    } catch (err) {
      setError(aiErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Panel className="flex flex-col border-lavender/25 bg-lavender-tint/50 p-6">
      <PanelTitle
        title="Ideas for this week"
        description={saved?.createdAt && tips ? `From your AI coach, ${formatDate(saved.createdAt, { day: "numeric", month: "short" })}` : "From your AI coach"}
        action={<Sparkles className="h-5 w-5 text-lavender-dark" aria-hidden="true" />}
      />
      <div className="mt-4 flex-1">
        {error && <Notice tone="error">{error}</Notice>}
        {tips && !error && <AiText className="text-[15px]">{tips}</AiText>}
        {!tips && !error && <p className="text-[15px] text-ink-700">Get three ideas based on your profile and spending.</p>}
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <button type="button" onClick={getTips} disabled={busy} className="btn btn-primary btn-sm">
          {busy ? <Spinner /> : tips ? <RefreshCw className="h-4 w-4" aria-hidden="true" /> : <Sparkles className="h-4 w-4" aria-hidden="true" />}
          {tips ? "New ideas" : "Get ideas"}
        </button>
      </div>
      {tips && <EducationalNote className="mt-4" />}
    </Panel>
  );
}

export default function Dashboard() {
  const { user, profile, profileLoading, updateProfile } = useSession();
  const currency = profile.currency || "USD";
  const expenses = Array.isArray(profile.expenses) ? profile.expenses : [];
  const name = firstName(profile.name) || firstName(user?.displayName);

  if (profileLoading) {
    return (
      <div className="flex items-center gap-3 text-ink-500">
        <Spinner /> Loading your overview
      </div>
    );
  }

  return (
    <>
      <header className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[15px] text-ink-500">{new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}</p>
          <h1 className="mt-1 text-[34px] sm:text-[42px]">
            {greeting()}
            {name ? `, ${name}` : ""}
          </h1>
          <div className="mt-3">
            <StatusChips profile={profile} />
          </div>
        </div>
        <Link to="/finances?add=1" className="btn btn-primary self-start lg:self-auto">
          <Plus className="h-4 w-4" aria-hidden="true" /> Log an expense
        </Link>
      </header>

      {!profile.checklistDismissed && <Checklist profile={profile} onDismiss={() => updateProfile({ checklistDismissed: true }).catch(() => {})} />}

      <MonthStrip profile={profile} currency={currency} />

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <DailyQuestion profile={profile} />
        <ScorePanel profile={profile} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <SpendingPanel expenses={expensesInMonth(expenses)} allExpenses={expenses} currency={currency} />
        <RecentPanel expenses={expenses} currency={currency} />
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2 2xl:grid-cols-4">
        <GoalsPanel profile={profile} currency={currency} />
        <NetWorthPanel profile={profile} currency={currency} />
        <PracticePanel profile={profile} />
        <LearningPanel profile={profile} />
      </div>

      <div className="mt-6">
        <TipsPanel profile={profile} currency={currency} updateProfile={updateProfile} />
      </div>
    </>
  );
}
