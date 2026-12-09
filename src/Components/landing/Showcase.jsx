// Live, working miniatures of the app for the landing page: a real quiz
// question, the coach in two languages, the budget passbook, the practice
// portfolio, the health score, a goal and a streak.

import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Flame, Sparkles, X } from "lucide-react";
import { ALL_QUESTIONS, questionForDay } from "../../lib/lessonContent";
import { LESSONS } from "../../lib/lessons";
import { formatMoney, todayISO } from "../../lib/format";
import { cx } from "../../ui";

function Tile({ title, body, className, children, dark }) {
  return (
    <div className={cx("flex flex-col overflow-hidden rounded-panel p-6 sm:p-7", className)}>
      <h3 className={cx("text-[24px] sm:text-[26px]", dark && "text-paper")}>{title}</h3>
      <p className={cx("mt-2 max-w-md text-[15.5px] leading-relaxed", dark ? "text-ink-200" : "text-ink-600")}>{body}</p>
      <div className="mt-6 flex flex-1 flex-col">{children}</div>
    </div>
  );
}

function QuizTile() {
  const [question, setQuestion] = useState(() => questionForDay(todayISO()));
  const [picked, setPicked] = useState(null);
  const lesson = LESSONS[question.lessonId];
  const answered = picked !== null;
  const right = picked === question.answer;

  const another = () => {
    let next = question;
    while (next === question) next = ALL_QUESTIONS[Math.floor(Math.random() * ALL_QUESTIONS.length)];
    setQuestion(next);
    setPicked(null);
  };

  return (
    <Tile
      title="Learn in five-minute bites"
      body="Every lesson ends with a short quiz. Get it right, earn XP, keep your streak going. Here's today's question."
      className="border border-ink-100 bg-white lg:col-span-3 lg:row-span-2"
    >
      <div className="flex flex-1 flex-col rounded-[14px] border border-lavender/25 bg-lavender-tint/60 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="tag bg-white text-lavender-dark">Question of the day</span>
          <span className="text-[14px] text-ink-500">From “{lesson.title}”</span>
        </div>
        <p className="mt-4 font-display text-[22px] font-semibold leading-snug sm:text-[24px]">{question.q}</p>
        <div className="mt-5 grid gap-2.5" role="group" aria-label="Answers">
          {question.options.map((option, i) => {
            const isAnswer = i === question.answer;
            const isPicked = i === picked;
            return (
              <button
                key={option}
                type="button"
                disabled={answered}
                onClick={() => setPicked(i)}
                className={cx(
                  "flex items-center gap-3 rounded-control border bg-white px-4 py-3 text-left text-[15.5px] font-medium transition",
                  !answered && "border-ink-200 hover:-translate-y-px hover:border-lavender-dark hover:shadow-lift",
                  answered && isAnswer && "border-note bg-note-tint text-ink",
                  answered && isPicked && !isAnswer && "border-rose bg-rose-tint text-ink",
                  answered && !isAnswer && !isPicked && "border-ink-100 text-ink-400"
                )}
              >
                <span
                  className={cx(
                    "grid h-6 w-6 shrink-0 place-items-center rounded-full border text-[13px] font-bold",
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
        <div aria-live="polite" className="mt-4 min-h-[7.5rem]">
          {!answered && (
            <div className="grid h-[7.5rem] place-items-center rounded-control border border-dashed border-lavender/40 px-5 text-center">
              <p className="text-[15px] leading-relaxed text-ink-500">Pick an answer to see why it’s right, the way every lesson quiz explains itself.</p>
            </div>
          )}
          {answered && (
            <div style={{ animation: "fade-up .35s ease-out both" }}>
              <p className="text-[15.5px] leading-relaxed text-ink-800">
                <span className={cx("font-semibold", right ? "text-note" : "text-rose")}>{right ? "Correct. " : "Not quite. "}</span>
                {question.why}
              </p>
              {right && <p className="mt-2 text-[14px] text-ink-500">Signed in, that answer earns you 15 XP.</p>}
            </div>
          )}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-4">
          <button type="button" onClick={another} className="btn btn-secondary btn-sm">
            Another question
          </button>
          <Link to={`/learn/${lesson.slug}`} className="btn btn-ghost btn-sm text-lavender-dark">
            Take the lesson
          </Link>
        </div>
      </div>
    </Tile>
  );
}

const COACH = {
  en: {
    q: "What's a SIP?",
    a: "A SIP (systematic investment plan) puts a fixed amount into a mutual fund every month. It builds the habit, and because you buy at different prices, the market's ups and downs even out over time.",
  },
  hi: {
    q: "SIP क्या होता है?",
    a: "SIP (सिस्टमैटिक इन्वेस्टमेंट प्लान) में आप हर महीने एक तय रकम म्यूचुअल फंड में लगाते हैं। इससे निवेश की आदत बनती है और बाज़ार के उतार-चढ़ाव का असर औसत हो जाता है।",
  },
};

function CoachTile() {
  const [lang, setLang] = useState("hi");
  const text = COACH[lang];
  return (
    <Tile
      dark
      title="Ask anything, in your language"
      body="The AI coach explains money in plain words, in more than 50 languages, and fits its answers to your situation."
      className="grain bg-ink text-paper lg:col-span-3"
    >
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 text-[15px] font-semibold">
          <Sparkles className="h-4 w-4 text-lavender-light" aria-hidden="true" /> AI coach
        </p>
        <div role="radiogroup" aria-label="Coach language" className="flex rounded-full border border-white/15 p-0.5">
          {[
            ["en", "English"],
            ["hi", "हिन्दी"],
          ].map(([code, label]) => (
            <button
              key={code}
              type="button"
              role="radio"
              aria-checked={lang === code}
              onClick={() => setLang(code)}
              className={cx("rounded-full px-3 py-1 text-[14px] font-semibold", lang === code ? "bg-paper text-ink" : "text-ink-200 hover:text-white")}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div key={lang} className="mt-5 space-y-3 text-[15.5px] leading-relaxed" lang={lang} style={{ animation: "fade-up .35s ease-out both" }}>
        <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-lavender-dark px-4 py-2.5 text-white">{text.q}</p>
        <p className="max-w-[94%] rounded-2xl rounded-bl-md bg-white/[0.08] px-4 py-3 text-paper">{text.a}</p>
      </div>
    </Tile>
  );
}

const PASSBOOK = {
  INR: { budget: 30000, rows: [["3 Dec", "Rent", 14000], ["5 Dec", "Groceries", 3200], ["9 Dec", "Metro card", 600]] },
  USD: { budget: 2000, rows: [["3 Dec", "Rent", 900], ["5 Dec", "Groceries", 210], ["9 Dec", "Bus pass", 45]] },
};

function PassbookTile({ currency }) {
  const data = PASSBOOK[currency];
  let balance = data.budget;
  const m = (v) => formatMoney(v, currency);
  return (
    <Tile
      title="A budget that does the maths"
      body="Log what you spend and see what's left after every purchase, like a bank passbook."
      className="border border-ink-100 bg-white lg:col-span-3"
    >
      <div className="overflow-hidden rounded-[14px] border border-ink-100">
        <table className="w-full text-[15px]">
          <caption className="sr-only">Example passbook</caption>
          <thead>
            <tr className="bg-ink-50 text-left text-[14px] text-ink-500">
              <th scope="col" className="px-4 py-2 font-medium">Date</th>
              <th scope="col" className="py-2 font-medium">Spent on</th>
              <th scope="col" className="py-2 text-right font-medium">Amount</th>
              <th scope="col" className="px-4 py-2 text-right font-medium">Left</th>
            </tr>
          </thead>
          <tbody className="figures">
            {data.rows.map(([date, name, amount]) => {
              balance -= amount;
              return (
                <tr key={name} className="border-t border-ink-100">
                  <td className="px-4 py-2.5 text-ink-500">{date}</td>
                  <td className="py-2.5">{name}</td>
                  <td className="py-2.5 text-right text-rose">−{m(amount)}</td>
                  <td className="px-4 py-2.5 text-right font-semibold">{m(balance)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Tile>
  );
}

const PRACTICE_SERIES = [100, 101.2, 100.6, 102.1, 101.4, 103, 104.2, 103.1, 104.8, 105.5, 104.6, 106.2, 107.4, 106.1, 107.9, 108.4];

function PracticeTile({ currency }) {
  const w = 300;
  const h = 90;
  const min = Math.min(...PRACTICE_SERIES);
  const max = Math.max(...PRACTICE_SERIES);
  const pts = PRACTICE_SERIES.map((v, i) => [(i / (PRACTICE_SERIES.length - 1)) * w, h - ((v - min) / (max - min)) * (h - 8) - 4]);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
  const holdings = currency === "INR" ? ["NIFTYBEES", "TCS", "GOLDBEES"] : ["VOO", "AAPL", "GLD"];
  return (
    <Tile
      title="Practise with pretend money"
      body={`Start with ${currency === "INR" ? "₹1,00,000" : "$10,000"} of practice cash and learn by investing it, with real prices and zero risk.`}
      className="bg-note-tint lg:col-span-2"
    >
      <div className="rounded-[14px] bg-white p-4 shadow-[0_1px_2px_rgba(31,26,61,0.05)]">
        <div className="flex items-baseline justify-between">
          <p className="text-[14px] text-ink-500">Practice portfolio</p>
          <p className="numeral text-[20px] text-note">+8.4%</p>
        </div>
        <svg viewBox={`0 0 ${w} ${h}`} className="mt-2 h-20 w-full" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="practice-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#16775A" stopOpacity="0.22" />
              <stop offset="1" stopColor="#16775A" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${line}L${w} ${h}L0 ${h}Z`} fill="url(#practice-fill)" />
          <path d={line} fill="none" stroke="#16775A" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        </svg>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {holdings.map((h) => (
            <span key={h} className="tag bg-ink-50 text-ink-700">
              {h}
            </span>
          ))}
        </div>
      </div>
    </Tile>
  );
}

function HealthTile() {
  const score = 72;
  const pillars = [
    ["Spend", 20],
    ["Save", 16],
    ["Borrow", 22],
    ["Plan", 14],
  ];
  // A half-circle gauge from 180° to 0°.
  const r = 70;
  const arc = (from, to) => {
    const a0 = Math.PI * (1 - from / 100);
    const a1 = Math.PI * (1 - to / 100);
    return `M${80 + r * Math.cos(a0)} ${84 - r * Math.sin(a0)} A${r} ${r} 0 0 1 ${80 + r * Math.cos(a1)} ${84 - r * Math.sin(a1)}`;
  };
  return (
    <Tile title="Your money health score" body="One number from 0 to 100 for how you spend, save, borrow and plan, and what to fix first." className="border border-ink-100 bg-white lg:col-span-2">
      <div className="flex items-center gap-5">
        <div className="relative w-[150px] shrink-0">
          <svg viewBox="0 0 160 92" className="w-full" aria-hidden="true">
            <path d={arc(0, 100)} fill="none" stroke="#E5E4EC" strokeWidth="12" strokeLinecap="round" />
            <path d={arc(0, score)} fill="none" stroke="#F0A230" strokeWidth="12" strokeLinecap="round" />
          </svg>
          <p className="absolute inset-x-0 bottom-0 text-center">
            <span className="numeral text-[34px]">{score}</span>
            <span className="block text-[13px] font-semibold text-marigold-dark">Building</span>
          </p>
        </div>
        <ul className="flex-1 space-y-2">
          {pillars.map(([label, value]) => (
            <li key={label}>
              <div className="flex justify-between text-[14px]">
                <span className="text-ink-600">{label}</span>
                <span className="figures font-semibold">{value}/25</span>
              </div>
              <div className="mt-1 h-1.5 rounded-full bg-ink-100">
                <div className="h-full rounded-full bg-ink-700" style={{ width: `${(value / 25) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Tile>
  );
}

function GoalStreakTile({ currency }) {
  const inr = currency === "INR";
  const saved = inr ? 45000 : 900;
  const target = inr ? 60000 : 1200;
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <Tile title="Goals and streaks" body="Save towards the things you want, and build a habit one day at a time." className="bg-marigold-tint lg:col-span-2">
      <div className="space-y-3">
        <div className="rounded-[14px] bg-white p-4 shadow-[0_1px_2px_rgba(31,26,61,0.05)]">
          <div className="flex items-baseline justify-between gap-3">
            <p className="font-semibold">New laptop</p>
            <p className="figures text-[14px] text-ink-500">
              {formatMoney(saved, currency)} of {formatMoney(target, currency)}
            </p>
          </div>
          <div className="mt-2.5 h-2 rounded-full bg-ink-100">
            <div className="h-full w-3/4 rounded-full bg-note" />
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-[14px] bg-white p-4 shadow-[0_1px_2px_rgba(31,26,61,0.05)]">
          <Flame className="h-7 w-7 shrink-0 text-marigold" style={{ animation: "flame 1.6s ease-in-out infinite" }} aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="font-semibold">6-day streak</p>
            <div className="mt-1.5 flex gap-1.5" aria-hidden="true">
              {days.map((d, i) => (
                <span
                  key={i}
                  className={cx(
                    "grid h-6 w-6 place-items-center rounded-full text-[12px] font-bold",
                    i < 6 ? "bg-marigold text-white" : "border-2 border-dashed border-marigold/60 text-marigold-dark"
                  )}
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Tile>
  );
}

export default function Showcase({ currency }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
      <QuizTile />
      <CoachTile />
      <PassbookTile currency={currency} />
      <PracticeTile currency={currency} />
      <HealthTile />
      <GoalStreakTile currency={currency} />
    </div>
  );
}
