// The three scored questions at the end of every lesson, keyed by lesson id
// (see lessons.js). Getting 2 of 3 right finishes the lesson. Answers are
// option indexes. Also the pool for the question of the day.

export const QUIZZES = {
  0: [
    { q: "Why does money kept as cash lose value over time?", options: ["Banks charge you to hold it", "Inflation raises prices, so it buys less", "Notes wear out", "Interest rates always fall"], answer: 1, why: "Inflation means each rupee or dollar buys a little less every year." },
    { q: "₹10,000 grows 10% a year with returns reinvested. Roughly what is it worth after 10 years?", options: ["₹11,000", "₹20,000", "₹26,000", "₹1,00,000"], answer: 2, why: "Compounding: 10,000 × 1.1¹⁰ ≈ ₹25,900. Simple interest would give only ₹20,000." },
    { q: "Which money belongs in savings rather than investments?", options: ["Retirement money 30 years away", "Your emergency fund", "Money you won't touch for 10 years", "A college fund 15 years away"], answer: 1, why: "An emergency fund has to be safe and ready to use at short notice." },
  ],
  1: [
    { q: "What do you own when you buy a company's share?", options: ["A loan to the company", "A small part of the company", "A guaranteed monthly payment", "Some of its products"], answer: 1, why: "A share is a slice of ownership, which is why its value rises and falls with the business." },
    { q: "What is a dividend?", options: ["A fee for trading", "Part of a company's profit paid to shareholders", "A type of tax", "The price of one share"], answer: 1, why: "Companies that pay dividends share some of their profit with the people who own their shares." },
    { q: "Which of these is an Indian stock exchange?", options: ["Nasdaq", "NSE", "NYSE", "LSE"], answer: 1, why: "The National Stock Exchange (NSE) and the BSE are India's main exchanges." },
  ],
  2: [
    { q: "When you buy a bond, you are…", options: ["Buying part of a company", "Lending money to the issuer", "Buying gold", "Opening a savings account"], answer: 1, why: "A bond is a loan: the issuer pays you interest and returns your money at the end." },
    { q: "Interest rates rise. What usually happens to the price of bonds you already hold?", options: ["It rises", "It falls", "It stays exactly the same", "The bond is cancelled"], answer: 1, why: "New bonds now pay more, so buyers will only take your lower-paying bond at a lower price." },
    { q: "Indian bank deposits are insured up to how much per depositor per bank?", options: ["₹1 lakh", "₹5 lakh", "₹50 lakh", "There's no insurance"], answer: 1, why: "DICGC insurance covers up to ₹5 lakh per depositor in each bank." },
  ],
  3: [
    { q: "What does a Nifty 50 index fund hold?", options: ["The 50 fastest-growing startups", "The 50 companies in the Nifty 50 index", "50 government bonds", "Gold from 50 countries"], answer: 1, why: "It copies the index, so it owns the same 50 large companies." },
    { q: "Why do index funds usually charge lower fees?", options: ["They're run by the government", "No team is paid to pick stocks", "They don't hold any shares", "They aren't regulated"], answer: 1, why: "Following an index is cheap to run compared with paying analysts to choose stocks." },
    { q: "₹1 lakh grows for 30 years at 10% versus 9% a year. About how much less do you end up with?", options: ["1% less", "About a quarter less", "Exactly half", "No difference"], answer: 1, why: "About ₹17.4 lakh versus ₹13.3 lakh. A small yearly fee compounds into a big gap." },
  ],
  4: [
    { q: "How does gold make money for its owner?", options: ["Monthly interest", "Dividends", "Only through price changes", "Rent"], answer: 2, why: "Gold produces no income, so the only return is a higher price when you sell." },
    { q: "Which way of owning gold avoids storage worries and trades like a share?", options: ["Jewellery", "Coins in a bank locker", "A gold ETF", "Bars at home"], answer: 2, why: "A gold ETF tracks the gold price and is bought and sold on a stock exchange." },
    { q: "Why do investors often hold some gold alongside shares?", options: ["It always beats shares", "It often holds up when share markets fall", "It pays the highest income", "Its price never changes"], answer: 1, why: "Gold tends to move differently from shares, which can soften the blow in a downturn." },
  ],
  5: [
    { q: "What is a blockchain?", options: ["A bank's private ledger", "A shared record kept by many computers", "A kind of credit card", "A government database"], answer: 1, why: "No single bank controls it: many computers keep matching copies of the record." },
    { q: "You lose the private key to your crypto wallet. What usually happens?", options: ["Your bank resets it", "You lose access to the coins for good", "The coins move to your email", "Nothing"], answer: 1, why: "Whoever holds the key controls the coins. There's usually no way to recover it." },
    { q: "Which statement about crypto prices is true?", options: ["They're as stable as FDs", "They can swing sharply within days", "The RBI sets them", "They only go up"], answer: 1, why: "Crypto is one of the most volatile things people invest in." },
  ],
  6: [
    { q: "Why does starting to save for retirement early matter so much?", options: ["Young people get higher interest", "Compounding has more years to work", "Taxes are lower", "It doesn't matter"], answer: 1, why: "Each extra year lets your returns earn returns of their own." },
    { q: "The 4% rule suggests you need roughly how many times your yearly spending to retire?", options: ["4 times", "10 times", "25 times", "100 times"], answer: 2, why: "Withdrawing 4% a year means your pot is 1 ÷ 0.04 = 25 times what you spend." },
    { q: "Which of these is an Indian retirement savings scheme?", options: ["401(k)", "PPF", "Roth IRA", "ISA"], answer: 1, why: "The Public Provident Fund is a long-term, tax-friendly savings scheme in India." },
  ],
  7: [
    { q: "What is a fund's NAV?", options: ["The manager's salary", "The value of one unit of the fund", "The minimum investment", "A tax on gains"], answer: 1, why: "NAV is the fund's total value divided by the number of units." },
    { q: "Why does a direct plan usually cost less than a regular plan of the same fund?", options: ["It holds fewer shares", "No distributor commission is included", "It isn't regulated", "It pays no dividends"], answer: 1, why: "Regular plans include a commission for the distributor; direct plans don't." },
    { q: "A fund that invests mainly in bonds is called…", options: ["An equity fund", "A debt fund", "A gold fund", "A sector fund"], answer: 1, why: "Debt funds lend money by buying bonds and other fixed-income investments." },
  ],
  8: [
    { q: "What is the main goal of diversification?", options: ["To guarantee profits", "To limit the damage any one investment can do", "To avoid all taxes", "To trade more often"], answer: 1, why: "Diversification can't promise profits, but it stops one failure from hurting too much." },
    { q: "Which portfolio is the most diversified?", options: ["Everything in one company", "Shares of five banks", "An index fund plus bonds and some gold", "Only cryptocurrency"], answer: 2, why: "It spreads money across many companies and across different kinds of investment." },
    { q: "What does rebalancing mean?", options: ["Selling everything when markets fall", "Bringing your mix back to its target", "Moving all money to cash", "Checking prices daily"], answer: 1, why: "Rebalancing keeps your risk where you planned it to be." },
  ],
  9: [
    { q: "A flat worth ₹50 lakh earns ₹1.5 lakh rent a year. What is its gross rental yield?", options: ["1.5%", "3%", "15%", "30%"], answer: 1, why: "1.5 ÷ 50 = 0.03, or 3% a year before costs." },
    { q: "What makes property 'illiquid'?", options: ["It can't be insured", "It can take months to sell", "It pays no rent", "Its value never changes"], answer: 1, why: "Liquidity is how quickly you can turn something into cash at a fair price." },
    { q: "What lets you invest in property with a small amount and sell on a stock exchange?", options: ["A home loan", "A REIT", "A fixed deposit", "A credit card"], answer: 1, why: "A real estate investment trust owns income-producing property and trades like a share." },
  ],
  10: [
    { q: "When a company first sells shares to the public, it's called…", options: ["A dividend", "An IPO", "A buyback", "A split"], answer: 1, why: "An initial public offering is how a company lists on an exchange and raises money." },
    { q: "Who regulates the stock market in India?", options: ["RBI", "SEBI", "NPCI", "IRDAI"], answer: 1, why: "The Securities and Exchange Board of India regulates the securities markets." },
    { q: "A company has 10 crore shares priced at ₹200. What is its market capitalisation?", options: ["₹200 crore", "₹2,000 crore", "₹20 crore", "₹10 crore"], answer: 1, why: "10 crore shares × ₹200 = ₹2,000 crore." },
  ],
  11: [
    { q: "Your take-home pay is ₹60,000 a month. Under the 50/30/20 rule, how much goes to wants?", options: ["₹12,000", "₹18,000", "₹30,000", "₹6,000"], answer: 1, why: "Wants get 30%: ₹60,000 × 0.3 = ₹18,000. Needs get ₹30,000 and saving ₹12,000." },
    { q: "What does “pay yourself first” mean?", options: ["Spend on yourself before paying bills", "Move money to savings on payday, then spend what's left", "Ask for your salary in advance", "Pay off loans before anything else"], answer: 1, why: "Saving happens automatically at the start of the month, so it never depends on what's left over." },
    { q: "You pay ₹24,000 a year for insurance in one go. What's the budgeting fix?", options: ["Put it on a credit card", "Set aside ₹2,000 a month in a sinking fund", "Skip the insurance", "Use the emergency fund each year"], answer: 1, why: "A sinking fund spreads a known yearly cost into monthly amounts, so it doesn't wreck one month." },
  ],
  20: [
    { q: "Which of these is a well-defined money goal?", options: ["“Save more this year”", "“Be financially free”", "“$12,000 for a car deposit by June 2028”", "“Invest in good stocks”"], answer: 2, why: "A goal has an amount and a date, so you can work out the monthly saving." },
    { q: "Where should money for a goal 18 months away usually sit?", options: ["A small-cap fund", "A fixed deposit, high-yield savings or short-term debt fund", "Cryptocurrency", "A single company's shares"], answer: 1, why: "Short-term money can't afford a share-market fall, so it belongs somewhere stable." },
    { q: "A goal costs ₹10 lakh in today's prices and is 10 years away. Inflation is 5% a year. Roughly what will it cost then?", options: ["₹10 lakh", "₹12 lakh", "₹16 lakh", "₹25 lakh"], answer: 2, why: "₹10 lakh × 1.05¹⁰ ≈ ₹16.3 lakh. Long-term goals need pricing in future money." },
  ],
  12: [
    { q: "How big should an emergency fund usually be?", options: ["One week of pay", "3–6 months of essential expenses", "One year of total salary", "Whatever is left at month-end"], answer: 1, why: "Three to six months of essentials covers most job losses and big surprises; more if your income is uncertain." },
    { q: "Which is the best place for an emergency fund?", options: ["Shares of one company", "Cryptocurrency", "A high-yield savings account or sweep-in FD", "A PPF account"], answer: 2, why: "It must be safe and available within a day or two. Shares and crypto can fall; PPF is locked for years." },
    { q: "Which of these is a genuine emergency-fund expense?", options: ["A holiday sale on flights", "Your yearly insurance renewal", "Losing your job", "A new phone launch"], answer: 2, why: "Emergencies are unexpected, necessary and urgent. Predictable costs belong in sinking funds." },
  ],
  13: [
    { q: "How does a bank mainly make money?", options: ["Printing money", "Lending at a higher rate than it pays depositors", "Charging the government", "Investing only in gold"], answer: 1, why: "The gap between interest charged on loans and paid on deposits is the bank's core income." },
    { q: "Which figure should you use to compare savings accounts?", options: ["APY (or effective yield)", "The bank's share price", "The minimum balance", "APR on loans"], answer: 0, why: "APY includes compounding, so it shows what you actually earn in a year." },
    { q: "How much of your US bank deposits does the FDIC insure?", options: ["$25,000 per bank", "$100,000 in total", "$250,000 per depositor, per bank, per ownership category", "Everything you own"], answer: 2, why: "FDIC insurance covers up to $250,000 per depositor, per insured bank, for each ownership category." },
  ],
  15: [
    { q: "What makes compound interest grow faster than simple interest?", options: ["A higher starting amount", "Interest is earned on past interest too", "Banks add a bonus", "Tax is lower"], answer: 1, why: "With compounding, each year's return is calculated on the growing balance, not just the original money." },
    { q: "Using the Rule of 72, how long does money take to double at 6% a year?", options: ["6 years", "12 years", "18 years", "72 years"], answer: 1, why: "72 ÷ 6 = 12 years." },
    { q: "Which of these is compounding working against you?", options: ["A growing SIP", "An unpaid credit card balance", "Reinvested dividends", "An FD with quarterly interest"], answer: 1, why: "Card interest is charged on unpaid interest too, so balances snowball at very high rates." },
  ],
  14: [
    { q: "What does 5% inflation mean?", options: ["Your salary rises 5%", "Prices are about 5% higher than a year ago", "Banks pay 5% interest", "The stock market rose 5%"], answer: 1, why: "Inflation measures how fast the general level of prices rises." },
    { q: "An FD pays 7%, you're taxed at 30% and inflation is 5%. What's your real return after tax?", options: ["About +7%", "About +2%", "About 0%", "About +12%"], answer: 2, why: "7% × 0.7 = 4.9% after tax, which is roughly equal to 5% inflation, so your buying power barely changes." },
    { q: "What inflation rate does India's RBI aim for?", options: ["0%", "2%", "4%, within a 2–6% band", "10%"], answer: 2, why: "The RBI's target is 4% consumer price inflation, with a tolerance band of 2–6%." },
  ],
  21: [
    { q: "What is CTC in an Indian job offer?", options: ["The salary credited to your account", "The employer's total yearly cost for you, including its own PF and bonuses", "Your tax for the year", "The cost of your training"], answer: 1, why: "Cost to company includes items you don't receive monthly, so take-home pay is lower." },
    { q: "Which of these is usually deducted from an Indian payslip?", options: ["HRA", "Employee provident fund (PF)", "Special allowance", "Basic pay"], answer: 1, why: "12% of basic pay goes to your EPF account. HRA and allowances are earnings, not deductions." },
    { q: "You get a large US tax refund every spring. What does it mean?", options: ["You earned a bonus", "Too much tax was withheld during the year", "You paid too little tax", "The IRS made a mistake"], answer: 1, why: "A refund returns tax you overpaid through withholding. Adjusting your W-4 puts that money in your paycheck instead." },
  ],
  16: [
    { q: "Which factor carries the most weight in a FICO score?", options: ["Credit mix", "Payment history", "Number of cards", "Your income"], answer: 1, why: "Payment history counts for about 35%. Income isn't part of your score." },
    { q: "Your card limit is ₹1,00,000. Which statement balance is best for your score?", options: ["₹90,000", "₹50,000", "₹8,000", "Always ₹0, never use the card"], answer: 2, why: "Under 10% utilisation is ideal. Using the card lightly and paying in full builds history." },
    { q: "What's a good way to start building credit with no history?", options: ["Take a large personal loan", "A secured or student card with one small bill on autopay", "Apply for many cards at once", "Pay a credit repair company"], answer: 1, why: "A low-limit card used lightly and paid in full builds a record of on-time payments." },
  ],
  17: [
    { q: "How do you avoid paying any interest on a credit card?", options: ["Pay the minimum due on time", "Pay the full statement balance by the due date", "Use it only on weekends", "Pay half the balance"], answer: 1, why: "Paying the full statement balance keeps the interest-free period. Anything less triggers interest." },
    { q: "Why is withdrawing cash with a credit card expensive?", options: ["ATMs charge nothing", "A fee plus interest from the first day, with no interest-free period", "It lowers your limit permanently", "It's illegal"], answer: 1, why: "Cash advances carry a fee of about 2.5–5% and start charging interest immediately." },
    { q: "When paying abroad, the terminal offers to charge you in rupees instead of euros. What should you usually choose?", options: ["Rupees", "Euros, the local currency", "Split it", "It never matters"], answer: 1, why: "Charging in your home currency (dynamic currency conversion) usually uses a worse exchange rate." },
  ],
  18: [
    { q: "Which of these is usually the most harmful debt?", options: ["An affordable home loan", "An education loan for a high-demand degree", "A credit card balance carried every month", "A small business loan with a plan"], answer: 2, why: "Card balances cost 20–45% a year and usually pay for things that don't hold value." },
    { q: "Which debt does the avalanche method pay off first?", options: ["The smallest balance", "The highest interest rate", "The newest loan", "The oldest loan"], answer: 1, why: "Avalanche targets the highest rate first, which saves the most interest." },
    { q: "A loan offer stretches repayment from 3 to 5 years to lower the EMI. What usually happens to the total interest?", options: ["It falls", "It rises", "It stays the same", "It disappears"], answer: 1, why: "You borrow for longer, so you pay interest for more months, even though each payment is smaller." },
  ],
  19: [
    { q: "A caller from “your bank” asks for the OTP they just sent you. What should you do?", options: ["Read it out quickly", "Hang up and call the bank on the number from its website", "Share only half of it", "Send it by SMS instead"], answer: 1, why: "Banks never ask for OTPs. Hang up and contact them yourself through an official number." },
    { q: "Someone says you'll receive ₹2,000 if you enter your UPI PIN. What's going on?", options: ["A normal refund", "A scam: you only enter a PIN to pay, never to receive", "A bank verification step", "A cashback offer"], answer: 1, why: "Entering your PIN approves a payment out of your account." },
    { q: "You've just been scammed through a bank transfer in India. What should you do first?", options: ["Wait a few days to see what happens", "Pay a recovery agent to get it back", "Call your bank and the 1930 cybercrime helpline immediately", "Post about it on social media"], answer: 2, why: "Reporting fast gives the best chance of freezing the money. Recovery “agents” are usually scammers too." },
  ],
  22: [
    { q: "What is a risk premium?", options: ["A fee for risky investments", "The extra expected return investors earn for taking more risk", "Insurance against losses", "A tax on gains"], answer: 1, why: "Riskier assets must offer higher expected returns, on average over long periods, to attract investors." },
    { q: "How has holding US shares for 20 years compared with holding them for 1 year, historically?", options: ["Losses were more common over 20 years", "Single years were often negative; 20-year periods have all been positive so far", "They're exactly the same", "20-year returns were always above 15%"], answer: 1, why: "Time smooths out bad years. Roughly one year in four lost money, but no 20-year period has." },
    { q: "You'd panic and sell if your investments fell 25%, even though your goal is 30 years away. What should guide your mix?", options: ["Only your time horizon", "The lower of your risk tolerance and risk capacity", "Whatever returned most last year", "Your friends' portfolios"], answer: 1, why: "A portfolio you'll abandon in a fall is too risky for you, whatever your timeline says." },
  ],
  25: [
    { q: "How is an ETF different from a regular mutual fund?", options: ["It trades on an exchange during the day, like a share", "It only holds bonds", "It can't track an index", "It has no fees"], answer: 0, why: "ETF units are bought and sold between investors on an exchange at market prices." },
    { q: "Why use a limit order when buying an ETF?", options: ["It's cheaper in tax", "It stops you paying far more than the ETF's value if the price spikes or the spread is wide", "It guarantees a profit", "Exchanges require it"], answer: 1, why: "A limit order sets the most you'll pay, protecting you from poor prices." },
    { q: "Why are leveraged ETFs unsuitable for long-term investing?", options: ["They're illegal", "They reset daily, so long-run returns can differ wildly from the multiple promised", "They pay no dividends", "They only trade once a year"], answer: 1, why: "Daily resetting causes decay over time, especially in choppy markets." },
  ],
  26: [
    { q: "What happens to your SIP when the market falls?", options: ["It stops automatically", "The same amount buys more units", "It buys fewer units", "The fund refunds you"], answer: 1, why: "A fixed amount buys more units at lower prices, which lowers your average cost." },
    { q: "What does research suggest usually does better for a windfall: investing at once or spreading it over a year?", options: ["Spreading it, always", "Investing at once, about two-thirds of the time", "They're identical", "Keeping it in cash"], answer: 1, why: "Markets rise more often than they fall, so earlier investment usually wins, though not every time." },
    { q: "Which measure correctly shows a SIP's annual return?", options: ["NAV", "XIRR", "Expense ratio", "Total invested ÷ years"], answer: 1, why: "XIRR accounts for each monthly instalment being invested for a different length of time." },
  ],
  27: [
    { q: "What does asset allocation mean?", options: ["Picking the best single stock", "How you split money between shares, bonds, cash and other assets", "Moving money between banks", "Choosing a broker"], answer: 1, why: "Your mix of asset classes drives most of your portfolio's growth and swings." },
    { q: "Your target is 70% shares, 30% bonds. After a boom, shares are 78%. What does rebalancing mean here?", options: ["Buy more shares", "Move money from shares to bonds (or send new money to bonds)", "Sell everything", "Do nothing ever"], answer: 1, why: "Rebalancing brings the mix back to target, trimming what grew most." },
    { q: "Which is the most tax-friendly way to rebalance?", options: ["Sell winners every month", "Direct new contributions to whatever is below target", "Rebalance daily", "Move everything to gold"], answer: 1, why: "Using new money avoids selling, so no capital gains tax is triggered." },
  ],
  28: [
    { q: "What's the first priority for most people with a US 401(k) that has a match?", options: ["Contribute nothing until debts are gone", "Contribute at least enough to get the full employer match", "Put everything into an HSA first", "Invest only in a brokerage account"], answer: 1, why: "The match is an instant return of 50–100% on your contribution." },
    { q: "What's the main difference between Roth and traditional accounts?", options: ["Roth accounts can't hold shares", "Traditional gives a tax break now; Roth gives tax-free withdrawals later", "Roth accounts have no limits", "Traditional accounts are only for students"], answer: 1, why: "The difference is when you pay tax: now (Roth) or in retirement (traditional)." },
    { q: "Why is an HSA called triple tax-advantaged?", options: ["It pays triple interest", "Money goes in, grows and comes out for medical costs, all tax-free", "It's taxed three times", "It has three owners"], answer: 1, why: "Contributions, growth and qualified medical withdrawals are all tax-free." },
  ],
  29: [
    { q: "Under the new tax regime (FY 2025–26 onwards), roughly how much salary can a salaried person earn with no income tax?", options: ["₹3 lakh", "₹7 lakh", "₹12.75 lakh", "₹25 lakh"], answer: 2, why: "The ₹12 lakh rebate plus the ₹75,000 standard deduction means no tax up to ₹12.75 lakh of salary." },
    { q: "Which Section 80C investment has the shortest lock-in?", options: ["PPF", "Tax-saver FD", "ELSS", "NSC"], answer: 2, why: "ELSS funds have a 3-year lock-in; PPF is 15 years and tax-saver FDs 5 years." },
    { q: "How are long-term gains on equity funds held over 12 months taxed?", options: ["At your slab rate", "12.5% on gains above ₹1.25 lakh a year", "Flat 30%", "Not at all"], answer: 1, why: "Since July 2024, long-term equity gains above ₹1.25 lakh a year are taxed at 12.5%." },
  ],
  30: [
    { q: "Which risk is most worth insuring?", options: ["A cracked phone screen", "A large hospital bill", "A late train", "A broken umbrella"], answer: 1, why: "Insure losses you couldn't afford; cover small costs from savings." },
    { q: "What kind of life insurance gives the most cover for the money?", options: ["Endowment plan", "ULIP", "Term insurance", "Money-back plan"], answer: 2, why: "Term insurance only pays on death during the term, so it's far cheaper per rupee of cover." },
    { q: "Why shouldn't you rely only on your employer's health insurance?", options: ["It never pays claims", "It ends when you leave or lose your job", "It's illegal", "It only covers dental care"], answer: 1, why: "Your own policy keeps you covered between jobs and as you get older." },
  ],
  31: [
    { q: "What does loss aversion mean?", options: ["Avoiding all investments", "Losses feel about twice as painful as equal gains feel good", "Losing money on purpose", "Insurance against losses"], answer: 1, why: "This imbalance drives panic selling and avoiding sensible risks." },
    { q: "You buy a coin only because it tripled last month and everyone is talking about it. Which bias is this?", options: ["Anchoring", "Herd behaviour and FOMO", "Mental accounting", "Loss aversion"], answer: 1, why: "Following the crowd after prices have already soared." },
    { q: "Which habit best protects you from emotional investing?", options: ["Checking prices hourly", "Automating investments and writing down your rules", "Following social media tips", "Trading on gut feeling"], answer: 1, why: "Systems made in calm times stop emotions from making decisions in a panic." },
  ],
  33: [
    { q: "How many hours a week can an F-1 student usually work on campus while classes are in session?", options: ["Unlimited", "Up to 20", "Up to 40", "None"], answer: 1, why: "On-campus work is limited to 20 hours a week during term; full-time is allowed in official breaks." },
    { q: "Which form must every F-1 student file each year, even with no income?", options: ["Form W-2", "Form 8843", "Form 1099", "Form 16"], answer: 1, why: "Form 8843 records your exempt status, whether or not you earned anything." },
    { q: "A money transfer service charges no fee but gives ₹86 per dollar when the market rate is ₹88. What's going on?", options: ["It's free", "The cost is hidden in the exchange rate", "It's a better deal than any fee", "The bank adds the difference later"], answer: 1, why: "A poor rate is a fee by another name: here about 2.3% of what you send." },
  ],
  23: [
    { q: "Which statement shows whether profits are turning into real cash?", options: ["Income statement", "Balance sheet", "Cash flow statement", "Annual general meeting"], answer: 2, why: "The cash flow statement tracks actual cash in and out, unlike accounting profit." },
    { q: "Revenue is ₹800 crore and net profit is ₹80 crore. What's the net margin?", options: ["8%", "10%", "80%", "1%"], answer: 1, why: "80 ÷ 800 = 10%." },
    { q: "What does the balance sheet equation say?", options: ["Revenue = costs + profit", "Assets = liabilities + shareholders' equity", "Cash = profit", "Debt = equity"], answer: 1, why: "Everything a company owns was funded by borrowing or by owners' money." },
  ],
  24: [
    { q: "A share costs ₹600 and earnings per share are ₹30. What's the P/E ratio?", options: ["5", "20", "30", "600"], answer: 1, why: "600 ÷ 30 = 20. You pay ₹20 for every ₹1 of yearly profit." },
    { q: "Which yardstick is most useful for valuing a bank?", options: ["P/S ratio", "P/B ratio", "EV/EBITDA", "PEG ratio"], answer: 1, why: "A bank's assets are mostly financial, so price-to-book is the standard measure." },
    { q: "A share has a very low P/E because profits are expected to shrink. What is this called?", options: ["A moat", "A value trap", "A bull market", "A buyback"], answer: 1, why: "It looks cheap, but the low price reflects real problems." },
  ],
  35: [
    { q: "What does fundamental analysis focus on?", options: ["Chart patterns", "The business, its finances and its value", "Trading volume only", "Social media sentiment"], answer: 1, why: "It studies what a company does, how it earns and what it's worth." },
    { q: "Which is an example of a network-effect moat?", options: ["A factory with low costs", "A payment network that becomes more useful as more people use it", "A patent", "A large cash pile"], answer: 1, why: "Network effects make a product more valuable with every new user." },
    { q: "What did SEBI find about individual intraday traders in 2022–23?", options: ["Most made big profits", "About 7 in 10 lost money", "Exactly half made money", "Nobody lost money"], answer: 1, why: "SEBI's study found around 70% of individual intraday traders lost money." },
  ],
  37: [
    { q: "What usually happens to a share's price on its ex-dividend date?", options: ["It rises by the dividend", "It falls by about the dividend", "It doesn't change", "Trading stops"], answer: 1, why: "The cash leaves the company, so the share is worth about that much less." },
    { q: "A share rose from ₹200 to ₹210 and paid ₹6 in dividends. What's the total return?", options: ["3%", "5%", "8%", "10%"], answer: 2, why: "(10 + 6) ÷ 200 = 8%." },
    { q: "Which is a warning sign of a dividend trap?", options: ["A 2% yield with rising profits", "A payout ratio above 100% for years", "A long record of steady increases", "Strong cash flow"], answer: 1, why: "Paying out more than it earns can't continue; a cut is likely." },
  ],
  32: [
    { q: "Bond yields rose today. What happened to bond prices?", options: ["They rose", "They fell", "No change", "Bonds stopped trading"], answer: 1, why: "Yields and prices always move in opposite directions." },
    { q: "A fund has a duration of 6 years and rates fall by 1 percentage point. Roughly what happens?", options: ["It falls 6%", "It rises about 6%", "It rises 1%", "No change"], answer: 1, why: "Price change ≈ duration × rate change, in the opposite direction." },
    { q: "Which rating is the lowest that still counts as investment grade?", options: ["AAA", "AA", "BBB", "BB"], answer: 2, why: "BBB (Baa3 at Moody's) is the bottom of investment grade; BB and below are high-yield." },
  ],
  36: [
    { q: "What does a central bank usually do when inflation runs well above its target?", options: ["Cuts interest rates", "Raises interest rates", "Prints more money", "Closes the stock market"], answer: 1, why: "Higher rates cool borrowing and spending, which slows price rises." },
    { q: "Why do rising interest rates often hurt fast-growing company shares most?", options: ["They pay more tax", "Their value depends on profits far in the future, which are discounted more heavily", "They can't borrow", "They must pay dividends"], answer: 1, why: "Higher rates shrink today's value of distant cash flows." },
    { q: "What's the RBI's inflation target?", options: ["2%", "4%, within a 2–6% band", "6% exactly", "There isn't one"], answer: 1, why: "India's target is 4% CPI inflation with a tolerance band of 2–6%; the Fed targets 2%." },
  ],
  34: [
    { q: "What's the most an option buyer can lose?", options: ["Nothing", "The premium paid", "The strike price", "Unlimited amounts"], answer: 1, why: "A buyer can let the option expire; the premium is the maximum loss." },
    { q: "You put up $10,000 of margin on futures worth $100,000. The index falls 10%. What happens?", options: ["You lose $1,000", "You lose about $10,000, your whole margin", "Nothing until expiry", "You gain $10,000"], answer: 1, why: "Leverage of 10x turns a 10% fall into a 100% loss of your margin." },
    { q: "Buying a put to protect shares you already own is an example of what?", options: ["Speculation", "Hedging", "Short selling", "Arbitrage"], answer: 1, why: "It limits your loss if the shares fall, like insurance." },
  ],
  39: [
    { q: "When are US RSUs taxed as income?", options: ["When they're granted", "When they vest", "Only when you sell", "Never"], answer: 1, why: "The value of shares at vesting counts as income, and tax is withheld then." },
    { q: "A four-year vesting schedule with a one-year cliff means:", options: ["You get everything after one year", "Nothing vests until 12 months, then 25% at once and the rest over time", "You must stay exactly four years", "You can sell immediately"], answer: 1, why: "Leave before the cliff and you get nothing." },
    { q: "Why is it risky to hold most of your savings in your employer's shares?", options: ["It's illegal", "Your job and savings could fall at the same time", "Dividends are taxed twice", "You can't sell them"], answer: 1, why: "Concentration ties your income and wealth to one company's fate." },
  ],
  38: [
    { q: "What should usually come before investing for long-term goals?", options: ["Picking individual stocks", "An emergency fund, the employer match and paying off high-interest debt", "Buying gold", "Trading options"], answer: 1, why: "Foundations stop you from having to sell investments or borrow expensively." },
    { q: "What's a US \u201cthree-fund portfolio\u201d?", options: ["Three tech stocks", "Total US shares, total international shares and total bonds", "Three savings accounts", "Gold, crypto and cash"], answer: 1, why: "Three broad, cheap index funds cover thousands of companies and bonds." },
    { q: "How often do most long-term investors need to rebalance?", options: ["Daily", "About once a year, or when the mix drifts about 5 points", "Never", "After every news story"], answer: 1, why: "Once a year keeps risk on target without constant trading." },
  ],
};

/** Every quiz question with its lesson id, for the daily question. */
export const ALL_QUESTIONS = Object.entries(QUIZZES).flatMap(([id, quiz]) => quiz.map((question, index) => ({ ...question, lessonId: Number(id), index })));

/** The same question for everyone on a given day. */
export function questionForDay(isoDate) {
  let h = 0;
  for (const ch of isoDate) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return ALL_QUESTIONS[h % ALL_QUESTIONS.length];
}
