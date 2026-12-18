// The public landing page.

import { Link } from "react-router-dom";
import { ArrowRight, Award, Check, ChevronDown, Users } from "lucide-react";
import { MoireField, Medallion, Rosette } from "../ui/Guilloche";
import { cx, Ring } from "../ui";
import { COURSE, LESSONS, LEVELS, LEVEL_INFO } from "../lib/lessons";
import { TOOLS, toolCurrency, toolExample } from "../lib/tools";
import { TYPES, TYPE_ORDER } from "../lib/personality";
import { usePageMeta } from "../lib/meta";
import { useVisitorCurrency, useVisitorLessons } from "../lib/visitor";
import { SiteFooter, SiteHeader } from "./public";
import { HeroCalculator } from "./landing/Banknote";
import Showcase from "./landing/Showcase";
import Tour from "./landing/Tour";
import { PERSONALITY_ICONS, TOOL_ICONS } from "./icons";

// "Money" in some of the languages the coach speaks.
const MONEY_WORDS = [
  ["पैसा", "hi"],
  ["dinero", "es"],
  ["பணம்", "ta"],
  ["argent", "fr"],
  ["টাকা", "bn"],
  ["Geld", "de"],
  ["డబ్బు", "te"],
  ["お金", "ja"],
  ["પૈસા", "gu"],
  ["dinheiro", "pt"],
  ["ಹಣ", "kn"],
  ["돈", "ko"],
  ["പണം", "ml"],
  ["soldi", "it"],
  ["ਪੈਸਾ", "pa"],
  ["деньги", "ru"],
  ["ଟଙ୍କା", "or"],
  ["uang", "id"],
  ["پیسہ", "ur"],
  ["pesa", "sw"],
  ["钱", "zh"],
  ["money", "en"],
];

const HEADLINE = ["Everything school", "never taught you", "about money."];

const INVESTOR_SHARE = [
  { country: "India", share: 3 },
  { country: "China", share: 13 },
  { country: "United States", share: 55 },
];

const FAQ = [
  ["Is Finfluent really free?", "Yes. The lessons, quizzes, calculators, budget, goals, practice portfolio and AI coach are all free to use."],
  [
    "Is this financial advice?",
    "No. Finfluent is for learning. The coach and action plans explain ideas and options, but they don't know everything about your situation. For big decisions, talk to a qualified adviser.",
  ],
  ["Do I need to know anything before I start?", "No. The beginner lessons start from zero: what investing is, how a share works and the safest places to begin."],
  [
    "Does it work outside India?",
    "Yes. You can use rupees, dollars, euros, pounds and more, and the lessons cover both Indian and international markets.",
  ],
  ["Which languages does the AI coach speak?", "More than 50, including Hindi, Tamil, Bengali, Marathi and 20 other Indian languages."],
  [
    "Is the practice portfolio real money?",
    "No. It's pretend money valued at real market prices, so you can learn how investing feels without risking anything.",
  ],
  [
    "Where is my information kept?",
    "Your profile, budget and progress are saved to your Finfluent account, stored with Google Firebase, so they're there on any device you sign in on.",
  ],
];

