// Intermediate lessons, part 2: asset allocation, gold, crypto, retirement
// planning and US retirement accounts. Format: see src/Components/lesson/Blocks.jsx.

export default {
  27: {
    intro:
      "Asset allocation is how you split your money between shares, bonds, cash and other assets. It sounds dull, but it's the biggest decision you'll make as an investor: it decides how much your portfolio can grow, and how far it can fall on the way.",
    sections: [
      {
        title: "Why the mix matters most",
        blocks: [
          "People spend hours choosing between two similar funds and minutes deciding how much to put in shares versus bonds. It should be the other way round. Research on large portfolios has found that the mix of asset classes explains most of the ups and downs in their returns; the individual picks matter much less.",
          {
            table: {
              head: ["Building block", "Its job", "Typical behaviour"],
              rows: [
                ["Shares (equity)", "Long-term growth", "Highest long-run return, biggest swings"],
                ["Bonds (debt)", "Stability and income", "Smaller returns, usually much smaller falls"],
                ["Cash and deposits", "Safety and ready money", "Barely beats inflation, never falls"],
                ["Gold", "A diversifier for crises", "No income; often holds up when shares fall"],
                ["Property and REITs", "Income and real assets", "Moves partly with shares, partly with rates"],
              ],
            },
          },
        ],
      },
      {
        title: "Finding your mix",
        blocks: [
          "Your mix should come from your goals, not from what's popular. Three questions decide it:",
          {
            list: [
              "**When will you need the money?** Longer horizons can hold more shares.",
              "**How would you react to a big fall?** If you'd sell in a panic, hold fewer shares.",
              "**How secure is your income?** A stable salary is itself bond-like, so you can take more risk with your investments.",
            ],
          },
          { widget: "allocation" },
          "Simple rules of thumb exist, like holding “100 minus your age” in shares (so 75% shares at 25). Many planners now suggest 110 or 120 minus your age because people live longer. Treat these as rough starting points.",
          {
            table: {
              head: ["Profile", "Shares", "Bonds and cash", "Might suit"],
              rows: [
                ["Aggressive", "80–90%", "10–20%", "Long horizons, steady income, calm in a crash"],
                ["Moderate", "60%", "40%", "Mid-career investors, mixed goals"],
                ["Conservative", "20–40%", "60–80%", "Goals within a few years, or living off savings"],
              ],
              caption: "Illustrations, not recommendations. Many investors also hold 5–10% in gold.",
            },
          },
          {
            check: {
              q: "Which investor can usually afford the highest share of equities?",
              options: ["Someone retiring next year", "A 25-year-old investing for retirement with a stable job", "A student saving for next semester's fees", "Someone with no emergency fund and an unstable income"],
              answer: 1,
              why: "A long horizon and stable income give the most capacity to ride out falls.",
            },
          },
        ],
      },
      {
        title: "Each goal can have its own mix",
        blocks: [
          "You don't need one allocation for everything. Many people get clearer results by giving each goal its own mix.",
          {
            example: {
              title: "Three goals, three mixes",
              lines: ["Emergency fund: 100% savings and liquid funds.", "House deposit in 4 years: about 30% shares, 70% short-term debt and deposits.", "Retirement in 30 years: about 80% shares (Indian and international), 20% bonds and PPF."],
              result: "Each pot takes only the risk its timeline can handle.",
            },
          },
          "As a goal gets closer, move gradually from shares to safer assets. This path is called a glide path. US [[target-date fund|target-date funds]] do it automatically; in India you can do it yourself, or use hybrid funds that shift their mix.",
        ],
      },
      {
        title: "Rebalancing",
        blocks: [
          "Markets move your mix for you. After a strong year for shares, a 60/40 portfolio might drift to 70/30, taking more risk than you chose. [[Rebalancing]] brings it back.",
          {
            table: {
              head: ["Method", "How", "Note"],
              rows: [
                ["Calendar", "Check and reset once a year, on a fixed date", "Simple; once a year is usually enough"],
                ["Bands", "Rebalance only when an asset drifts more than about 5 percentage points from target", "Fewer trades"],
                ["New money", "Send each month's SIP to whatever is below target", "No selling, so no tax"],
              ],
            },
          },
          "Rebalancing forces you to do what feels uncomfortable: sell some of what has done well and buy what has done badly. That's buying low and selling high, built into your routine.",
          {
            sort: {
              prompt: "Your target is 60% shares, 40% bonds. What should you do?",
              buckets: ["Move money into shares", "Move money into bonds"],
              items: [
                { text: "After a crash, shares are 50% of your portfolio", bucket: 0, why: "Shares are below target, so buy shares, which are now cheaper." },
                { text: "After a boom, shares are 72%", bucket: 1, why: "Shares are above target, so trim them or send new money to bonds." },
                { text: "Bond prices rose and bonds are 47%", bucket: 0, why: "Bonds are above target, so shares are below it." },
                { text: "Shares are 68% after two strong years", bucket: 1, why: "More than 5 points above target." },
              ],
            },
          },
          { tip: "In both India and the US, selling to rebalance can trigger capital gains tax. Using new contributions, or rebalancing inside tax-advantaged accounts like a 401(k) or IRA, avoids it.", title: "Mind the tax" },
        ],
      },
    ],
    takeaways: [
      "Your mix of shares, bonds, cash and gold matters more than which individual funds you pick.",
      "Choose it from your time horizon, your reaction to falls, and your income stability.",
      "Give each goal its own mix, and shift towards safety as each goal gets close.",
      "Rebalance once a year or when your mix drifts about 5 points, preferably with new money.",
    ],
    sources: [
      { label: "Asset allocation (Investor.gov)", url: "https://www.investor.gov/introduction-investing/getting-started/asset-allocation" },
      { label: "Portfolio allocation models (Vanguard)", url: "https://investor.vanguard.com/investor-resources-education/education/model-portfolio-allocation" },
    ],
  },

  4: {
    intro:
      "Gold has been treated as money for thousands of years, and Indian households hold more of it than almost anyone. It doesn't pay interest or dividends, so it won't grow wealth the way businesses do. Its job is different: holding value when other things are falling apart.",
    sections: [
      {
        title: "How gold makes (and loses) money",
        blocks: [
          "Gold produces nothing. A gold coin is the same coin in 20 years. Its owner makes money only if someone will pay more for it later. That's very different from a share, whose company earns profits, or a bond, which pays interest.",
          "What moves the gold price:",
          {
            list: [
              "**Fear**: in wars, financial crises and pandemics, investors rush to gold.",
              "**Real interest rates**: when deposits pay less than inflation, holding gold (which pays nothing) costs less, so demand rises.",
              "**The US dollar**: gold is priced in dollars; a weaker dollar usually means a higher gold price.",
              "**Central banks**: they bought over 1,000 tonnes a year in 2022, 2023 and 2024, a major source of demand.",
              "**The rupee**: for Indians, a falling rupee raises gold's price in rupees even if the dollar price is flat.",
            ],
          },
        ],
      },
      {
        title: "What gold has done",
        blocks: [
          "Over the last 20 years, gold has returned somewhere around 10–14% a year in rupees, helped by a weakening rupee and a huge rally in 2024–25, and roughly 7–8% a year in dollars since the 1970s. But the path has been anything but smooth.",
          {
            table: {
              head: ["Period", "What happened"],
              rows: [
                ["1980–2001", "The dollar price fell by more than half and took until 2008 to regain its 1980 peak."],
                ["2008", "Shares crashed; gold rose in dollars."],
                ["2011–2019", "Gold fell and stayed below its 2011 peak for about nine years."],
                ["2020 and 2024–25", "New record highs as fear, inflation and central-bank buying pushed prices up."],
              ],
            },
          },
          "That pattern explains gold's role: it often holds up or rises when shares fall, which steadies a portfolio, but it can also go a decade without gaining.",
          {
            check: {
              q: "Why do investors often hold some gold alongside shares?",
              options: ["It pays high dividends", "It often holds up when share markets fall", "It always beats shares", "It's guaranteed by the government"],
              answer: 1,
              why: "Gold tends to do well in crises, cushioning a portfolio when shares drop.",
            },
          },
        ],
      },
      {
        title: "Ways to own gold",
        blocks: [
          {
            table: {
              head: ["Way", "Good", "Watch out for"],
              rows: [
                ["Jewellery", "Wear it, and it holds value", "Making charges of 8–25% and 3% GST that you don't get back when selling; check the BIS hallmark"],
                ["Coins and bars", "Pure, physical", "Dealer premiums, storage and theft risk; banks sell coins but don't buy them back"],
                ["Gold ETFs", "Trade like shares, backed by physical gold, no storage worries", "Needs a demat account; expense ratio of about 0.5–0.8% in India"],
                ["Gold mutual funds", "SIP from small amounts, no demat needed", "Slightly higher costs (they invest in gold ETFs)"],
                ["[[Sovereign Gold Bond|Sovereign Gold Bonds]]", "Paid 2.5% interest a year; tax-free if held to maturity", "No new issues since February 2024; older bonds trade on exchanges, sometimes thinly"],
                ["[[Digital gold]]", "Buy tiny amounts in apps", "Not regulated by SEBI or the RBI; you rely on the app company"],
              ],
            },
          },
          "In the US, gold ETFs like GLD and IAU are the simplest route. Physical gold and most gold ETFs held over a year are taxed at the “collectibles” rate of up to 28%, higher than shares.",
          {
            sort: {
              prompt: "Which suits buying gold purely as an investment?",
              buckets: ["Suits investing", "Poor for investing"],
              items: [
                { text: "A gold ETF bought through your broker", bucket: 0, why: "Low cost, pure gold exposure, easy to sell." },
                { text: "Heavy jewellery with 20% making charges", bucket: 1, why: "You lose the making charges when you sell." },
                { text: "A gold fund through a monthly SIP", bucket: 0, why: "Regulated, small amounts, no storage." },
                { text: "An unregulated app's “digital gold”", bucket: 1, why: "No SEBI or RBI protection." },
              ],
            },
          },
        ],
      },
      {
        title: "How much gold?",
        blocks: [
          "Most planners suggest 5–10% of a long-term portfolio in gold, and rarely more than 15%. That's enough to cushion a crisis without dragging down growth over decades.",
          "Tax in India: gold ETFs held over 12 months, and physical gold and gold funds held over 24 months, are taxed at 12.5%; sold sooner, gains are taxed at your slab rate.",
          { tip: "If your family already holds a lot of jewellery, that counts towards your gold. You may not need more in your investment portfolio.", title: "Count what you already have" },
        ],
      },
    ],
    takeaways: [
      "Gold makes money only through price changes; it pays no income.",
      "It often holds up when shares fall, but can go a decade or more without gains.",
      "For investing, gold ETFs and gold funds beat jewellery, which loses making charges and GST.",
      "Digital gold isn't regulated by SEBI or the RBI.",
      "A 5–10% slice is a common guide.",
    ],
    sources: [
      { label: "Gold market data (World Gold Council)", url: "https://www.gold.org/goldhub" },
      { label: "Gold ETFs (AMFI)", url: "https://www.amfiindia.com/investor-corner" },
    ],
  },

  5: {
    intro:
      "Cryptocurrencies are digital tokens recorded on shared public ledgers instead of in any bank. Some people see them as the future of money; others see a bubble. Either way, you should understand how they work, why their prices swing so violently, and the rules and risks before putting in a single rupee or dollar.",
    sections: [
      {
        title: "How crypto works",
        blocks: [
          "[[Bitcoin]], launched in 2009 by the pseudonymous Satoshi Nakamoto, was the first cryptocurrency. It lets people send value to each other without a bank in the middle.",
          "Instead of a bank keeping the record of who owns what, a [[blockchain]] does: a shared record kept by thousands of computers. Transactions are grouped into blocks, and each block is linked to the one before, so changing an old record would mean rewriting every block after it on most of the network at once.",
          {
            cards: [
              { front: "Blockchain", back: "A shared record of transactions kept by many computers, linked in blocks so it's very hard to alter." },
              { front: "Bitcoin", back: "The first cryptocurrency (2009). Its supply is capped at 21 million coins." },
              { front: "Ethereum", back: "A blockchain that runs programs (“smart contracts”), used for many crypto apps. Its coin is ether." },
              { front: "Stablecoin", back: "A token designed to hold a steady value, usually $1, backed by reserves. Only as safe as its issuer." },
              { front: "Private key", back: "The secret code that controls your coins. Whoever has it can spend them." },
              { front: "Seed phrase", back: "12–24 words that can restore a wallet's private keys. Never share it with anyone." },
            ],
          },
        ],
      },
      {
        title: "Why prices swing so much",
        blocks: [
          "A share is backed by a company's profits; a bond by promised interest. Most cryptocurrencies produce no cash flow, so their price depends almost entirely on what the next buyer will pay. Sentiment, hype, regulation news and big holders' trades can move prices 10% or more in a day.",
          {
            table: {
              head: ["Event", "What happened"],
              rows: [
                ["2017–2018", "Bitcoin rose about 20-fold in a year, then fell over 80%."],
                ["November 2021 to November 2022", "Bitcoin fell about 77% from its peak."],
                ["November 2022", "FTX, one of the largest exchanges, collapsed. Customers' funds were frozen."],
                ["2024", "US regulators approved the first spot bitcoin ETFs; prices hit new highs."],
              ],
            },
          },
          { widget: "drawdown" },
          {
            check: {
              q: "Which statement about crypto prices is true?",
              options: ["They're guaranteed by central banks", "They can swing sharply within days", "They rise steadily like FDs", "They can't fall below what you paid"],
              answer: 1,
              why: "Crypto prices are driven by sentiment and can rise or fall dramatically in short periods.",
            },
          },
        ],
      },
      {
        title: "Keeping crypto safe",
        blocks: [
          "Crypto is held in a wallet. A **custodial wallet** on an exchange is like a bank account: easy, but you rely on the exchange. A **self-custody wallet** gives you the private keys: nobody can freeze your coins, but nobody can recover them for you either.",
          { warn: "If you lose your private key or seed phrase, your coins are gone for good. Millions of bitcoins are believed to be lost forever this way. And if anyone else gets your seed phrase, they can take everything.", title: "There's no password reset" },
          {
            list: [
              "There's no deposit insurance if an exchange fails or is hacked.",
              "Transactions can't be reversed. Sending to the wrong address, or to a scammer, is final.",
              "Crypto is the favourite payment method of scammers: fake exchanges, “guaranteed” trading bots and romance scams.",
            ],
          },
        ],
      },
      {
        title: "The rules in India and the US",
        blocks: [
          {
            table: {
              head: ["", "India", "United States"],
              rows: [
                ["Legal status", "Legal to hold and trade; not legal tender. Exchanges must register with the Financial Intelligence Unit (FIU-IND).", "Legal; regulated by several agencies. Spot bitcoin ETFs since January 2024."],
                ["Tax on gains", "Flat 30% plus cess, whatever your income or holding period", "Taxed as property: short-term gains as income, long-term at capital-gains rates"],
                ["Losses", "Can't be set off against any other income or gains", "Can offset other capital gains"],
                ["Other", "1% TDS on most sales", "Every sale, swap or purchase with crypto is a taxable event"],
              ],
            },
          },
          "India's digital rupee (e₹) is a currency issued by the RBI. It isn't a cryptocurrency, despite also being digital.",
          {
            sort: {
              prompt: "Myth or fact?",
              buckets: ["Myth", "Fact"],
              items: [
                { text: "Crypto exchanges have deposit insurance like banks", bucket: 0, why: "Crypto held on exchanges isn't insured." },
                { text: "Bitcoin's total supply is capped at 21 million", bucket: 1, why: "It's built into the code." },
                { text: "Crypto losses in India can reduce tax on your salary", bucket: 0, why: "They can't be set off against any other income." },
                { text: "A lost seed phrase can be reset by customer support", bucket: 0, why: "Self-custody wallets have no reset." },
                { text: "US investors can buy spot bitcoin ETFs in a normal brokerage account", bucket: 1, why: "Approved in January 2024." },
              ],
            },
          },
          { tip: "If you buy crypto, keep it to a small share of your portfolio, money you could lose entirely without changing your life plans, and only after your emergency fund and core investments are in place.", title: "Size it sensibly" },
        ],
      },
    ],
    takeaways: [
      "Cryptocurrencies are digital tokens recorded on blockchains: shared ledgers kept by many computers.",
      "Most produce no cash flow, so prices swing on sentiment; 70–80% falls have happened more than once.",
      "Lose your private key or seed phrase and the coins are gone; exchanges aren't insured.",
      "India taxes crypto gains at a flat 30% with no loss set-off and 1% TDS; the US taxes it as property.",
      "Only invest what you could afford to lose completely.",
    ],
    sources: [
      { label: "Crypto assets (Investor.gov)", url: "https://www.investor.gov/additional-resources/spotlight/crypto-assets" },
      { label: "Digital assets (IRS)", url: "https://www.irs.gov/filing/digital-assets" },
    ],
  },

  6: {
    intro:
      "Retirement feels impossibly far away in your twenties, which is exactly why it's the easiest time to plan for it. Most people won't have a traditional pension, many will live 25–30 years after they stop working, and inflation will multiply what they need. Starting early turns an intimidating number into a manageable monthly habit.",
    sections: [
      {
        title: "Why you can't leave it to later",
        blocks: [
          {
            list: [
              "**Longer lives**: someone who reaches 60 today can easily live into their mid-80s or beyond: 25+ years of expenses with no salary.",
              "**Fewer pensions**: most private-sector jobs in India and the US offer savings schemes like EPF or a 401(k), not a guaranteed pension.",
              "**Inflation**: at 6% a year, today's ₹50,000 monthly budget becomes about ₹2.9 lakh a month in 30 years.",
              "**Healthcare costs** tend to rise faster than general prices and fall heaviest in old age.",
            ],
          },
          "The upside is time. With 35–40 years to compound, modest monthly amounts grow into large sums.",
          { widget: "compound", props: { start: 0, rate: 10, years: 35 } },
          {
            check: {
              q: "Why does starting to save for retirement early matter so much?",
              options: ["Interest rates are higher for young people", "Compounding has more years to work", "Taxes are lower", "Funds give discounts"],
              answer: 1,
              why: "Each extra year of compounding grows everything you've already invested.",
            },
          },
        ],
      },
      {
        title: "How much will you need?",
        blocks: [
          "A common starting point is the **4% rule**: from a mix of shares and bonds, you can withdraw about 4% in the first year of retirement, then raise it with inflation, and the money has historically lasted around 30 years in the US. Turned around: you need about **25 times your yearly spending**.",
          {
            example: {
              title: "A rough retirement number",
              lines: ["You spend ₹6 lakh a year today. You'll retire in 30 years, with 6% inflation.", "Spending at retirement: ₹6 lakh × 1.06³⁰ ≈ ₹34.5 lakh a year.", "25 × ₹34.5 lakh ≈ ₹8.6 crore."],
              result: "The number sounds huge, but it's in future rupees, and decades of compounding do most of the work.",
            },
          },
          "Because inflation in India has been higher and less predictable than in the US, many Indian planners use 30–33 times spending, a withdrawal rate of 3–3.3%, to be safer.",
          { tip: "Use Finfluent's retirement calculator to put in your own age, spending and return assumptions.", title: "Your own number" },
        ],
      },
      {
        title: "Where retirement money goes",
        blocks: [
          {
            table: {
              head: ["Account", "Country", "Key facts"],
              rows: [
                ["[[EPF]]", "India", "12% of basic pay from you and your employer; interest declared yearly (8.25% for 2024–25). Transfer it with your UAN when you change jobs."],
                ["[[PPF]]", "India", "Up to ₹1.5 lakh a year, 15-year lock-in, government-set rate (7.1% recently), tax-free interest."],
                ["[[NPS]]", "India", "Market-linked pension account with low costs; mostly locked until 60, when part must buy an annuity."],
                ["[[401(k)]]", "US", "Workplace plan, often with an employer match. Pre-tax or Roth."],
                ["[[IRA]] and [[Roth|Roth IRA]]", "US", "Personal retirement accounts with tax benefits."],
                ["Social Security", "US", "A government pension based on your work history; plan for it to cover only part of your needs."],
              ],
            },
          },
          "Inside these accounts, the same principles apply: mostly shares while retirement is decades away, shifting towards bonds as it approaches.",
        ],
      },
      {
        title: "Mistakes that cost the most",
        blocks: [
          {
            sort: {
              prompt: "Smart move or costly mistake?",
              buckets: ["Smart move", "Costly mistake"],
              items: [
                { text: "Withdrawing your EPF every time you change jobs", bucket: 1, why: "You lose decades of tax-free compounding. Transfer it instead." },
                { text: "Increasing contributions by 10% each year", bucket: 0, why: "Saving grows with your income." },
                { text: "Cashing out a 401(k) when leaving a job", bucket: 1, why: "Income tax plus a 10% penalty before 59½. Roll it over instead." },
                { text: "Keeping health insurance separate from retirement savings", bucket: 0, why: "One illness shouldn't drain your retirement fund." },
                { text: "Planning to rely entirely on your children", bucket: 1, why: "It puts pressure on them and leaves you with no control." },
              ],
            },
          },
          "The single most valuable step is simply to start: a small monthly amount into the right account, raised a little every year.",
        ],
      },
    ],
    takeaways: [
      "Longer lives, fewer pensions and inflation make retirement saving essential, and time makes it manageable.",
      "The 4% rule suggests about 25× yearly spending (30–33× is safer for India).",
      "Use EPF, PPF and NPS in India; 401(k)s, IRAs and HSAs in the US.",
      "Don't withdraw retirement money when changing jobs; transfer or roll it over.",
      "Start small, start now, and raise contributions every year.",
    ],
    sources: [
      { label: "Retirement planning (Investor.gov)", url: "https://www.investor.gov/additional-resources/retirement-toolkit" },
      { label: "Employees' Provident Fund Organisation", url: "https://www.epfindia.gov.in/" },
      { label: "National Pension System (PFRDA)", url: "https://www.pfrda.org.in/" },
    ],
  },

  28: {
    intro:
      "The US gives you some of the most generous tax breaks in the world for retirement saving, through accounts with confusing names: 401(k), IRA, Roth and HSA. This lesson explains what each does, the order to use them in, and what to think about if you're in the US on a visa and may move back home.",
    sections: [
      {
        title: "The 401(k) and the employer match",
        blocks: [
          "A [[401(k)]] is a retirement account run through your employer. Contributions come straight from your paycheck. For 2026, you can put in up to **$24,500** a year (more if you're 50 or older).",
          "Many employers add an [[employer match]], such as 50 cents for every dollar you put in, up to 6% of your pay. That's an instant 50% return before your investments do anything.",
          { widget: "match" },
          "Matched money may come with a [[vesting]] schedule: you might need to stay one to four years before the employer's contributions are fully yours. Your own contributions are always yours.",
          { tip: "Always contribute at least enough to get the full match. Not doing so is turning down part of your pay.", title: "Rule number one" },
        ],
      },
      {
        title: "Traditional or Roth?",
        blocks: [
          "Most accounts come in two tax flavours. The difference is when you pay tax.",
          {
            table: {
              head: ["", "Traditional (pre-tax)", "[[Roth]] (after-tax)"],
              rows: [
                ["Tax now", "Contributions reduce this year's taxable income", "No tax break today"],
                ["Tax later", "Withdrawals in retirement are taxed as income", "Qualified withdrawals, growth included, are tax-free"],
                ["Usually better if", "Your tax rate now is higher than it will be in retirement", "Your tax rate now is low: students, early career"],
              ],
            },
          },
          "Can't decide? Splitting between both hedges your bets on future tax rates.",
        ],
      },
      {
        title: "IRAs and HSAs",
        blocks: [
          "An [[IRA]] is a retirement account you open yourself at a brokerage. For 2026 the limit is **$7,500** a year (more from age 50). You need earned income at least equal to what you contribute.",
          {
            list: [
              "**Traditional IRA**: contributions may be tax-deductible, depending on your income and whether you have a workplace plan.",
              "**Roth IRA**: no deduction, but tax-free growth. There are income limits to contribute directly. Your contributions (not earnings) can be taken out any time without tax or penalty.",
            ],
          },
          "An [[HSA]] (health savings account) is available if you have a high-deductible health plan. For 2026 you can contribute up to $4,400 (self-only cover) or $8,750 (family). It's the only account with three tax breaks: money goes in tax-free, grows tax-free, and comes out tax-free for medical costs. You can invest it, and after 65 it works much like a traditional IRA.",
          {
            cards: [
              { front: "401(k)", back: "Employer retirement plan, paid from your paycheck, often with a match. 2026 limit: $24,500." },
              { front: "Employer match", back: "Money your employer adds when you contribute, such as 50% of your contributions up to 6% of pay." },
              { front: "Vesting", back: "The time you must stay before employer contributions become fully yours." },
              { front: "Roth", back: "Pay tax now, then qualified withdrawals in retirement are tax-free." },
              { front: "IRA", back: "An individual retirement account you open yourself. 2026 limit: $7,500." },
              { front: "HSA", back: "Health savings account: tax-free in, tax-free growth, tax-free out for medical costs." },
            ],
          },
        ],
      },
      {
        title: "The order to fill them",
        blocks: [
          {
            steps: [
              "Contribute to your 401(k) up to the full employer match.",
              "Pay off high-interest debt and build an emergency fund.",
              "Fill an HSA if you're eligible.",
              "Fill a Roth or traditional IRA.",
              "Go back and contribute more to your 401(k), up to the limit.",
              "Invest anything beyond that in a regular brokerage account.",
            ],
          },
          { warn: "Taking money out before age 59½ usually means income tax plus a 10% penalty, with some exceptions. When you leave a job, roll your 401(k) into your new plan or an IRA instead of cashing it out.", title: "Leave it alone" },
          { h: "If you're on a visa" },
          "Nonresidents working in the US with earned income, including F-1 students on OPT and H-1B workers, can usually contribute to a 401(k) and an IRA. If you may move back to India, plan ahead: withdrawals as a nonresident can face US tax and penalties, and India doesn't automatically recognise the tax-free treatment of Roth accounts. A cross-border tax adviser is worth paying for before big decisions.",
          {
            check: {
              q: "Your employer matches 50% of contributions up to 6% of pay. You contribute 3%. What should you consider?",
              options: ["Stopping contributions", "Raising your contribution to 6% to get the full match", "Moving everything to cash", "Withdrawing the match"],
              answer: 1,
              why: "At 3%, you leave half the available match on the table.",
            },
          },
        ],
      },
    ],
    takeaways: [
      "Contribute enough to your 401(k) to get the full employer match: it's an instant return.",
      "Traditional accounts give a tax break now; Roth accounts give tax-free withdrawals later.",
      "2026 limits: 401(k) $24,500, IRA $7,500, HSA $4,400 (self) or $8,750 (family).",
      "Fill them in order: match, HSA, IRA, then more 401(k), then a regular brokerage account.",
      "Don't cash out early; roll over instead. On a visa, plan cross-border taxes before withdrawing.",
    ],
    sources: [
      { label: "Retirement topics: contribution limits (IRS)", url: "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits" },
      { label: "Health savings accounts (IRS Publication 969)", url: "https://www.irs.gov/publications/p969" },
      { label: "Retirement toolkit (Investor.gov)", url: "https://www.investor.gov/additional-resources/retirement-toolkit" },
    ],
  },
};
