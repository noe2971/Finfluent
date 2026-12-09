// The money personality quiz: eight questions, five personalities.
// Each answer counts towards one personality; the most-chosen one wins.

export const TYPES = {
  guardian: {
    key: "guardian",
    name: "The Guardian",
    tagline: "Safety first, always.",
    tone: "note",
    summary:
      "You like to know you're covered. You save before you spend, avoid debt and feel calmer with money set aside. That caution protects you, but leaving everything in cash can quietly cost you, because inflation eats it.",
    strengths: ["You rarely overspend", "You're ready for emergencies", "You avoid risky bets and scams"],
    watchOuts: ["Cash loses value to inflation", "Being too cautious can mean missing years of growth"],
    next: [
      { label: "Size your emergency fund", to: "/tools/emergency-fund-calculator" },
      { label: "See what inflation does to cash", to: "/tools/inflation-calculator" },
      { label: "Lesson: Fixed deposits and bonds", to: "/learn/fixed-deposits-and-bonds" },
    ],
  },
  builder: {
    key: "builder",
    name: "The Builder",
    tagline: "Steady, planned, patient.",
    tone: "lavender",
    summary:
      "You like a system. You budget, automate and stick to the plan, even when markets wobble. That consistency is how most wealth is actually built. Just make sure your plan still fits as your life changes.",
    strengths: ["You stay consistent", "You think long term", "You don't panic in a downturn"],
    watchOuts: ["Plans can go stale: review yours once a year", "Leave room in the budget for fun"],
    next: [
      { label: "Plan a monthly SIP", to: "/tools/sip-calculator" },
      { label: "Lesson: Index funds", to: "/learn/index-funds" },
      { label: "Find your retirement number", to: "/tools/retirement-calculator" },
    ],
  },
  explorer: {
    key: "explorer",
    name: "The Explorer",
    tagline: "Curious, bold, always learning.",
    tone: "rose",
    summary:
      "You're drawn to new ideas: new investments, new apps, new ways to grow your money. Curiosity is a great teacher, but chasing every trend can leave you with risks you didn't plan for.",
    strengths: ["You learn fast", "You're comfortable with some risk", "You spot opportunities early"],
    watchOuts: ["Too many bets can add up to too much risk", "Hype is not research"],
    next: [
      { label: "Lesson: Diversification", to: "/learn/diversification" },
      { label: "Lesson: Cryptocurrency explained", to: "/learn/cryptocurrency-explained" },
      { label: "Practise with pretend money", to: "/practice" },
    ],
  },
  freeSpirit: {
    key: "freeSpirit",
    name: "The Free Spirit",
    tagline: "Life is for living.",
    tone: "marigold",
    summary:
      "You value experiences and the people you share them with. That's a healthy instinct, but without a simple plan, money can slip away. A budget that sets money aside for fun first can give you both.",
    strengths: ["You enjoy what you earn", "You're generous", "You don't let money stress run your life"],
    watchOuts: ["Small spends add up fast", "No safety net makes surprises expensive"],
    next: [
      { label: "Try the 50/30/20 budget", to: "/tools/budget-planner" },
      { label: "Lesson: Introduction to investing", to: "/learn/introduction-to-investing" },
      { label: "Track spending in the budget", to: "/finances" },
    ],
  },
  dreamer: {
    key: "dreamer",
    name: "The Dreamer",
    tagline: "Big goals, plan in progress.",
    tone: "ink",
    summary:
      "You think big: travel, a business, a home, freedom. Big goals are powerful motivators. The step that makes them real is turning each one into a number, a date and a monthly amount.",
    strengths: ["You're motivated by the future", "You think big", "You're willing to sacrifice now for later"],
    watchOuts: ["Dreams without numbers stay dreams", "Don't skip the safety net on the way"],
    next: [
      { label: "Turn a dream into a plan", to: "/tools/goal-planner" },
      { label: "See compounding at work", to: "/tools/sip-calculator" },
      { label: "Lesson: Retirement planning", to: "/learn/retirement-planning" },
    ],
  },
};

export const TYPE_ORDER = ["guardian", "builder", "explorer", "freeSpirit", "dreamer"];

const Q = (q, answers) => ({ q, answers });

// Answers are listed in TYPE_ORDER; they are shuffled per question for display.
export const QUESTIONS = [
  Q("Someone gives you money as a gift. What do you do first?", [
    "Put it straight into savings",
    "Add it to a plan I already have",
    "Research something new to invest it in",
    "Spend some of it on a fun day with friends",
    "Put it towards a big dream, like travel or a business",
  ]),
  Q("How do you feel about checking your bank balance?", [
    "I check often. It calms me down",
    "I check on a schedule and update my budget",
    "I check when I'm following an investment",
    "I'd honestly rather not look",
    "I check, then imagine what it could be one day",
  ]),
  Q("A friend says a share “can only go up”. You…", [
    "Stay away. It sounds too risky",
    "Check whether it fits my long-term plan",
    "Dig into it, and maybe try a small amount",
    "Jump in. Life's short",
    "Picture what I'd do if it went up ten times",
  ]),
  Q("Your ideal weekend costs…", [
    "Almost nothing. Free things are the best",
    "Exactly what I budgeted for it",
    "Whatever it takes to try something new",
    "Whatever it costs. Memories matter more",
    "Very little, so I can afford a big trip later",
  ]),
  Q("Which sentence sounds most like you?", [
    "I like knowing I'm covered if things go wrong",
    "Slow and steady wins the race",
    "No risk, no reward",
    "Money is for enjoying",
    "One day I'll do something big",
  ]),
  Q("You get your first salary. Your first move?", [
    "Start an emergency fund",
    "Set up an automatic monthly investment",
    "Open a trading account and learn by doing",
    "Celebrate. I earned it",
    "Start saving for my biggest goal",
  ]),
  Q("Markets fall 20% in a month. You…", [
    "Feel uneasy and move to something safer",
    "Stick to my plan. It's a long game",
    "See a sale and buy a little more",
    "Hadn't noticed, to be honest",
    "Worry it'll set my plans back",
  ]),
  Q("What would make you proudest in ten years?", [
    "No debt and a solid safety net",
    "A portfolio I built step by step",
    "Having tried lots of ideas and learned from each",
    "A life full of great stories",
    "Having made my biggest dream happen",
  ]),
].map((question, qi) => ({
  ...question,
  // Rotate the answer order so the same personality isn't always first.
  options: TYPE_ORDER.map((type, i) => ({ type, text: question.answers[i] })).sort(
    (a, b) => ((TYPE_ORDER.indexOf(a.type) + qi * 2) % 5) - ((TYPE_ORDER.indexOf(b.type) + qi * 2) % 5)
  ),
}));

/** The winning personality for a list of chosen types (ties go to the latest answer). */
export function scorePersonality(chosen) {
  const counts = Object.fromEntries(TYPE_ORDER.map((t) => [t, 0]));
  chosen.forEach((t) => {
    if (t in counts) counts[t] += 1;
  });
  let best = chosen[chosen.length - 1] ?? "builder";
  for (const t of TYPE_ORDER) if (counts[t] > counts[best]) best = t;
  const total = chosen.length || 1;
  return {
    type: best,
    mix: TYPE_ORDER.map((t) => ({ type: t, share: Math.round((counts[t] / total) * 100) })).sort((a, b) => b.share - a.share),
  };
}
