// Action plan: the money health score, three benchmark checks, the facts
// they're based on, and an AI-written plan.

import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { RefreshCw, UserRound } from "lucide-react";
import { db } from "../config/firebase";
import { useSession } from "../lib/session";
import { ask, aiErrorMessage } from "../lib/ai";
import { formatDate, formatMoney, hasNumber, parseDate } from "../lib/format";
import { healthIndicators, monthlyCosts, profileForAI, totalDebt } from "../lib/money";
import { moneyScore } from "../lib/score";
import { ScoreDial } from "../ui/ScoreDial";
import { AiText, cx, EducationalNote, EmptyState, Notice, PageHeader, Panel, PanelTitle, ProgressBar, Skeleton, Spinner } from "../ui";

const PILLAR_INFO = {
  spend: "Staying within budget, and costs compared with income",
  save: "How much you keep, and your emergency fund",
  borrow: "What you owe compared with what you earn",
  plan: "Insurance, investing, goals and know-how",
};

function ScoreSection({ profile }) {
  const score = moneyScore(profile);
  if (!score.enoughData) return null;
  return (
    <section className="grain relative mb-8 overflow-hidden rounded-panel bg-ink-950 text-paper" aria-label="Money health score">
      <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-center">
        <div className="flex flex-col items-center text-center">
          <p className="text-[15px] font-semibold text-ink-200">Money health score</p>
          <div className="mt-3">
            <ScoreDial score={score.total} band={score.band} size={230} dark />
          </div>
          <p className="mt-3 max-w-[16rem] text-[14.5px] text-ink-200">{score.band.body}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {score.pillars.map((p) => {
            const tone = p.score >= 20 ? "bg-note-bright" : p.score >= 10 ? "bg-marigold" : "bg-rose-light";
            return (
              <div key={p.key} className="flex flex-col rounded-panel border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-semibold text-paper">{p.label}</p>
                  <p className="numeral text-[20px]">
                    {p.score}
                    <span className="text-[14px] text-ink-300">/{p.max}</span>
                  </p>
                </div>
                <p className="text-[13.5px] text-ink-300">{PILLAR_INFO[p.key]}</p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className={cx("h-full rounded-full", tone)} style={{ width: `${(p.score / p.max) * 100}%` }} />
                </div>
                {p.tips[0] ? (
                  <Link to={p.tips[0].to} className="mt-3 text-[14.5px] text-ink-100 underline decoration-white/25 underline-offset-4 hover:decoration-white">
                    {p.tips[0].text}
                  </Link>
                ) : (
                  <p className="mt-3 text-[14.5px] text-note-bright">Nothing to fix here.</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const TONE = {
  good: { bar: "note", text: "text-note", label: "On track" },
  ok: { bar: "marigold", text: "text-marigold-dark", label: "Getting there" },
  low: { bar: "rose", text: "text-rose", label: "Needs attention" },
};

const RISK = {
  Low: { cls: "bg-note-tint text-note-dark border-note/25", line: "Low" },
  Medium: { cls: "bg-marigold-tint text-marigold-dark border-marigold/40", line: "Medium" },
  High: { cls: "bg-rose-tint text-rose-dark border-rose/30", line: "High" },
};

const HASH_FIELDS = [
  "age",
  "currency",
  "salary",
  "costs",
  "budget",
  "savings",
  "savingsAmount",
  "emergencyFund",
  "emergencyFundAmount",
  "liabilities",
  "insurance",
  "bigExpenses",
  "currentInvestments",
  "desiredInvestments",
  "goals",
];

/** JSON with sorted keys, so the same data always gives the same string. */
function stableStringify(value) {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.keys(value)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${stableStringify(value[k])}`)
      .join(",")}}`;
  }
  return JSON.stringify(value ?? null);
}

/** A short fingerprint of the fields the plan depends on (FNV-1a). */
function profileHash(profile) {
  const text = stableStringify(Object.fromEntries(HASH_FIELDS.map((f) => [f, profile[f] ?? null])));
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16);
}

const RISK_LINE = /^\s*\**\s*(?:current\s+)?risk\s+level\**\s*:\s*\**\s*(high|medium|low)\b.*$/im;

function splitPlan(text) {
  const match = String(text || "").match(RISK_LINE);
  const risk = match ? match[1][0].toUpperCase() + match[1].slice(1).toLowerCase() : null;
  const body = match ? text.replace(match[0], "").trim() : String(text || "").trim();
  return { risk, body };
}

const SYSTEM = `You are Finfluent's money educator. You write clear, practical plans for people learning to manage money.
Write in plain English for a non-expert. Use real numbers from the person's details where you can, in their currency.
This is for learning: frame points as options to consider, never as instructions, and never name specific stocks, funds or products to buy.
Do not use the words "advice", "recommend" or "recommendation".`;

function planPrompt(profile, currency) {
  return `About me: ${profileForAI(profile, currency)}.

Write my money action plan in Markdown.

The very first line must be exactly one of "Risk level: Low", "Risk level: Medium" or "Risk level: High": how exposed I am to a money shock such as losing my income or a large unexpected bill.

Then write these sections, each starting with a "## " heading and containing two or three short bullet points:
## Your biggest priority
## A monthly saving target
## Your emergency fund
## Debt
## Insurance
## What to learn about investing next
## Three steps for this month
(The last section is a numbered list of three concrete steps.)

If a detail is missing, say what to add to my profile instead of guessing. Keep it under 450 words.`;
}

function Indicator({ item }) {
  const tone = TONE[item.tone];
  return (
    <div className="flex flex-col p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-sans text-[15px] font-semibold tracking-normal text-ink-700">{item.label}</h3>
        <span className={cx("text-sm font-semibold", tone.text)}>{tone.label}</span>
      </div>
      <p className="numeral mt-3 text-[40px]">{item.display}</p>
      <ProgressBar value={item.progress} tone={tone.bar} className="mt-5" label={`${item.label} compared with target`} />
      <p className="mt-2 text-sm text-ink-500">Target: {item.target}</p>
      <p className="mt-4 text-[15px] leading-relaxed text-ink-700">{item.verdict}</p>
    </div>
  );
}

function Facts({ profile, currency }) {
  const money = (v) => (hasNumber(v) ? formatMoney(v, currency) : "Not added");
  const insurance = Array.isArray(profile.insurance) ? profile.insurance : [];
  const debt = totalDebt(profile.liabilities);
  const rows = [
    ["Yearly income", money(profile.salary)],
    ["Monthly costs", monthlyCosts(profile) > 0 ? formatMoney(monthlyCosts(profile), currency) : "Not added"],
    ["Savings", profile.savings === "No" ? "None yet" : money(profile.savingsAmount)],
    ["Emergency fund", profile.emergencyFund === "No" ? "None yet" : money(profile.emergencyFundAmount)],
    ["Total debt", debt > 0 ? formatMoney(debt, currency) : "None"],
    ["Health insurance", insurance.includes("Health Insurance") ? "Yes" : "No"],
    ["Life insurance", insurance.includes("Life Insurance") ? "Yes" : "No"],
  ];
  return (
    <Panel className="p-6">
      <PanelTitle
        title="Based on"
        description="The numbers from your profile."
        action={
          <Link to="/profile" className="btn btn-ghost btn-sm">
            Edit
          </Link>
        }
      />
      <dl className="mt-4 divide-y divide-ink-100">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-4 py-2.5 text-[15px]">
            <dt className="text-ink-500">{label}</dt>
            <dd className={cx("figures text-right font-medium", (value === "Not added" || value === "No") && "text-ink-400")}>{value}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}

export default function FinancialHealth() {
  const { user, profile, profileLoading } = useSession();
  const currency = profile.currency || "USD";
  const [plan, setPlan] = useState(null); // { text, hash, date }
  const [loadingStored, setLoadingStored] = useState(true);
  const [writing, setWriting] = useState(false);
  const [error, setError] = useState("");
  const started = useRef(false);

  const indicators = healthIndicators(profile);
  const hasBasics = hasNumber(profile.salary) || monthlyCosts(profile) > 0;
  const currentHash = profileHash(profile);

  const writePlan = useCallback(async () => {
    if (!user) return;
    setWriting(true);
    setError("");
    try {
      const text = await ask(planPrompt(profile, currency), { system: SYSTEM, maxTokens: 1200, temperature: 0.4 });
      const hash = profileHash(profile);
      const date = new Date();
      setPlan({ text, hash, date });
      await setDoc(doc(db, "financialRecommendations", user.uid), { recommendations: text, profileHash: hash, timestamp: date });
    } catch (err) {
      setError(err?.response || err?.request ? aiErrorMessage(err) : "Your plan was written but couldn't be saved. It will be rewritten next time.");
    } finally {
      setWriting(false);
    }
  }, [user, profile, currency]);

  // Load the saved plan; write one the first time if the profile has enough in it.
  useEffect(() => {
    if (!user || profileLoading || started.current) return;
    started.current = true;
    (async () => {
      try {
        const snap = await getDoc(doc(db, "financialRecommendations", user.uid));
        if (snap.exists() && snap.data().recommendations) {
          const d = snap.data();
          setPlan({ text: d.recommendations, hash: d.profileHash, date: parseDate(d.timestamp) });
          setLoadingStored(false);
          return;
        }
      } catch {
        // Fall through and offer to write one.
      }
      setLoadingStored(false);
      if (hasBasics) writePlan();
    })();
  }, [user, profileLoading, hasBasics, writePlan]);

  const { risk, body } = splitPlan(plan?.text);
  const stale = plan && plan.hash !== currentHash;

  return (
    <>
      <PageHeader
        title="Action plan"
        description="Your money health score, three common benchmarks, and a plan written around your own numbers."
        actions={
          plan && (
            <button type="button" className="btn btn-secondary" onClick={writePlan} disabled={writing}>
              {writing ? <Spinner /> : <RefreshCw className="h-4 w-4" aria-hidden="true" />}
              {writing ? "Writing…" : "Rewrite plan"}
            </button>
          )
        }
      />

      {!profileLoading && !hasBasics && (
        <Notice
          tone="info"
          className="mb-8"
          action={
            <Link to="/profile" className="btn btn-primary btn-sm">
              Fill in profile
            </Link>
          }
        >
          Add your income and monthly costs to your profile to see your benchmarks and get a plan.
        </Notice>
      )}

      <ScoreSection profile={profile} />

      {indicators.length > 0 && (
        <section aria-label="Benchmarks" className="panel grid divide-y divide-ink-100 md:grid-cols-3 md:divide-x md:divide-y-0">
          {indicators.map((item) => (
            <Indicator key={item.key} item={item} />
          ))}
        </section>
      )}

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Panel className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-[28px]">Your plan</h2>
              {plan?.date && !writing && <p className="mt-1 text-sm text-ink-500">Written {formatDate(plan.date)}</p>}
            </div>
            {risk && !writing && (
              <div className={cx("rounded-control border px-4 py-2 text-right", RISK[risk].cls)}>
                <p className="text-[13px] font-medium opacity-80">Risk level</p>
                <p className="font-display text-xl leading-tight">{RISK[risk].line}</p>
              </div>
            )}
          </div>

          {risk && !writing && (
            <p className="mt-3 max-w-prose text-sm text-ink-500">
              Risk level is how exposed you are to a money shock, like losing your income or a large unexpected bill.
            </p>
          )}

          {stale && !writing && (
            <Notice
              tone="warning"
              className="mt-6"
              action={
                <button type="button" className="btn btn-primary btn-sm" onClick={writePlan}>
                  Update plan
                </button>
              }
            >
              Your profile has changed since this plan was written.
            </Notice>
          )}

          {error && (
            <Notice
              tone="error"
              className="mt-6"
              action={
                <button type="button" className="btn btn-secondary btn-sm" onClick={writePlan}>
                  Try again
                </button>
              }
            >
              {error}
            </Notice>
          )}

          <div className="mt-6">
            {loadingStored || writing ? (
              <div aria-live="polite">
                <p className="mb-5 flex items-center gap-2 text-sm text-ink-500">
                  <Spinner className="text-lavender-dark" />
                  {writing ? "Writing a plan from your numbers. This takes about ten seconds." : "Loading your plan…"}
                </p>
                <div className="space-y-3">
                  <Skeleton className="h-5 w-1/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-11/12" />
                  <Skeleton className="h-4 w-4/5" />
                  <Skeleton className="mt-6 h-5 w-1/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              </div>
            ) : plan ? (
              <AiText>{body}</AiText>
            ) : error ? null : (
              <EmptyState
                icon={UserRound}
                title="No plan yet"
                action={
                  hasBasics ? (
                    <button type="button" className="btn btn-primary" onClick={writePlan}>
                      Write my plan
                    </button>
                  ) : (
                    <Link to="/profile" className="btn btn-primary">
                      Fill in profile
                    </Link>
                  )
                }
              >
                {hasBasics
                  ? "Get a plan written around your income, costs, savings and debts."
                  : "Your plan is written from your profile, so add your income and costs first."}
              </EmptyState>
            )}
          </div>

          <EducationalNote className="mt-8 border-t border-ink-100 pt-5" />
        </Panel>

        <aside className="lg:sticky lg:top-8">
          <Facts profile={profile} currency={currency} />
          <p className="mt-4 px-1 text-[13.5px] leading-relaxed text-ink-500">
            Benchmarks are common rules of thumb. Your situation may call for different targets.
          </p>
        </aside>
      </div>
    </>
  );
}

