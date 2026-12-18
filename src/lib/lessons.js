// The lesson catalogue, shared by the public lesson pages, the Lessons page,
// the dashboard and certificates.
//
// `id` is what completedLessonIds and quizScores store in Firestore (and
// localStorage for visitors), so an id must never change or be reused. New
// lessons get the next unused id; `order` sets where they appear in the
// course. The full text of each lesson lives in src/lessons/<pack>.js and
// loads only when someone opens it.

export const LEVELS = ["Beginner", "Intermediate", "Advanced"];

export const LEVEL_INFO = {
  Beginner: "Budgeting, saving, banks, credit, scams and your first steps into investing.",
  Intermediate: "Funds, SIPs, your investment mix, retirement accounts, tax, insurance and the psychology of money.",
  Advanced: "How markets work, company accounts and valuation, bonds, the economy, derivatives and building a portfolio.",
};

const CATALOGUE = [
  // ---------------------------------------------------------------- Beginner
  { id: 11, order: 1, pack: "basics", level: "Beginner", minutes: 12, title: "Budgeting that actually works", description: "Where your money goes, three budgeting methods that work, and how to stick to one." },
  { id: 20, order: 2, pack: "basics", level: "Beginner", minutes: 10, title: "Setting money goals", description: "Turn vague hopes into goals with a number, a date and the right place to keep the money." },
  { id: 12, order: 3, pack: "basics", level: "Beginner", minutes: 10, title: "Building an emergency fund", description: "How much to keep for surprises, where to keep it and how to build it quickly." },
  { id: 13, order: 4, pack: "basics", level: "Beginner", minutes: 12, title: "How banks and interest work", description: "How banks make money, APY versus APR, deposit insurance and getting a better rate." },
  { id: 15, order: 5, pack: "basics", level: "Beginner", minutes: 10, title: "The power of compounding", description: "Why time matters more than amount, the Rule of 72, and compounding working against you." },
  { id: 14, order: 6, pack: "everyday", level: "Beginner", minutes: 10, title: "Inflation and real returns", description: "Why prices rise, what inflation does to cash, and how to measure the returns that count." },
  { id: 21, order: 7, pack: "everyday", level: "Beginner", minutes: 12, title: "Your first paycheck", description: "Read a payslip in India or the US: gross pay, deductions, tax and what lands in your account." },
  { id: 16, order: 8, pack: "everyday", level: "Beginner", minutes: 12, title: "Credit scores explained", description: "What a credit score measures, the five things that move it, and building one from scratch." },
  { id: 17, order: 9, pack: "everyday", level: "Beginner", minutes: 10, title: "Using credit cards well", description: "Rewards without the debt trap: statements, due dates, interest and the minimum-payment trap." },
  { id: 18, order: 10, pack: "everyday", level: "Beginner", minutes: 12, title: "Good debt, bad debt and getting out of it", description: "When borrowing makes sense, what a loan really costs, and the fastest ways to clear debt." },
  { id: 19, order: 11, pack: "first-steps", level: "Beginner", minutes: 12, title: "Spotting money scams", description: "The tricks scammers use, the red flags that give them away, and what to do if you're targeted." },
  { id: 0, order: 12, pack: "first-steps", level: "Beginner", minutes: 12, title: "Introduction to investing", description: "What investing is, why it beats leaving cash idle, and how to take a first step." },
  { id: 1, order: 13, pack: "first-steps", level: "Beginner", minutes: 12, title: "Stock market basics", description: "What a share is, how prices move and what owning part of a company means." },
  { id: 2, order: 14, pack: "first-steps", level: "Beginner", minutes: 10, title: "Fixed deposits and bonds", description: "Why bonds and FDs are lower-risk, how they pay you, and what you give up for that safety." },
  { id: 3, order: 15, pack: "first-steps", level: "Beginner", minutes: 12, title: "Index funds", description: "How a single fund can own a whole market, and why low fees matter so much." },

  // ---------------------------------------------------------------- Intermediate
  { id: 22, order: 16, pack: "growing", level: "Intermediate", minutes: 12, title: "Risk, return and time", description: "Why riskier investments pay more over time, and how your time horizon changes everything." },
  { id: 8, order: 17, pack: "growing", level: "Intermediate", minutes: 10, title: "Diversification", description: "Spreading money so one bad bet can't sink you, and the limits of spreading." },
  { id: 7, order: 18, pack: "growing", level: "Intermediate", minutes: 14, title: "Mutual funds", description: "How funds work, the main types, what they cost, and direct versus regular plans." },
  { id: 25, order: 19, pack: "growing", level: "Intermediate", minutes: 12, title: "ETFs in depth", description: "How ETFs trade, what makes a good one, and ETFs versus mutual funds." },
  { id: 26, order: 20, pack: "growing", level: "Intermediate", minutes: 10, title: "SIPs and dollar-cost averaging", description: "Investing a fixed amount every month: why it works, and when a lump sum does better." },
  { id: 27, order: 21, pack: "planning", level: "Intermediate", minutes: 14, title: "Asset allocation and rebalancing", description: "Choosing your mix of shares, bonds and cash, and keeping it on track." },
  { id: 4, order: 22, pack: "planning", level: "Intermediate", minutes: 10, title: "Gold as an investment", description: "Why gold holds value in crises, the ways to own it, and its long flat spells." },
  { id: 5, order: 23, pack: "planning", level: "Intermediate", minutes: 14, title: "Cryptocurrency explained", description: "How crypto and blockchains work, why prices swing so much, and the risks and rules." },
  { id: 6, order: 24, pack: "planning", level: "Intermediate", minutes: 12, title: "Retirement planning", description: "How much you'll need, why starting early matters so much, and the accounts that help." },
  { id: 28, order: 25, pack: "planning", level: "Intermediate", minutes: 14, slug: "us-retirement-accounts", title: "401(k)s, IRAs and HSAs", description: "The US accounts that cut your tax: 401(k)s, employer matches, IRAs, Roth accounts and HSAs." },
  { id: 29, order: 26, pack: "protecting", level: "Intermediate", minutes: 14, title: "Tax-saving investments in India", description: "Old versus new regime, Section 80C, ELSS, PPF and NPS, and how capital gains are taxed." },
  { id: 30, order: 27, pack: "protecting", level: "Intermediate", minutes: 12, title: "Insurance basics", description: "Health, term life and other cover: how much you need and the products to avoid." },
  { id: 31, order: 28, pack: "protecting", level: "Intermediate", minutes: 12, title: "Money and the mind", description: "The mental shortcuts that cost investors money, and simple rules that protect you." },
  { id: 33, order: 29, pack: "protecting", level: "Intermediate", minutes: 15, title: "Money for international students in the US", description: "Banking, credit, taxes, sending money home and investing on an F-1 visa." },

  // ---------------------------------------------------------------- Advanced
  { id: 10, order: 30, pack: "markets", level: "Advanced", minutes: 18, title: "The complete stock market course", description: "How exchanges, brokers, orders, IPOs and regulators work, and what really drives prices." },
  { id: 23, order: 31, pack: "markets", level: "Advanced", minutes: 16, title: "Reading financial statements", description: "The income statement, balance sheet and cash flow statement, in plain English." },
  { id: 24, order: 32, pack: "markets", level: "Advanced", minutes: 16, title: "Valuing a company", description: "P/E, P/B, EV/EBITDA and discounted cash flow: what a business is worth, and why." },
  { id: 35, order: 33, pack: "markets", level: "Advanced", minutes: 12, title: "Fundamental and technical analysis", description: "Two ways to study shares, what each can and can't tell you, and what makes a moat." },
  { id: 37, order: 34, pack: "markets", level: "Advanced", minutes: 12, title: "Dividends and total return", description: "How dividends and buybacks work, yield traps, and why total return is what counts." },
  { id: 32, order: 35, pack: "markets", level: "Advanced", minutes: 14, title: "Bonds in depth", description: "Yield, duration, credit ratings and why bond prices fall when interest rates rise." },
  { id: 36, order: 36, pack: "advanced", level: "Advanced", minutes: 14, title: "Interest rates, inflation and the economy", description: "How central banks, interest rates, inflation and the business cycle move markets." },
  { id: 9, order: 37, pack: "advanced", level: "Advanced", minutes: 14, title: "Real estate investing", description: "Renting versus buying, rental yields, the real costs of owning property, and REITs." },
  { id: 34, order: 38, pack: "advanced", level: "Advanced", minutes: 15, title: "Futures and options", description: "How derivatives work, why leverage cuts both ways, and why most traders lose." },
  { id: 39, order: 39, pack: "advanced", level: "Advanced", minutes: 12, title: "Stock options, RSUs and ESOPs", description: "Equity pay at startups and big companies: vesting, tax and how to value an offer." },
  { id: 38, order: 40, pack: "advanced", level: "Advanced", minutes: 15, title: "Building your first portfolio", description: "Putting it all together: a step-by-step plan from emergency fund to a diversified mix." },
];

