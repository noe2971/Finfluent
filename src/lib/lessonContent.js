// Bite-size summaries and quizzes for each lesson, keyed by lesson id.
// Summaries teach the core ideas in about two minutes; the linked reading
// goes deeper. Quiz answers are option indexes. Figures are worked examples,
// not forecasts.

export const LESSON_CONTENT = {
  0: {
    ideas: [
      {
        title: "Saving and investing do different jobs",
        body: "Saving keeps money safe for things you'll need soon. Investing puts money to work for goals years away, accepting ups and downs along the way.",
      },
      {
        title: "Inflation slowly shrinks cash",
        body: "If prices rise 6% a year, ₹100 kept as cash buys only about ₹56 of today's goods after ten years.",
      },
      {
        title: "Compounding makes growth snowball",
        body: "Returns earn returns of their own. ₹10,000 growing 10% a year becomes about ₹25,900 in 10 years and about ₹67,300 in 20.",
      },
      {
        title: "Risk and return travel together",
        body: "Investments that can grow faster also swing more. Giving them time is what lets you ride out the dips.",
      },
    ],
    quiz: [
      {
        q: "Why does money kept as cash lose value over time?",
        options: ["Banks charge you to hold it", "Inflation raises prices, so it buys less", "Notes wear out", "Interest rates always fall"],
        answer: 1,
        why: "Inflation means each rupee or dollar buys a little less every year.",
      },
      {
        q: "₹10,000 grows 10% a year with returns reinvested. Roughly what is it worth after 10 years?",
        options: ["₹11,000", "₹20,000", "₹26,000", "₹1,00,000"],
        answer: 2,
        why: "Compounding: 10,000 × 1.1¹⁰ ≈ ₹25,900. Simple interest would give only ₹20,000.",
      },
      {
        q: "Which money belongs in savings rather than investments?",
        options: ["Retirement money 30 years away", "Your emergency fund", "Money you won't touch for 10 years", "A college fund 15 years away"],
        answer: 1,
        why: "An emergency fund has to be safe and ready to use at short notice.",
      },
    ],
  },
  1: {
    ideas: [
      { title: "A share is part-ownership", body: "Buying a share makes you a part-owner of a company, so you share in its profits and its losses." },
      {
        title: "Shares trade on exchanges",
        body: "In India that means the NSE and BSE; in the US, the New York Stock Exchange and Nasdaq. Buyers and sellers meet there every trading day.",
      },
      {
        title: "Prices follow supply and demand",
        body: "Company results, interest rates, news and investor mood change how many people want a share, and so its price.",
      },
      {
        title: "Two ways to earn",
        body: "A rising share price (a capital gain), and dividends: part of the profit some companies pay to shareholders.",
      },
    ],
    quiz: [
      {
        q: "What do you own when you buy a company's share?",
        options: ["A loan to the company", "A small part of the company", "A guaranteed monthly payment", "Some of its products"],
        answer: 1,
        why: "A share is a slice of ownership, which is why its value rises and falls with the business.",
      },
      {
        q: "What is a dividend?",
        options: ["A fee for trading", "Part of a company's profit paid to shareholders", "A type of tax", "The price of one share"],
        answer: 1,
        why: "Companies that pay dividends share some of their profit with the people who own their shares.",
      },
      {
        q: "Which of these is an Indian stock exchange?",
        options: ["Nasdaq", "NSE", "NYSE", "LSE"],
        answer: 1,
        why: "The National Stock Exchange (NSE) and the BSE are India's main exchanges.",
      },
    ],
  },
  2: {
    ideas: [
      {
        title: "You're lending, not owning",
        body: "A fixed deposit lends money to a bank; a bond lends it to a government or company. Both pay you interest.",
      },
      { title: "The return is fixed upfront", body: "You know the rate when you start, unlike shares, whose returns can't be known in advance." },
      {
        title: "Built-in safety",
        body: "In India, bank deposits are insured by the DICGC up to ₹5 lakh per depositor per bank, including interest.",
      },
      {
        title: "Rates and bond prices move opposite ways",
        body: "When interest rates rise, older bonds paying less become less attractive, so their prices fall.",
      },
    ],
    quiz: [
      {
        q: "When you buy a bond, you are…",
        options: ["Buying part of a company", "Lending money to the issuer", "Buying gold", "Opening a savings account"],
        answer: 1,
        why: "A bond is a loan: the issuer pays you interest and returns your money at the end.",
      },
      {
        q: "Interest rates rise. What usually happens to the price of bonds you already hold?",
        options: ["It rises", "It falls", "It stays exactly the same", "The bond is cancelled"],
        answer: 1,
        why: "New bonds now pay more, so buyers will only take your lower-paying bond at a lower price.",
      },
      {
        q: "Indian bank deposits are insured up to how much per depositor per bank?",
        options: ["₹1 lakh", "₹5 lakh", "₹50 lakh", "There's no insurance"],
        answer: 1,
        why: "DICGC insurance covers up to ₹5 lakh per depositor in each bank.",
      },
    ],
  },
  3: {
    ideas: [
      {
        title: "Own the whole market in one fund",
        body: "An index fund buys every company in an index, such as the Nifty 50 or the S&P 500, in the same proportions.",
      },
      { title: "Low fees", body: "No team is paid to pick stocks, so the yearly fee (the expense ratio) is usually low." },
      {
        title: "Fees compound too",
        body: "₹1 lakh growing 30 years at 10% reaches about ₹17.4 lakh; at 9% (a 1% fee) only about ₹13.3 lakh, roughly a quarter less.",
      },
      {
        title: "Hard to beat",
        body: "Over long periods, most actively managed funds fail to beat their index once fees are counted.",
      },
    ],
    quiz: [
      {
        q: "What does a Nifty 50 index fund hold?",
        options: ["The 50 fastest-growing startups", "The 50 companies in the Nifty 50 index", "50 government bonds", "Gold from 50 countries"],
        answer: 1,
        why: "It copies the index, so it owns the same 50 large companies.",
      },
      {
        q: "Why do index funds usually charge lower fees?",
        options: ["They're run by the government", "No team is paid to pick stocks", "They don't hold any shares", "They aren't regulated"],
        answer: 1,
        why: "Following an index is cheap to run compared with paying analysts to choose stocks.",
      },
      {
        q: "₹1 lakh grows for 30 years at 10% versus 9% a year. About how much less do you end up with?",
        options: ["1% less", "About a quarter less", "Exactly half", "No difference"],
        answer: 1,
        why: "About ₹17.4 lakh versus ₹13.3 lakh. A small yearly fee compounds into a big gap.",
      },
    ],
  },
  4: {
    ideas: [
      { title: "A long-standing store of value", body: "Gold has held its value for centuries and often rises when markets are under stress." },
      { title: "It pays no income", body: "Gold earns no interest or dividends. Your return comes only from its price changing." },
      {
        title: "Many ways to own it",
        body: "Jewellery (with making charges), coins and bars (which need storing), gold ETFs and funds (which trade like shares), and Sovereign Gold Bonds.",
      },
      { title: "Usually a small slice", body: "Many investors keep gold as a small part of their portfolio, to balance their shares." },
    ],
    quiz: [
      {
        q: "How does gold make money for its owner?",
        options: ["Monthly interest", "Dividends", "Only through price changes", "Rent"],
        answer: 2,
        why: "Gold produces no income, so the only return is a higher price when you sell.",
      },
      {
        q: "Which way of owning gold avoids storage worries and trades like a share?",
        options: ["Jewellery", "Coins in a bank locker", "A gold ETF", "Bars at home"],
        answer: 2,
        why: "A gold ETF tracks the gold price and is bought and sold on a stock exchange.",
      },
      {
        q: "Why do investors often hold some gold alongside shares?",
        options: ["It always beats shares", "It often holds up when share markets fall", "It pays the highest income", "Its price never changes"],
        answer: 1,
        why: "Gold tends to move differently from shares, which can soften the blow in a downturn.",
      },
    ],
  },
  5: {
    ideas: [
      {
        title: "Digital money on a shared ledger",
        body: "Cryptocurrencies run on a blockchain: a public record of transactions kept by many computers rather than one bank.",
      },
      {
        title: "Extremely volatile",
        body: "Prices can swing by double digits in days. Bitcoin has fallen more than 70% from a peak several times.",
      },
      {
        title: "Risks beyond price",
        body: "Exchange hacks, scams and lost passwords can wipe out holdings, and rules keep changing.",
      },
      {
        title: "How India taxes it",
        body: "Since 2022, India has taxed gains on crypto at a flat 30%, with 1% TDS on transfers.",
      },
    ],
    quiz: [
      {
        q: "What is a blockchain?",
        options: ["A bank's private ledger", "A shared record kept by many computers", "A kind of credit card", "A government database"],
        answer: 1,
        why: "No single bank controls it: many computers keep matching copies of the record.",
      },
      {
        q: "You lose the private key to your crypto wallet. What usually happens?",
        options: ["Your bank resets it", "You lose access to the coins for good", "The coins move to your email", "Nothing"],
        answer: 1,
        why: "Whoever holds the key controls the coins. There's usually no way to recover it.",
      },
      {
        q: "Which statement about crypto prices is true?",
        options: ["They're as stable as FDs", "They can swing sharply within days", "The RBI sets them", "They only go up"],
        answer: 1,
        why: "Crypto is one of the most volatile things people invest in.",
      },
    ],
  },
  6: {
    ideas: [
      {
        title: "Starting early beats saving more later",
        body: "₹5,000 a month at 10% grows to about ₹1.9 crore over 35 years, but only about ₹67 lakh over 25.",
      },
      {
        title: "Your retirement number",
        body: "A common rule of thumb is 25 times your yearly spending (the 4% rule). With India's higher inflation, many planners aim higher.",
      },
      {
        title: "Inflation moves the goalposts",
        body: "At 6% inflation, ₹50,000 of monthly spending today becomes about ₹2.9 lakh a month in 30 years.",
      },
      {
        title: "Use tax-friendly accounts",
        body: "EPF, PPF and NPS in India, or a 401(k) and IRA in the US, reward long-term saving with tax benefits.",
      },
    ],
    quiz: [
      {
        q: "Why does starting to save for retirement early matter so much?",
        options: ["Young people get higher interest", "Compounding has more years to work", "Taxes are lower", "It doesn't matter"],
        answer: 1,
        why: "Each extra year lets your returns earn returns of their own.",
      },
      {
        q: "The 4% rule suggests you need roughly how many times your yearly spending to retire?",
        options: ["4 times", "10 times", "25 times", "100 times"],
        answer: 2,
        why: "Withdrawing 4% a year means your pot is 1 ÷ 0.04 = 25 times what you spend.",
      },
      {
        q: "Which of these is an Indian retirement savings scheme?",
        options: ["401(k)", "PPF", "Roth IRA", "ISA"],
        answer: 1,
        why: "The Public Provident Fund is a long-term, tax-friendly savings scheme in India.",
      },
    ],
  },
  7: {
    ideas: [
      { title: "Pooled money, professionally managed", body: "A mutual fund pools money from many people, and a fund manager invests it for them." },
      {
        title: "The main types",
        body: "Equity funds hold shares, debt funds hold bonds, hybrid funds hold both, and index funds copy an index.",
      },
      {
        title: "Watch the yearly cost",
        body: "Every fund charges an expense ratio. In India, direct plans cost less than regular plans because no distributor commission is paid.",
      },
      { title: "You buy units at the NAV", body: "The net asset value is the value of one unit, worked out at the end of each business day." },
    ],
    quiz: [
      {
        q: "What is a fund's NAV?",
        options: ["The manager's salary", "The value of one unit of the fund", "The minimum investment", "A tax on gains"],
        answer: 1,
        why: "NAV is the fund's total value divided by the number of units.",
      },
      {
        q: "Why does a direct plan usually cost less than a regular plan of the same fund?",
        options: ["It holds fewer shares", "No distributor commission is included", "It isn't regulated", "It pays no dividends"],
        answer: 1,
        why: "Regular plans include a commission for the distributor; direct plans don't.",
      },
      {
        q: "A fund that invests mainly in bonds is called…",
        options: ["An equity fund", "A debt fund", "A gold fund", "A sector fund"],
        answer: 1,
        why: "Debt funds lend money by buying bonds and other fixed-income investments.",
      },
    ],
  },
  8: {
    ideas: [
      { title: "Don't put all your eggs in one basket", body: "Spread your money so that one bad investment can't sink everything." },
      {
        title: "Spread across and within",
        body: "Across types of investment (shares, bonds, gold, cash) and within them (many companies, sectors and countries).",
      },
      {
        title: "Mix things that move differently",
        body: "When shares fall, bonds or gold may hold up. That balance smooths the ride.",
      },
      {
        title: "Rebalance about once a year",
        body: "Bring your mix back to your target: trim what grew most and top up what lagged.",
      },
    ],
    quiz: [
      {
        q: "What is the main goal of diversification?",
        options: ["To guarantee profits", "To limit the damage any one investment can do", "To avoid all taxes", "To trade more often"],
        answer: 1,
        why: "Diversification can't promise profits, but it stops one failure from hurting too much.",
      },
      {
        q: "Which portfolio is the most diversified?",
        options: ["Everything in one company", "Shares of five banks", "An index fund plus bonds and some gold", "Only cryptocurrency"],
        answer: 2,
        why: "It spreads money across many companies and across different kinds of investment.",
      },
      {
        q: "What does rebalancing mean?",
        options: ["Selling everything when markets fall", "Bringing your mix back to its target", "Moving all money to cash", "Checking prices daily"],
        answer: 1,
        why: "Rebalancing keeps your risk where you planned it to be.",
      },
    ],
  },
  9: {
    ideas: [
      { title: "Two ways property pays", body: "Rent coming in each month, and the property's value rising over time." },
      {
        title: "Big costs beyond the price",
        body: "Stamp duty and registration, maintenance, property tax and months without a tenant all eat into returns.",
      },
      { title: "Rental yields are often modest", body: "In many Indian cities, a year's rent comes to only about 2–4% of a home's price." },
      {
        title: "Hard to sell quickly",
        body: "Property can take months to sell. REITs let you invest in property with small amounts and sell on a stock exchange.",
      },
    ],
    quiz: [
      {
        q: "A flat worth ₹50 lakh earns ₹1.5 lakh rent a year. What is its gross rental yield?",
        options: ["1.5%", "3%", "15%", "30%"],
        answer: 1,
        why: "1.5 ÷ 50 = 0.03, or 3% a year before costs.",
      },
      {
        q: "What makes property 'illiquid'?",
        options: ["It can't be insured", "It can take months to sell", "It pays no rent", "Its value never changes"],
        answer: 1,
        why: "Liquidity is how quickly you can turn something into cash at a fair price.",
      },
      {
        q: "What lets you invest in property with a small amount and sell on a stock exchange?",
        options: ["A home loan", "A REIT", "A fixed deposit", "A credit card"],
        answer: 1,
        why: "A real estate investment trust owns income-producing property and trades like a share.",
      },
    ],
  },
  10: {
    ideas: [
      {
        title: "Primary and secondary markets",
        body: "Companies raise money by selling new shares in an IPO. After that, investors trade those shares with each other on an exchange.",
      },
      { title: "Regulators keep it fair", body: "SEBI oversees India's markets; the SEC does the same job in the US." },
      { title: "What you need to start", body: "In India, a demat account to hold your shares and a broker to buy and sell them." },
      {
        title: "Two numbers worth knowing",
        body: "Market capitalisation is share price × number of shares. The P/E ratio is the share price ÷ earnings per share.",
      },
    ],
    quiz: [
      {
        q: "When a company first sells shares to the public, it's called…",
        options: ["A dividend", "An IPO", "A buyback", "A split"],
        answer: 1,
        why: "An initial public offering is how a company lists on an exchange and raises money.",
      },
      {
        q: "Who regulates the stock market in India?",
        options: ["RBI", "SEBI", "NPCI", "IRDAI"],
        answer: 1,
        why: "The Securities and Exchange Board of India regulates the securities markets.",
      },
      {
        q: "A company has 10 crore shares priced at ₹200. What is its market capitalisation?",
        options: ["₹200 crore", "₹2,000 crore", "₹20 crore", "₹10 crore"],
        answer: 1,
        why: "10 crore shares × ₹200 = ₹2,000 crore.",
      },
    ],
  },
};

/** Every quiz question with its lesson id, for the daily question. */
export const ALL_QUESTIONS = Object.entries(LESSON_CONTENT).flatMap(([id, content]) =>
  content.quiz.map((question, index) => ({ ...question, lessonId: Number(id), index }))
);

/** The same question for everyone on a given day. */
export function questionForDay(isoDate) {
  let h = 0;
  for (const ch of isoDate) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return ALL_QUESTIONS[h % ALL_QUESTIONS.length];
}
