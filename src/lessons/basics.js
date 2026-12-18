// Beginner lessons, part 1: budgeting, goals, emergency funds, banks and
// compounding. Format: see src/Components/lesson/Blocks.jsx.

export default {
  11: {
    intro:
      "A budget isn't a diet for your money. It's a plan that tells each rupee or dollar where to go before the month decides for you. Done well, it takes about 15 minutes a week and is the reason some people on modest incomes build real savings while others on big salaries don't.",
    sections: [
      {
        title: "Why budgets fail, and what works instead",
        blocks: [
          "Most budgets fail for the same three reasons: they're too detailed to keep up, they leave no room for fun, or they're based on guesses about spending rather than facts.",
          "The budgets that last share a few habits. They start from what you actually spend, they use a handful of categories rather than forty, and they put saving first instead of hoping something is left at the end of the month.",
          { tip: "Before you plan anything, look back. Export the last two or three months of bank, card and UPI or Venmo transactions and add them up by category. Most people find one or two surprises, often food delivery, subscriptions or small daily spends.", title: "Start with the truth" },
          { h: "The three numbers that matter" },
          {
            list: [
              "**Take-home pay**: what actually lands in your account after tax and deductions, not your salary or CTC.",
              "**Fixed costs**: things that cost the same each month, like rent, loan EMIs, phone plans and insurance.",
              "**Variable costs**: groceries, transport, eating out, shopping. This is where a budget does its work.",
            ],
          },
        ],
      },
      {
        title: "Three methods that work",
        blocks: [
          "There's no single right way to budget. Pick the method that matches how much attention you want to give it.",
          {
            table: {
              head: ["Method", "How it works", "Best for"],
              rows: [
                ["[[50/30/20 rule]]", "50% of take-home pay on needs, 30% on wants, 20% on saving and paying off debt.", "Anyone who wants a simple rule of thumb."],
                ["[[Zero-based budget]]", "Give every unit of income a job until income minus plans equals zero. Saving is one of the jobs.", "People who like detail, or whose income is tight."],
                ["Pay yourself first", "Move a fixed amount to savings and investments on payday, then spend the rest freely.", "People who hate tracking but want to save."],
              ],
              caption: "Many people combine them: pay yourself first, and use 50/30/20 as a check.",
            },
          },
          { widget: "budget" },
          "The 50/30/20 split comes from US personal finance, and it's a starting point, not a law. If you live in an expensive city or are a student, needs might take 60–70%. That's fine; protect the savings share and squeeze wants instead.",
          {
            sort: {
              prompt: "Is it a need or a want?",
              buckets: ["Need", "Want"],
              items: [
                { text: "Rent for your room", bucket: 0, why: "Housing is a basic need." },
                { text: "A streaming subscription", bucket: 1, why: "Nice to have, but you'd survive without it." },
                { text: "Groceries for cooking at home", bucket: 0, why: "Basic food is a need." },
                { text: "Upgrading a phone that still works", bucket: 1, why: "The old phone still does the job." },
                { text: "Minimum payments on a loan", bucket: 0, why: "Missing them damages your credit, so treat them as fixed." },
                { text: "Food delivery three times a week", bucket: 1, why: "Food is a need; delivery is a want." },
                { text: "Health insurance", bucket: 0, why: "One hospital stay can cost more than years of premiums." },
              ],
            },
          },
        ],
      },
      {
        title: "Setting up a budget in 30 minutes",
        blocks: [
          {
            steps: [
              "Write down your monthly take-home pay. If it varies, use your lowest month from the last six.",
              "List fixed costs and subtract them.",
              "Decide your saving amount (aim for at least 10–20%) and set up an automatic transfer or SIP on payday.",
              "Split what's left between variable needs (groceries, transport) and wants.",
              "Add [[sinking fund|sinking funds]] for irregular costs: divide yearly expenses like insurance, festivals, flights home or laptop replacement by 12 and set that aside monthly.",
              "Check in once a week for 10 minutes: are you on track? Adjust next month, don't give up this month.",
            ],
          },
          {
            example: {
              title: "Priya's first budget in Pune",
              lines: [
                "Take-home pay: ₹55,000 a month.",
                "Fixed: rent share ₹14,000, phone and internet ₹800, health insurance ₹1,200, loan EMI ₹6,000. Total ₹22,000.",
                "Pay yourself first: ₹8,000 SIP plus ₹3,000 into the emergency fund on the 1st.",
                "Sinking funds: ₹2,000 for Diwali gifts and travel home.",
                "Left to spend: ₹20,000 for groceries, transport, eating out and shopping.",
              ],
              result: "She saves 20% (₹11,000) without tracking every coffee: she only has to keep variable spending under ₹20,000.",
            },
          },
          { warn: "Watch for [[lifestyle inflation]]. When your income rises, it's easy for spending to rise just as fast. A simple rule: save at least half of every raise.", title: "The raise trap" },
        ],
      },
      {
        title: "Making it stick",
        blocks: [
          "Budgets fail on willpower and succeed on systems. A few that work:",
          {
            list: [
              "**Automate the important things.** Savings, SIPs, rent and bills go out automatically on payday. What's left is yours to spend.",
              "**Use separate accounts.** One for bills, one for spending, one for savings. A low balance in the spending account is a natural brake.",
              "**Give yourself guilt-free money.** A budget with no fun in it gets abandoned. Wants are part of the plan.",
              "**Track weekly, not daily.** Most banking apps and UPI apps categorise spending for you; a weekly glance is enough.",
              "**Review after a bad month, don't quit.** One overspend is information, not failure.",
            ],
          },
          {
            check: {
              q: "Your take-home pay is $3,000 a month. Under the 50/30/20 rule, how much goes to saving and paying off debt?",
              options: ["$300", "$600", "$900", "$1,500"],
              answer: 1,
              why: "20% of $3,000 is $600. Needs get $1,500 and wants $900.",
            },
          },
        ],
      },
    ],
    takeaways: [
      "Start from what you actually spend, using two or three months of real transactions.",
      "50/30/20 is a simple starting split; adjust needs and wants to your life, but protect the saving share.",
      "Pay yourself first: automate savings on payday so they never depend on willpower.",
      "Sinking funds turn big yearly costs into small monthly ones, so they never wreck a month.",
      "Save at least half of every raise to avoid lifestyle inflation.",
    ],
    sources: [
      { label: "Making a budget (CFPB)", url: "https://www.consumerfinance.gov/consumer-tools/money-as-you-grow/" },
      { label: "Financial education resources (RBI)", url: "https://www.rbi.org.in/FinancialEducation/" },
    ],
  },

  20: {
    intro:
      "“I want to be rich” isn't a goal; it's a wish. A goal has a number, a date and a plan. Turning wishes into goals is what tells you how much to save each month, and just as importantly, where that money should sit while it grows.",
    sections: [
      {
        title: "From wish to goal",
        blocks: [
          "A useful money goal answers four questions: what is it for, how much will it cost, when do you need it, and how important is it compared with your other goals?",
          {
            table: {
              head: ["Wish", "Goal"],
              rows: [
                ["“I want to travel.”", "₹1.5 lakh for a Japan trip in October 2028."],
                ["“I should save for emergencies.”", "$9,000, six months of essential costs, by the end of next year."],
                ["“I want to retire comfortably.”", "Invest 15% of take-home pay every month in index funds until 60."],
              ],
            },
          },
          "Put a cost on future goals in future money. A ₹10 lakh goal ten years away will need closer to ₹16 lakh if prices rise 5% a year. [[Inflation]] is the silent cost of every long-term goal.",
        ],
      },
      {
        title: "Short, medium and long-term goals",
        blocks: [
          "The single most important thing about a goal is its [[time horizon]], because it decides how much risk the money can take.",
          {
            table: {
              head: ["Horizon", "Examples", "Where the money can sit"],
              rows: [
                ["Under 3 years", "Emergency fund, a laptop, a trip, a deposit on a flat next year", "Savings accounts, fixed deposits, liquid or short-term debt funds, high-yield savings, CDs, Treasury bills"],
                ["3 to 7 years", "A car, a wedding, a master's degree, a home down payment", "A mix: mostly bonds and deposits, some shares through balanced or hybrid funds"],
                ["7+ years", "Retirement, a child's education, financial independence", "Mostly shares through diversified index funds, with some bonds"],
              ],
            },
          },
          "Why does this matter? Share markets have fallen 30–50% in bad years and taken several years to recover. That's fine for retirement money 30 years away. It's a disaster for a deposit on a flat you're buying next year.",
          {
            sort: {
              prompt: "Short-term (under 3 years) or long-term (7+ years)?",
              buckets: ["Short-term", "Long-term"],
              items: [
                { text: "Fees for a course starting next semester", bucket: 0, why: "You need it within months, so keep it safe." },
                { text: "Retirement at 60 when you're 24", bucket: 1, why: "Decades away, so it can ride out market falls." },
                { text: "A wedding in 18 months", bucket: 0, why: "Too soon to risk a market fall." },
                { text: "Your newborn's university fees", bucket: 1, why: "About 18 years away." },
                { text: "Replacing a 6-year-old laptop next year", bucket: 0, why: "A known cost, soon." },
              ],
            },
          },
        ],
      },
      {
        title: "How much to save each month",
        blocks: [
          "Once you know the amount and the date, the monthly number follows. The longer the horizon, the more growth does the heavy lifting.",
          { widget: "goal" },
          {
            example: {
              title: "A home down payment in Austin",
              lines: [
                "Goal: $40,000 in 5 years.",
                "Saving with no growth: $40,000 ÷ 60 months = about $667 a month.",
                "Earning about 4% a year in a high-yield savings account and Treasury bills: about $601 a month.",
              ],
              result: "Growth saves about $66 a month here. Over 25 years for retirement, it would do most of the work.",
            },
          },
          { tip: "If the monthly number looks impossible, you have three levers: a longer timeline, a smaller goal, or a higher income. Taking more risk isn't a good lever for short-term goals.", title: "When the number is too big" },
        ],
      },
      {
        title: "Juggling several goals",
        blocks: [
          "Most people have several goals at once. A sensible order for most people:",
          {
            steps: [
              "A starter emergency fund of one month's essential costs.",
              "Pay off high-interest debt such as credit cards and personal loans.",
              "Grab any free money, like an employer's retirement match.",
              "Build the full emergency fund (3–6 months).",
              "Then split saving between your medium and long-term goals.",
            ],
          },
          "Give each goal its own account, fund or label. It's much easier to stay on track when you can see the trip fund and the house fund separately, and you won't accidentally spend one on the other.",
          {
            check: {
              q: "Which is the best home for money you'll need for a wedding in 14 months?",
              options: ["A small-cap fund", "A fixed deposit or short-term debt fund", "Cryptocurrency", "Individual shares"],
              answer: 1,
              why: "Money needed within about three years shouldn't be exposed to share-market falls.",
            },
          },
        ],
      },
    ],
    takeaways: [
      "A goal has an amount, a date and a reason. Price long-term goals in future money, allowing for inflation.",
      "Time horizon decides risk: under 3 years stays safe, 7+ years can be mostly in shares.",
      "Work out the monthly amount, then automate it into a separate account or fund for that goal.",
      "Order matters: starter emergency fund, expensive debt, free employer money, full emergency fund, then other goals.",
    ],
    sources: [
      { label: "Setting financial goals (Investor.gov)", url: "https://www.investor.gov/introduction-investing/getting-started/assessing-your-risk-tolerance" },
      { label: "Goal-based investing (SEBI investor education)", url: "https://investor.sebi.gov.in/" },
    ],
  },

  12: {
    intro:
      "An emergency fund is money set aside for the things you can't plan: a job loss, a medical bill, an urgent flight home. It's the least exciting money you'll ever hold, and the most important, because without it every surprise becomes debt.",
    sections: [
      {
        title: "Why you need one before you invest",
        blocks: [
          "Without a cushion, a surprise bill goes on a credit card at 36–42% a year in India or around 20–25% in the US, or forces you to sell investments at the worst moment. Markets tend to fall at the same time as layoffs happen, so selling shares during a job loss often means locking in a loss.",
          "An [[emergency fund]] breaks that chain. It's also what lets you invest the rest of your money for the long term with a calm mind.",
          { tip: "Even ₹10,000 or $500 set aside covers most small emergencies, like a phone repair or a doctor's visit. Start there, then build.", title: "Start small" },
        ],
      },
      {
        title: "How much is enough?",
        blocks: [
          "The usual guide is **three to six months of essential expenses**: rent, food, utilities, insurance premiums, loan payments and transport. Not your whole lifestyle, and not your salary.",
          {
            table: {
              head: ["Your situation", "Aim for"],
              rows: [
                ["Stable salaried job, no dependants, two incomes in the household", "3 months"],
                ["Single income, or people depend on you", "6 months"],
                ["Freelance, commission or startup income", "6–12 months"],
                ["On a work visa in the US", "6+ months. On an H-1B you generally have up to 60 days after a job loss to find a new sponsor or change status, and may need money for a move."],
                ["Student", "One or two months of costs plus a flight home"],
              ],
            },
          },
          { widget: "emergency" },
        ],
      },
      {
        title: "Where to keep it",
        blocks: [
          "Emergency money has three jobs, in this order: be safe, be available within a day or two, and earn something. Returns come last.",
          {
            table: {
              head: ["Option", "Country", "Good", "Watch out for"],
              rows: [
                ["Savings account", "Both", "Instant access, deposit insurance", "Big banks often pay very little interest"],
                ["Sweep-in or auto-sweep FD", "India", "FD interest with savings-account access", "Interest is taxed at your slab rate"],
                ["Liquid or overnight mutual fund", "India", "Usually a little more than savings; money arrives the next working day", "Not insured; a small risk of loss"],
                ["[[High-yield savings account]]", "US", "Several times the rate of big banks, and FDIC-insured", "Rates change with the Federal Reserve"],
                ["Money market fund", "US", "Competitive yield, sell any business day", "Not FDIC-insured, though very low risk"],
              ],
            },
          },
          {
            warn: "Shares, crypto and long lock-in products like PPF are not emergency funds. They can fall in value or be hard to reach right when you need them.",
            title: "Not an emergency fund",
          },
        ],
      },
      {
        title: "Building it, and using it",
        blocks: [
          {
            steps: [
              "Work out your monthly essentials and pick a target.",
              "Open a separate account or fund so the money isn't mixed with spending money.",
              "Set up an automatic transfer on payday, even a small one.",
              "Add windfalls: part of a bonus, a tax refund, gift money.",
              "Once you reach the target, redirect that monthly amount into investments.",
            ],
          },
          "What counts as an emergency? Something **unexpected, necessary and urgent**. A job loss, a medical bill, an urgent repair or a family crisis qualifies. A sale on flights doesn't.",
          {
            sort: {
              prompt: "Should this come out of your emergency fund?",
              buckets: ["Yes, use it", "No, plan for it"],
              items: [
                { text: "Your laptop dies a week before exams", bucket: 0, why: "Unexpected, necessary and urgent." },
                { text: "Holiday gifts in December", bucket: 1, why: "You know it's coming every year: use a sinking fund." },
                { text: "You're laid off", bucket: 0, why: "This is exactly what the fund is for." },
                { text: "A great deal on a new phone", bucket: 1, why: "Not urgent or necessary." },
                { text: "An emergency dental treatment", bucket: 0, why: "Unexpected and can't wait." },
                { text: "Yearly car insurance renewal", bucket: 1, why: "Predictable: save for it monthly." },
              ],
            },
          },
          "After you use it, rebuilding comes first. Pause extra investing until the fund is back to its target.",
        ],
      },
    ],
    takeaways: [
      "Build an emergency fund before investing, so a surprise never turns into expensive debt or a forced sale.",
      "Aim for 3–6 months of essential costs, more if your income is uncertain or you're on a work visa.",
      "Keep it safe and quick to reach: a high-yield savings account, sweep-in FD or liquid fund, not shares or crypto.",
      "Use it only for unexpected, necessary and urgent costs, and refill it before investing more.",
    ],
    sources: [
      { label: "An essential guide to building an emergency fund (CFPB)", url: "https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/" },
      { label: "Deposit insurance (DICGC)", url: "https://www.dicgc.org.in/" },
    ],
  },

  13: {
    intro:
      "Banks are businesses that borrow from you and lend to others at a higher rate. Once you see how that works, the jargon makes sense: why your savings account pays 3% while your credit card charges 40%, what APY and APR mean, and how to make sure your money is protected.",
    sections: [
      {
        title: "How banks make money",
        blocks: [
          "When you deposit money, the bank pays you interest and lends most of it out as home loans, car loans, business loans and credit cards, charging more interest than it pays you. The difference is called the net interest margin, and it's the main way banks earn.",
          {
            example: {
              title: "The bank's spread",
              lines: ["You deposit ₹1,00,000 in an FD at 7% a year.", "The bank lends it as a personal loan at 13%.", "Interest earned from the borrower: ₹13,000. Interest paid to you: ₹7,000."],
              result: "Before costs and bad loans, the bank keeps ₹6,000.",
            },
          },
          "Banks also earn fees: account charges, late fees, card fees, foreign-exchange markups and overdraft fees. Many of these can be avoided once you know about them.",
        ],
      },
      {
        title: "Simple, compound, APR and APY",
        blocks: [
          "[[Simple interest]] is paid only on your original money (the [[principal]]). [[Compound interest|compound interest]] is paid on the principal plus interest already earned, so it grows faster.",
          {
            table: {
              head: ["Term", "What it tells you", "Where you see it"],
              rows: [
                ["[[APR]]", "The yearly interest rate, without compounding. On loans it may include some fees.", "Loans and credit cards"],
                ["[[APY]]", "What you actually earn in a year, including compounding.", "US savings accounts and CDs"],
                ["Annualised yield", "India's closest match to APY: the effective yearly return of an FD with quarterly compounding.", "Indian FD rate tables"],
              ],
            },
          },
          "A credit card with a 3.5% monthly rate is 42% a year as a simple APR, but because interest compounds monthly, the effective cost is about 51% a year.",
          {
            check: {
              q: "Two savings accounts both advertise “4%”. One means APR compounded monthly; the other is 4% APY. Which pays more?",
              options: ["The 4% APR account", "The 4% APY account", "They pay exactly the same", "You can't compare them"],
              answer: 0,
              why: "4% APR compounded monthly works out to about 4.07% APY, slightly more than a flat 4% APY.",
            },
          },
        ],
      },
      {
        title: "Getting a better rate",
        blocks: [
          "The rate on your savings can vary several-fold between banks. Loyalty rarely pays.",
          {
            list: [
              "**India**: big banks often pay around 2.5–3% on savings accounts. Some small finance banks and newer banks pay more, and FDs typically pay several points more than savings. An auto-sweep links the two.",
              "**US**: many big banks pay close to 0% on savings, while online [[high-yield savings account|high-yield savings accounts]] have recently paid 3.5–4.5%. [[Certificate of deposit|CDs]] lock a rate for a fixed term.",
              "**Recurring deposits** in India let you deposit a fixed amount monthly at an FD-like rate.",
            ],
          },
          { widget: "compound", props: { monthly: 0, rate: 7, years: 10 } },
          { warn: "Interest from savings, FDs and CDs is taxable at your normal income-tax rate in both countries. In India, banks deduct [[TDS]] once FD interest passes ₹50,000 a year (₹1 lakh for senior citizens).", title: "Interest is taxed" },
        ],
      },
      {
        title: "Is my money safe?",
        blocks: [
          "Both countries insure bank deposits if a bank fails:",
          {
            table: {
              head: ["", "India", "United States"],
              rows: [
                ["Insurer", "[[DICGC]], part of the RBI", "[[FDIC]] (NCUA for credit unions)"],
                ["Cover", "₹5 lakh per depositor per bank, principal and interest together", "$250,000 per depositor, per bank, per ownership category"],
                ["Covers", "Savings, current, FDs and RDs", "Checking, savings, money market accounts and CDs"],
                ["Doesn't cover", "Mutual funds, shares, insurance", "Stocks, bonds, mutual funds, crypto"],
              ],
            },
          },
          "If you have more than the limit, spread it across banks. And check that a fintech app's money actually sits in an insured bank: the app itself usually isn't one.",
          {
            cards: [
              { front: "Principal", back: "The original amount you deposit or borrow, before any interest." },
              { front: "APY", back: "What you actually earn in a year, compounding included. Use it to compare savings accounts." },
              { front: "APR", back: "The yearly interest rate on a loan or card. Compounding can make the real cost higher." },
              { front: "DICGC", back: "India's deposit insurer: ₹5 lakh per depositor per bank." },
              { front: "FDIC", back: "The US deposit insurer: $250,000 per depositor per bank per ownership category." },
              { front: "Recurring deposit", back: "A fixed amount deposited every month at an FD-like rate for a set term." },
            ],
          },
        ],
      },
    ],
    takeaways: [
      "Banks earn the gap between what they pay savers and charge borrowers, plus fees.",
      "Compound interest pays interest on interest. Compare savings with APY or effective yield; compare loans with APR.",
      "Shop around: rates on savings vary several-fold between banks.",
      "Deposits are insured up to ₹5 lakh per bank in India (DICGC) and $250,000 in the US (FDIC). Investments aren't.",
      "Interest is taxed as income in both countries.",
    ],
    sources: [
      { label: "A guide to deposit insurance (DICGC)", url: "https://www.dicgc.org.in/" },
      { label: "Deposit insurance FAQs (FDIC)", url: "https://www.fdic.gov/resources/deposit-insurance" },
      { label: "Compound interest calculator (Investor.gov)", url: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator" },
    ],
  },

  15: {
    intro:
      "Compounding is what happens when your returns start earning returns of their own. It's slow at first and dramatic later, which is why the single biggest advantage a young investor has isn't money or skill. It's time.",
    sections: [
      {
        title: "Interest on interest",
        blocks: [
          "Put ₹10,000 somewhere that earns 10% a year. After one year you have ₹11,000. In year two you earn 10% on ₹11,000, not ₹10,000, so you get ₹1,100 instead of ₹1,000. That extra ₹100 is compounding.",
          {
            table: {
              head: ["Year", "Simple interest (10% of the original only)", "Compound interest (10% of the whole balance)"],
              rows: [
                ["1", "₹11,000", "₹11,000"],
                ["5", "₹15,000", "₹16,105"],
                ["10", "₹20,000", "₹25,937"],
                ["20", "₹30,000", "₹67,275"],
                ["30", "₹40,000", "₹1,74,494"],
              ],
              caption: "₹10,000 growing at 10% a year. Same rate, very different results after 30 years.",
            },
          },
          "Notice how the gap is small for the first decade and enormous after three. That curve is the reason patience matters so much in investing.",
        ],
      },
      {
        title: "The three ingredients",
        blocks: [
          "How much compounding does for you depends on three things: how much you put in, the rate of return, and how long you leave it. Of the three, time is the most powerful, and it's the one you can't buy back.",
          { widget: "compound" },
          {
            example: {
              title: "Early Asha versus late Arjun",
              lines: [
                "Asha invests ₹5,000 a month from age 25 to 35, then stops. She puts in ₹6 lakh in total.",
                "Arjun starts at 35 and invests ₹5,000 a month until 60. He puts in ₹15 lakh.",
                "Both earn 10% a year.",
              ],
              result: "At 60, Asha has about ₹1.2 crore and Arjun about ₹67 lakh. Ten early years beat 25 later ones.",
            },
          },
          { tip: "If you can't invest much now, invest a little now anyway. Starting a small SIP at 22 beats waiting for a big salary at 30.", title: "Start before you feel ready" },
        ],
      },
      {
        title: "The Rule of 72",
        blocks: [
          "A quick way to feel compounding: divide 72 by the yearly return to find roughly how many years it takes money to double.",
          { widget: "rule72" },
          {
            list: [
              "At 6% (a typical FD), money doubles in about 12 years.",
              "At 12% (what Indian shares have averaged over long periods), it doubles in about 6 years.",
              "At 3% inflation, prices double in about 24 years; at 6% inflation, in 12.",
            ],
          },
          {
            check: {
              q: "Using the Rule of 72, roughly how long does money take to double at 9% a year?",
              options: ["About 4 years", "About 8 years", "About 12 years", "About 18 years"],
              answer: 1,
              why: "72 ÷ 9 = 8 years.",
            },
          },
        ],
      },
      {
        title: "Compounding against you",
        blocks: [
          "Compounding doesn't care whose side it's on. Debt compounds too, and at much higher rates than most investments earn.",
          {
            list: [
              "A ₹50,000 credit card balance at 42% a year roughly doubles in under two years if you don't pay it.",
              "Fees compound: a fund charging 1.5% a year instead of 0.2% can cost you about a quarter of your final wealth over 30 years.",
              "[[Inflation]] compounds: at 6% a year, prices double in 12 years.",
            ],
          },
          { widget: "fees" },
          "So compounding gives you two jobs: get it working for you as early as possible, and stop it working against you by clearing expensive debt and keeping fees low.",
        ],
      },
    ],
    takeaways: [
      "Compounding means earning returns on past returns. It's slow at first and dramatic over decades.",
      "Time is the strongest ingredient: starting ten years earlier can matter more than investing twice as much later.",
      "Rule of 72: 72 ÷ yearly rate ≈ years to double.",
      "Debt, fees and inflation compound against you, so clear expensive debt and choose low-cost funds.",
    ],
    sources: [
      { label: "Compound interest calculator (Investor.gov)", url: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator" },
      { label: "The power of compounding (Zerodha Varsity)", url: "https://zerodha.com/varsity/chapter/the-time-value-of-money/" },
    ],
  },
};