const slugOf = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Every lesson, indexed by id (LESSONS[id]), so ids line up with saved progress. */
export const LESSONS = [...CATALOGUE]
  .sort((a, b) => a.id - b.id)
  .map((lesson) => ({ ...lesson, slug: lesson.slug || slugOf(lesson.title), readMinutes: lesson.minutes, minutes: `${lesson.minutes} min` }));

if (LESSONS.some((l, i) => l.id !== i)) throw new Error("Lesson ids must run from 0 with no gaps");

/** Lessons in course order: the order to read them in. */
export const COURSE = [...LESSONS].sort((a, b) => a.order - b.order);

export const lessonBySlug = (slug) => LESSONS.find((l) => l.slug === slug);

/** The lesson before and after this one in the course. */
export function neighbours(lesson) {
  const i = COURSE.findIndex((l) => l.id === lesson.id);
  return { prev: COURSE[i - 1] ?? null, next: COURSE[i + 1] ?? null };
}

/** The first lesson in course order matching a test, e.g. the next unfinished one. */
export const firstInCourse = (test) => COURSE.find(test) ?? null;

const PACKS = {
  basics: () => import("../lessons/basics.js"),
  everyday: () => import("../lessons/everyday.js"),
  "first-steps": () => import("../lessons/first-steps.js"),
  growing: () => import("../lessons/growing.js"),
  planning: () => import("../lessons/planning.js"),
  protecting: () => import("../lessons/protecting.js"),
  markets: () => import("../lessons/markets.js"),
  advanced: () => import("../lessons/advanced.js"),
};

