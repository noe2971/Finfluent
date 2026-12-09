// The lesson catalogue, shared by the public landing page and the Lessons page.
//
// A lesson's id is its position in this list: that is what completedLessonIds
// stores in Firestore (and localStorage for visitors). Only ever add new
// lessons to the end, or existing progress will point at the wrong lesson.

export const LEVELS = ["Beginner", "Intermediate", "Advanced"];

export const LEVEL_INFO = {
  Beginner: "What investing is, how markets work and the safest places to start.",
  Intermediate: "Gold, crypto, funds, retirement and spreading your risk.",
  Advanced: "Property and a full course on how the stock market works.",
};

export const LESSONS = [
  {
    title: "Introduction to investing",
    description: "What investing is, why it beats leaving cash idle, and how to take a first step.",
    minutes: "5–10 min",
    level: "Beginner",
    link: "https://www.investopedia.com/articles/basics/11/3-s-simple-investing.asp",
  },
  {
    title: "Stock market basics",
    description: "What a share is, how prices move and what owning part of a company means.",
    minutes: "3–5 min",
    level: "Beginner",
    link: "https://dfi.wa.gov/financial-education/information/basics-investing-stocks",
  },
  {
    title: "Fixed deposits and bonds",
    description: "Why bonds and FDs are lower-risk, and what you give up for that safety.",
    minutes: "3–5 min",
    level: "Beginner",
    link: "https://www.bajajfinserv.in/investments/fixed-deposits-vs-investment-bonds",
  },
  {
    title: "Index funds",
    description: "How a single fund can own a whole market, and why low fees matter so much.",
    minutes: "3–5 min",
    level: "Beginner",
    link: "https://www.bankoncube.com/post/passive-income-through-index-funds-tracking-market-performance",
  },
  {
    title: "Gold as an investment",
    description: "Why gold holds value through crises, and the ways to own it today.",
    minutes: "5–10 min",
    level: "Intermediate",
    link: "https://www.investopedia.com/articles/economics/09/why-gold-matters.asp",
  },
  {
    title: "Cryptocurrency explained",
    description: "How crypto and blockchains work, and the risks that come with them.",
    minutes: "10–15 min",
    level: "Intermediate",
    link: "https://www.simplilearn.com/tutorials/blockchain-tutorial/what-is-cryptocurrency",
  },
  {
    title: "Retirement planning",
    description: "Why starting early matters, and how SIPs and funds build a retirement pot.",
    minutes: "5–10 min",
    level: "Intermediate",
    link: "https://www.livemint.com/money/personal-finance/retirement-planning-how-to-build-a-strong-financial-foundation-early-mutual-funds-sips-11736752076873.html",
  },
  {
    title: "Mutual funds",
    description: "The main types of mutual funds, what they cost and how to choose one.",
    minutes: "10–15 min",
    level: "Intermediate",
    link: "https://www.investopedia.com/terms/m/mutualfund.asp",
  },
  {
    title: "Diversification",
    description: "Spreading money across assets so one bad bet can't sink you.",
    minutes: "5–10 min",
    level: "Intermediate",
    link: "https://www.goldstonefinancialgroup.com/the-art-of-investment-planning-balancing-risk-and-reward/",
  },
  {
    title: "Real estate investing",
    description: "Rental income, property appreciation and the real costs of owning property.",
    minutes: "5–10 min",
    level: "Advanced",
    link: "https://www.investopedia.com/articles/mortgages-real-estate/11/make-money-in-real-estate.asp",
  },
  {
    title: "The complete stock market course",
    description: "Zerodha Varsity's full module: exchanges, key terms and what drives prices.",
    minutes: "45–60 min",
    level: "Advanced",
    link: "https://zerodha.com/varsity/module/introduction-to-stock-markets/",
  },
].map((lesson, id) => ({
  ...lesson,
  id,
  slug: lesson.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  source: new URL(lesson.link).hostname.replace(/^www\./, ""),
}));

export const lessonBySlug = (slug) => LESSONS.find((l) => l.slug === slug);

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
  { min: 2, title: "Finance novice" },
  { min: 4, title: "Financial learner" },
  { min: 7, title: "Market enthusiast" },
  { min: 10, title: "Investment pro" },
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