function Hero({ currency, onCurrency }) {
  return (
    <div className="grain relative overflow-hidden bg-ink-950 text-paper">
      <MoireField x="74%" y="52%" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_20%_30%,rgba(18,14,40,0.85),transparent)]" aria-hidden="true" />
      <SiteHeader tone="dark" />

      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-6 sm:px-8 lg:pt-10 xl:grid-cols-[1fr_minmax(0,540px)] xl:gap-12 xl:pb-28">
        <div>
          <h1 className="whitespace-nowrap font-bold leading-[0.98] tracking-[-0.025em] text-paper" style={{ fontSize: "clamp(36px, 10.2vw, 76px)" }}>
            {HEADLINE.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <span className="block" style={{ animation: `rise 1s cubic-bezier(.2,.75,.1,1) ${0.1 + i * 0.12}s both` }}>
                  {line}
                  {i < HEADLINE.length - 1 && " "}
                </span>
              </span>
            ))}
          </h1>
          <div style={{ animation: "fade-up .9s ease-out .6s both" }}>
            <p className="mt-7 max-w-xl text-[18px] leading-relaxed text-ink-200 sm:text-[20px]">
              Five-minute lessons with quizzes, free calculators, a budget that keeps you honest and an AI coach that answers in your
              language. Free, for everyone.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/login" state={{ mode: "signup" }} className="btn btn-glow btn-lg">
                Start learning free
              </Link>
              <Link to="/learn" className="btn btn-on-dark btn-lg">
                Take a 5-minute lesson
              </Link>
            </div>
            <ul className="mt-10 space-y-2.5 text-[15px] text-ink-200">
              <li className="flex items-center gap-2.5">
                <Users className="h-4 w-4 shrink-0 text-note-bright" aria-hidden="true" />
                Used by more than 10,000 learners in 25+ countries
              </li>
              <li className="flex items-center gap-2.5">
                <Award className="h-4 w-4 shrink-0 text-marigold-light" aria-hidden="true" />
                Named a top-10 AI startup at Samsung Solve for Tomorrow
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[620px] xl:max-w-none">
          <HeroCalculator currency={currency} onCurrency={onCurrency} />
        </div>
      </section>
    </div>
  );
}

function MoneyMarquee() {
  const words = [...MONEY_WORDS, ...MONEY_WORDS];
  return (
    <section aria-label="Languages" className="overflow-hidden border-b border-ink-100 bg-white py-8">
      <div className="[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee flex w-max items-center gap-10 pr-10" aria-hidden="true">
          {words.map(([word, lang], i) => (
            <span key={i} className="flex items-center gap-10">
              <span lang={lang} className="whitespace-nowrap font-display text-[40px] font-semibold leading-none text-ink sm:text-[52px]">
                {word}
              </span>
              <span className="h-2 w-2 rotate-45 bg-lavender" />
            </span>
          ))}
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-7xl px-5 text-[15px] text-ink-500 sm:px-8">
        “Money” in some of the 50+ languages the AI coach speaks.
      </p>
    </section>
  );
}

function SectionHeading({ title, children, className }) {
  return (
    <div className={cx("max-w-3xl", className)}>
      <h2 className="text-[38px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[52px]">{title}</h2>
      {children && <p className="mt-4 max-w-prose text-[18px] leading-relaxed text-ink-600">{children}</p>}
    </div>
  );
}

// Eight calculators for the landing page, picked for where the visitor is.
const FEATURED_TOOLS = {
  INR: ["sip-calculator", "income-tax-calculator", "emi-calculator", "fd-calculator", "ppf-calculator", "debt-payoff-calculator", "retirement-calculator", "budget-planner"],
  USD: ["sip-calculator", "compound-interest-calculator", "emi-calculator", "debt-payoff-calculator", "goal-planner", "retirement-calculator", "emergency-fund-calculator", "budget-planner"],
};