/** The full text of a lesson, loaded on demand. */
export async function loadLessonBody(lesson) {
  const mod = await PACKS[lesson.pack]();
  return mod.default[lesson.id] ?? null;
}

/** Percentage complete for each level. */
export function levelProgress(completedIds) {
  const done = new Set(completedIds);
  return Object.fromEntries(
    LEVELS.map((level) => {
      const inLevel = LESSONS.filter((l) => l.level === level);
      const complete = inLevel.filter((l) => done.has(l.id)).length;
      return [level, { complete, total: inLevel.length, percent: Math.round((complete / inLevel.length) * 100) }];
    })
  );
}

/** The highest level whose lessons (and every level below) are all complete. */
export function currentLevel(completedIds) {
  const progress = levelProgress(completedIds);
  let reached = "Starter";
  for (const level of LEVELS) {
    if (progress[level].percent === 100) reached = level;
    else break;
  }
  return reached;
}

/** The first level that still has lessons left. */
export function nextLevel(completedIds) {
  const progress = levelProgress(completedIds);
  return LEVELS.find((level) => progress[level].percent < 100) ?? null;
}

const BADGES = [
  { min: 0, title: "Finance rookie" },
  { min: 3, title: "Finance novice" },
  { min: 8, title: "Financial learner" },
  { min: 15, title: "Market enthusiast" },
  { min: 25, title: "Investment pro" },
  { min: LESSONS.length, title: "Wall Street wizard" },
];

/** The badge earned for a number of finished lessons, and the next one to aim for. */
export function badgeFor(count) {
  const earned = [...BADGES].reverse().find((b) => count >= b.min) ?? BADGES[0];
  const next = BADGES.find((b) => b.min > count) ?? null;
  return { title: earned.title, next: next ? { title: next.title, remaining: next.min - count } : null };
}

/** Sanitise a stored list of completed lesson ids. */
export function cleanCompleted(ids) {
  if (!Array.isArray(ids)) return [];
  return [...new Set(ids.filter((id) => Number.isInteger(id) && id >= 0 && id < LESSONS.length))];
}