function ToolsGrid({ currency }) {
  const featured = (FEATURED_TOOLS[currency] ?? FEATURED_TOOLS.USD).map((slug) => TOOLS.find((t) => t.slug === slug)).filter(Boolean);
  return (
    <section id="tools" className="scroll-mt-8 border-y border-ink-100 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading title="Free calculators. No sign-up.">
            Work out the numbers behind every money decision, then learn what they mean.
          </SectionHeading>
          <Link to="/tools" className="btn btn-secondary shrink-0">
            See all {TOOLS.length} calculators
          </Link>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((tool) => {
            const Icon = TOOL_ICONS[tool.slug];
            return (
              <Link
                key={tool.slug}
                to={`/tools/${tool.slug}`}
                className="group flex flex-col rounded-panel border border-ink-100 bg-paper/50 p-5 transition hover:-translate-y-0.5 hover:border-ink-200 hover:bg-white hover:shadow-lift"
              >
                <span className="grid h-11 w-11 place-items-center rounded-control bg-ink text-note-bright transition-colors group-hover:bg-note group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="mt-5 text-[18px] font-semibold text-ink">{tool.name}</span>
                <span className="mt-1.5 text-[15px] leading-relaxed text-ink-600">{tool.short}</span>
                <span className="figures mt-4 border-t border-ink-100 pt-3 text-[14px] leading-relaxed text-ink-500">{toolExample(tool.slug, toolCurrency(tool, currency))}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PersonalityBand() {
  return (
    <section className="grain relative overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute -right-72 top-1/2 aspect-square w-[760px] -translate-y-1/2 opacity-25" aria-hidden="true">
        <div className="spin-slower h-full w-full">
          <Rosette className="h-full w-full" strokeWidth={0.7} center={false} />
        </div>
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:py-28">
        <div>
          <h2 className="text-[38px] font-bold leading-[1.05] tracking-[-0.02em] text-paper sm:text-[52px]">What’s your money personality?</h2>
          <p className="mt-4 max-w-prose text-[18px] leading-relaxed text-ink-200">
            Eight quick questions. Find out how you really think about money, what you’re good at, what to watch out for and what
            to do next.
          </p>
          <Link to="/personality" className="btn btn-glow btn-lg mt-9">
            Take the 2-minute quiz
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {TYPE_ORDER.map((key, i) => {
            const t = TYPES[key];
            return (
              <li
                key={key}
                className={cx("flex flex-col items-start rounded-panel border border-white/10 bg-white/[0.04] p-5", i === 0 && "sm:row-span-2 sm:justify-center")}
              >
                <Medallion icon={PERSONALITY_ICONS[key]} tone={t.tone} size={i === 0 ? 88 : 60} />
                <p className="mt-4 font-display text-[20px] font-semibold text-paper">{t.name}</p>
                <p className="mt-1 text-[14.5px] text-ink-200">{t.tagline}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function LessonsSection() {
  const completed = useVisitorLessons();
  const done = new Set(completed);
  return (
    <section id="lessons" className="mx-auto max-w-7xl scroll-mt-8 px-5 py-20 sm:px-8 lg:py-28">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading title="Start learning now. No account needed.">
          {LESSONS.length} interactive lessons, from your first budget to valuing a company. Each has worked examples, hands-on
          calculators, practice questions and a short quiz.
        </SectionHeading>
        <div className="flex items-center gap-4 rounded-panel border border-ink-100 bg-white p-4 pr-6">
          <Ring value={completed.length / LESSONS.length} size={56} tone="lavender" label={`${completed.length} of ${LESSONS.length} lessons done`}>
            <span className="figures text-[14px] font-semibold">
              {completed.length}/{LESSONS.length}
            </span>
          </Ring>
          <div>
            <p className="font-semibold">{completed.length ? "Your progress" : "Not started yet"}</p>
            <p className="text-[14px] text-ink-500">Saved in this browser</p>
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {LEVELS.map((level) => (
          <div key={level} className="rounded-panel border border-ink-100 bg-white p-6">
            <h3 className="text-[26px]">{level}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-500">{LEVEL_INFO[level]}</p>
            <ul className="mt-5 divide-y divide-ink-100 border-t border-ink-100">
              {COURSE.filter((l) => l.level === level).slice(0, 6).map((lesson) => (
                <li key={lesson.id}>
                  <Link to={`/learn/${lesson.slug}`} className="group flex items-center gap-3 py-3.5">
                    <span
                      className={cx(
                        "grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-colors",
                        done.has(lesson.id) ? "border-note bg-note text-white" : "border-ink-200 group-hover:border-lavender-dark"
                      )}
                    >
                      {done.has(lesson.id) && <Check className="h-3.5 w-3.5" strokeWidth={3} aria-label="Done" />}
                    </span>
                    <span className="min-w-0 flex-1 text-[16px] font-semibold text-ink group-hover:text-lavender-dark">{lesson.title}</span>
                    <span className="figures shrink-0 text-[14px] text-ink-500">{lesson.minutes}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to={`/learn#level-${level}`} className="mt-4 inline-flex items-center gap-1 text-[15px] font-semibold text-lavender-dark hover:underline">
              All {COURSE.filter((l) => l.level === level).length} {level.toLowerCase()} lessons <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="story" className="scroll-mt-8 border-y border-ink-100 bg-white">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div>
          <SectionHeading title="Why Finfluent exists" />
          <div className="mt-6 max-w-prose space-y-4 text-[17px] leading-relaxed text-ink-700">
            <p>
              Most people are never taught why investing matters, so they don’t start. In India only about 3% of people invest in
              the stock market, compared with 13% in China and 55% in the United States.
            </p>
            <p>
              Finfluent gives anyone, whatever their background, the tools to track their spending, understand popular investments
              and learn the key ideas behind them, for free.
            </p>
          </div>
          <figure className="mt-10 border-l-[3px] border-lavender pl-6">
            <blockquote className="font-display text-[24px] font-medium leading-snug text-ink">
              “Financial literacy is a cause close to my heart. I built Finfluent so nobody has to learn about money the hard way.”
            </blockquote>
            <figcaption className="mt-4 text-[15px] leading-relaxed text-ink-500">
              <span className="font-semibold text-ink">Noel Juby Chandy</span>, founder. Started Finfluent as a student at The
              Cathedral and John Connon School, Mumbai.
            </figcaption>
          </figure>
        </div>

        <figure className="self-center rounded-panel bg-paper p-6 sm:p-8">
          <figcaption className="mb-7">
            <p className="text-[19px] font-semibold">Share of people who invest in the stock market</p>
            <p className="mt-1 text-[14px] text-ink-500">Source: Mint</p>
          </figcaption>
          <div className="space-y-6">
            {INVESTOR_SHARE.map((row) => (
              <div key={row.country}>
                <div className="mb-2 flex items-baseline justify-between">
                  <span className="text-[16px] font-medium">{row.country}</span>
                  <span className="numeral text-[32px]">{row.share}%</span>
                </div>
                <div className="h-3 w-full rounded-full bg-ink-100">
                  <div
                    className={cx("h-3 rounded-full", row.country === "India" ? "bg-marigold" : "bg-ink-300")}
                    style={{ width: `${row.share}%`, minWidth: "0.75rem" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </figure>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="scroll-mt-8">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:py-28">
        <SectionHeading title="Questions people ask">
          Something else on your mind?{" "}
          <a href="mailto:noeljubychandy@gmail.com" className="font-semibold text-lavender-dark underline underline-offset-4">
            Email us
          </a>
          .
        </SectionHeading>
        <div className="divide-y divide-ink-100 border-y border-ink-100">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown className="h-5 w-5 shrink-0 text-ink-400 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="max-w-prose pb-5 text-[16px] leading-relaxed text-ink-600">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="grain relative overflow-hidden bg-ink-950 text-paper">
      <MoireField x="50%" y="50%" />
      <div className="pointer-events-none absolute inset-0 bg-ink-950/55" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 lg:py-32">
        <h2 className="text-[42px] font-bold leading-[1.02] tracking-[-0.025em] text-paper sm:text-[64px]">
          Start with one five-minute lesson.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[18px] leading-relaxed text-ink-200">
          Then try a calculator, set your first goal and ask the coach anything. It’s all free.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/login" state={{ mode: "signup" }} className="btn btn-glow btn-lg">
            Create a free account
          </Link>
          <Link to="/learn/introduction-to-investing" className="btn btn-on-dark btn-lg">
            Try the first lesson
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [currency, setCurrency] = useVisitorCurrency();
  usePageMeta({
    description:
      "Free five-minute money lessons with quizzes, SIP and loan calculators, a budget tracker and an AI coach that answers in 50+ languages.",
    path: "/",
  });

  return (
    <div className="min-h-screen bg-paper">
      <Hero currency={currency} onCurrency={setCurrency} />
      <main id="main">
        <MoneyMarquee />
        <section id="features" className="mx-auto max-w-7xl scroll-mt-8 px-5 py-20 sm:px-8 lg:py-28">
          <SectionHeading title="Learn it. Track it. Practise it.">
            Everything you need to get confident with money, in one free app. These are working previews: try them.
          </SectionHeading>
          <div className="mt-12">
            <Showcase currency={currency} />
          </div>
        </section>
        <Tour />
        <ToolsGrid currency={currency} />
        <PersonalityBand />
        <LessonsSection />
        <Story />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
