// Advanced lessons, part 2: the economy, real estate, derivatives, equity pay
// and building a first portfolio. Format: see src/Components/lesson/Blocks.jsx.

export default {
  36: {
    intro:
      "Why do stock markets jump when a central bank speaks? Why did mortgage rates double in 2022? Interest rates are the price of money, and almost every financial decision you make depends on them. This lesson explains how central banks set rates, how inflation and the business cycle work, and what it all means for your savings and investments.",
    sections: [
      {
        title: "Central banks and the price of money",
        blocks: [
          "A [[central bank]] manages a country's money. In the US that's the Federal Reserve (the Fed); in India, the Reserve Bank of India (RBI). Their main tool is a short-term interest rate that ripples through every other rate in the economy.",
          {
            table: {
              head: ["", "United States", "India"],
              rows: [
                ["Central bank", "Federal Reserve", "Reserve Bank of India"],
                ["Key rate", "[[Federal funds rate]], set by the Federal Open Market Committee", "[[Repo rate]], set by the Monetary Policy Committee"],
                ["Goal", "A “dual mandate”: maximum employment and stable prices, with a 2% inflation target", "Price stability with growth: 4% inflation, within a band of 2–6%"],
                ["Meets", "Eight times a year", "At least four times a year, usually six"],
              ],
            },
          },
          "When inflation runs too hot, the central bank raises rates to cool spending and borrowing. When the economy weakens, it cuts rates to encourage them. In 2022–23, the Fed raised its rate from near zero to 5.25–5.5%, the fastest increase in four decades, and the RBI raised the repo rate from 4% to 6.5%.",
        ],
      },
      {
        title: "How a rate change reaches your wallet",
        blocks: [
          {
            table: {
              head: ["When rates rise", "What happens", "When rates fall"],
              rows: [
                ["Loans", "Mortgage, car, credit card and floating-rate EMIs get more expensive", "Borrowing gets cheaper"],
                ["Savings", "Savings accounts, CDs and FDs pay more", "Deposit rates drop"],
                ["Bonds", "Existing bond prices fall", "Existing bond prices rise"],
                ["Shares", "Often fall, especially fast-growing companies valued on distant profits", "Often rise"],
                ["Currency", "The currency tends to strengthen as foreign money comes in for higher returns", "It tends to weaken"],
              ],
            },
          },
          "Shares react because a company's value is the future cash it will produce, discounted back to today. Higher rates mean a bigger discount, so the same future profits are worth less now. That's why technology shares fell hardest in 2022.",
          { widget: "bondprice" },
          {
            check: {
              q: "The central bank raises rates sharply. What usually happens to existing bonds and to savings accounts?",
              options: ["Bond prices rise; savings rates fall", "Bond prices fall; savings rates rise", "Both rise", "Both fall"],
              answer: 1,
              why: "New bonds pay more, so old ones lose value, while banks raise deposit rates.",
            },
          },
        ],
      },
      {
        title: "Inflation",
        blocks: [
          "[[Inflation]] is the rise in prices over time, measured by the consumer price index (CPI): the cost of a fixed basket of goods and services. Some inflation is normal; central banks aim for about 2% (US) or 4% (India).",
          {
            list: [
              "**Demand-pull**: too much money chasing too few goods, as when stimulus and savings met reopening economies in 2021.",
              "**Cost-push**: rising costs, such as oil prices after Russia's invasion of Ukraine in 2022, pushed through to consumers.",
              "**Expectations**: if everyone expects prices to rise, workers ask for higher pay and firms raise prices, making it self-fulfilling.",
            ],
          },
          "US inflation peaked at 9.1% in June 2022, the highest in 40 years; India's reached 7.8% in April 2022. Even after inflation falls, prices don't go back down: it's the pace of increase that slows.",
          { widget: "realreturn" },
        ],
      },
      {
        title: "The business cycle",
        blocks: [
          "Economies grow in waves. [[GDP]], the value of everything a country produces, rises in expansions and falls in contractions. A [[recession]] is a significant, broad decline in activity; in the US, a committee at the National Bureau of Economic Research decides officially when one starts and ends.",
          {
            table: {
              head: ["Phase", "What's happening", "Often seen in markets"],
              rows: [
                ["Expansion", "Jobs and profits grow", "Shares rise; rates start rising"],
                ["Peak", "Growth is strong but inflation builds", "Central banks tighten"],
                ["Contraction", "Spending, jobs and profits fall", "Shares fall, often before the recession starts"],
                ["Trough and recovery", "Activity bottoms out", "Shares often recover before the economy does"],
              ],
            },
          },
          "Markets look ahead. Shares usually bottom while the news is still terrible, which is why waiting for “things to look better” often means buying after the recovery has started. An inverted [[yield curve]] has come before most US recessions since the 1970s, but nobody can reliably predict the timing.",
          {
            sort: {
              prompt: "Does this usually push interest rates up or down?",
              buckets: ["Pushes rates up", "Pushes rates down"],
              items: [
                { text: "Inflation running well above target", bucket: 0, why: "Central banks raise rates to cool prices." },
                { text: "Unemployment rising fast", bucket: 1, why: "Central banks cut to support jobs." },
                { text: "A recession beginning", bucket: 1, why: "Rates are cut to encourage spending and borrowing." },
                { text: "Wages and prices rising together quickly", bucket: 0, why: "A sign of overheating." },
              ],
            },
          },
        ],
      },
      {
        title: "What to do with all this",
        blocks: [
          {
            list: [
              "**Don't trade on predictions.** Professionals with huge research budgets regularly misjudge rate moves and recessions.",
              "**Lock in good rates when they're available**: longer CDs, FDs or bonds when rates are high; refinance loans when they fall.",
              "**Pay off variable-rate debt first** when rates are rising: credit cards and floating-rate loans adjust quickly.",
              "**Hold your mix.** A diversified portfolio already contains assets that respond differently to rate changes.",
              "**Think in real terms.** A 5% savings rate with 3% inflation is only a 2% real return.",
            ],
          },
        ],
      },
    ],
    takeaways: [
      "Central banks (the Fed, the RBI) move short-term rates to keep inflation near target: 2% in the US, 4% in India.",
      "Higher rates make loans dearer, savings better, bonds and growth shares weaker, and the currency stronger.",
      "Inflation comes from strong demand, rising costs and expectations; prices don't fall back when it slows.",
      "Markets move ahead of the economy, so waiting for good news usually means buying late.",
      "Use rate changes for practical moves (locking rates, paying variable debt), not for market timing.",
    ],
    sources: [
      { label: "The Fed explained (Federal Reserve)", url: "https://www.federalreserve.gov/aboutthefed/the-fed-explained.htm" },
      { label: "Monetary policy (Reserve Bank of India)", url: "https://www.rbi.org.in/Scripts/FAQView.aspx?Id=79" },
      { label: "Consumer Price Index (US Bureau of Labor Statistics)", url: "https://www.bls.gov/cpi/" },
    ],
  },

  9: {
    intro:
      "A home is the biggest purchase most people ever make, and property is often sold as a “safe” investment that always goes up. The truth is more nuanced. This lesson covers renting versus buying, how to measure what a property really earns, the costs owners forget, and REITs: a way to invest in property with a small amount.",
    sections: [
      {
        title: "Renting versus buying",
        blocks: [
          "Buying isn't automatically better than renting. Rent buys flexibility; owning builds equity but ties up a large deposit and comes with costs that renters never see.",
          {
            table: {
              head: ["Renting suits you if…", "Buying suits you if…"],
              rows: [
                ["You might move city or country within 5 years", "You'll stay at least 5–7 years"],
                ["Your job or income is uncertain", "Your income is stable and your emergency fund is full"],
                ["Prices are high compared with rents", "Rents are high compared with prices"],
                ["A deposit would empty your savings", "You can put down 20% and still keep reserves"],
              ],
            },
          },
          "A quick check is the **price-to-rent ratio**: the price of a home divided by a year's rent for a similar one. Above about 20, renting is often cheaper; below about 15, buying often wins. In many Indian cities, homes cost 30–40 times a year's rent, which is why renting and investing the difference is often the better deal there.",
        ],
      },
      {
        title: "What a property really earns",
        blocks: [
          "Property earns two ways: rent, and any rise in price. The [[rental yield]] measures the first.",
          {
            example: {
              title: "Gross and net yield",
              lines: [
                "A flat worth ₹50 lakh earns ₹1.5 lakh rent a year: gross yield 1.5 ÷ 50 = 3%.",
                "Take off maintenance, property tax, insurance, a month empty between tenants and repairs, about ₹40,000 a year.",
                "Net yield: ₹1.1 lakh ÷ ₹50 lakh = 2.2%.",
              ],
              result: "Rental yields in big Indian cities are often 2–3%, well below FD rates. US yields are often higher, around 4–8% gross depending on the city.",
            },
          },
          "If yields are low, the investment only works if prices rise. Indian home prices rose slowly for much of the 2010s in many cities, and US prices fell about 27% nationally between 2006 and 2012. Property can go sideways or down for years.",
          {
            check: {
              q: "A US rental home costs $300,000 and rents for $1,800 a month. What's its gross yield?",
              options: ["0.6%", "3.6%", "7.2%", "18%"],
              answer: 2,
              why: "$1,800 × 12 = $21,600; ÷ $300,000 = 7.2% before costs.",
            },
          },
        ],
      },
      {
        title: "The costs owners forget",
        blocks: [
          {
            table: {
              head: ["Cost", "United States", "India"],
              rows: [
                ["Buying", "Closing costs of about 2–5% of the price", "Stamp duty of 5–7% and registration of about 1%; 5% GST on under-construction homes"],
                ["Every year", "Property tax (often 1–2% of value), insurance, HOA fees", "Property tax, society maintenance"],
                ["Upkeep", "Plan on about 1% of the value a year", "Repairs and repainting"],
                ["Selling", "Agent fees of about 5–6%", "Brokerage of about 1–2%"],
              ],
            },
          },
          "Property is also [[liquidity|illiquid]]: it can take months to sell, and you can't sell one room when you need cash. A share or fund can be sold in a day.",
          { h: "Mortgages and home loans" },
          "Most buyers borrow. US mortgages are usually 30-year fixed-rate loans, so the payment never changes. Indian home loans are usually floating-rate, linked to the repo rate, so your [[EMI]] or loan term changes when rates move.",
          { widget: "emi", props: { home: true } },
          {
            list: [
              "**US tax**: mortgage interest is deductible only if you itemise, which most people don't since the standard deduction rose.",
              "**India tax**: in the old regime, up to ₹2 lakh of interest on a self-occupied home (Section 24(b)) and ₹1.5 lakh of principal (80C) are deductible.",
              "**Selling**: in India, gains on property held over 2 years are taxed at 12.5% (or 20% with indexation for property bought before 23 July 2024). In the US, up to $250,000 of gain on a main home ($500,000 for couples) is tax-free if you've lived there 2 of the last 5 years.",
            ],
          },
        ],
      },
      {
        title: "REITs: property without buying a building",
        blocks: [
          "A [[REIT]] (real estate investment trust) owns income-producing property such as offices, malls, warehouses or data centres, and trades on a stock exchange like a share. REITs must pay out most of their income: at least 90% of taxable income in the US, and at least 90% of distributable cash flows in India.",
          {
            table: {
              head: ["", "Physical property", "REITs"],
              rows: [
                ["Minimum", "Lakhs or hundreds of thousands of dollars", "The price of one unit, or a few dollars through a fund"],
                ["Selling", "Months", "Any trading day"],
                ["Diversification", "One property, one city", "Many properties and tenants"],
                ["Work", "Tenants, repairs, paperwork", "None"],
                ["Swings", "Hidden, because it's rarely priced", "Visible every day, like shares"],
              ],
            },
          },
          "US investors can buy REIT index funds (such as VNQ). India has listed REITs, mostly owning offices and malls, and smaller SM REITs since 2024.",
          {
            sort: {
              prompt: "Physical property or a REIT?",
              buckets: ["Physical property", "REIT"],
              items: [
                { text: "Can be sold within a day", bucket: 1, why: "REITs trade on exchanges." },
                { text: "Needs a large deposit and a loan", bucket: 0, why: "Buying a home usually means a mortgage." },
                { text: "Spread across many buildings and tenants", bucket: 1, why: "One unit gives you a slice of a whole portfolio." },
                { text: "You can live in it", bucket: 0, why: "Only a home you own gives you a place to live." },
              ],
            },
          },
        ],
      },
    ],
    takeaways: [
      "Buying beats renting only if you'll stay put, can afford the deposit and costs, and prices are reasonable versus rents.",
      "Gross yield = yearly rent ÷ price; net yield subtracts the costs. Indian city yields are often only 2–3%.",
      "Owners pay buying, holding, upkeep and selling costs, and property is illiquid.",
      "REITs give you property income with small amounts, diversification and daily liquidity.",
    ],
    sources: [
      { label: "REITs (Investor.gov)", url: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/real-estate-investment-trusts-reits" },
      { label: "Buying a house (Consumer Financial Protection Bureau)", url: "https://www.consumerfinance.gov/owning-a-home/" },
      { label: "REITs (SEBI investor education)", url: "https://investor.sebi.gov.in/" },
    ],
  },

  34: {
    intro:
      "Futures and options are contracts whose value comes from something else, such as a share or an index. Used carefully, they help businesses and investors manage risk. Used as a get-rich-quick tool, they are one of the fastest ways to lose money: SEBI found that about 9 in 10 individual traders in India's futures and options market lost money, year after year. This lesson explains how they work so you can see why.",
    sections: [
      {
        title: "What a derivative is",
        blocks: [
          "A [[derivative]] is a contract whose price depends on an underlying asset: a share, an index such as the S&P 500 or Nifty 50, a commodity, a currency or an interest rate. You never own the asset itself, just a bet or a promise about its price.",
          "Derivatives began as a way to manage risk. A farmer can agree today on the price for next season's wheat, and an airline can lock in the price of fuel. That's [[hedging]]. The same contracts also let speculators make large bets with little money.",
        ],
      },
      {
        title: "Futures",
        blocks: [
          "A [[futures]] contract is an obligation to buy or sell an asset at a fixed price on a future date. You don't pay the full value up front; you post [[margin]], often 10–20% of the contract's value. That's [[leverage]].",
          {
            example: {
              title: "Leverage cuts both ways",
              lines: [
                "You buy index futures worth $100,000 with $10,000 of margin.",
                "The index rises 5%: the contract gains $5,000, a 50% return on your margin.",
                "The index falls 5%: you lose $5,000, half your margin. A 10% fall wipes it out.",
              ],
              result: "Gains and losses are settled every day (mark-to-market). If losses eat into your margin, your broker demands more money or closes your position.",
            },
          },
          { widget: "drawdown" },
        ],
      },
      {
        title: "Options",
        blocks: [
          "An [[option]] gives the buyer the right, but not the obligation, to buy or sell at a set price (the [[strike price]]) on or before a date. The buyer pays a [[premium-options|premium]] to the seller (the writer).",
          {
            cards: [
              { front: "Call option", back: "The right to buy at the strike price. Gains if the price rises above strike + premium." },
              { front: "Put option", back: "The right to sell at the strike price. Gains if the price falls below strike − premium." },
              { front: "Strike price", back: "The price at which the option lets you buy or sell." },
              { front: "Premium", back: "What the buyer pays the seller for the option. The buyer's most they can lose." },
              { front: "Expiry", back: "The date the option ends. Most options expire worthless." },
              { front: "Time decay", back: "Options lose value as expiry approaches, all else equal. It works against buyers every day." },
            ],
          },
          { widget: "options" },
          {
            table: {
              head: ["Position", "Most you can make", "Most you can lose"],
              rows: [
                ["Buy a call", "Unlimited", "The premium"],
                ["Buy a put", "Strike − premium (if the price falls to zero)", "The premium"],
                ["Sell a call (uncovered)", "The premium", "Unlimited"],
                ["Sell a put", "The premium", "Strike − premium"],
              ],
            },
          },
          "In the US, one stock option contract usually covers 100 shares. In India, each contract covers a fixed lot, and SEBI raised the minimum contract value for index derivatives to ₹15 lakh in November 2024 to keep out small speculators.",
          {
            check: {
              q: "You buy a call with a strike of $100 for a premium of $4. At expiry the share is $103. What's your profit or loss per share?",
              options: ["+$3", "−$1", "+$7", "−$4"],
              answer: 1,
              why: "The option is worth $3 ($103 − $100), minus the $4 premium paid: a $1 loss.",
            },
          },
        ],
      },
      {
        title: "Why most traders lose",
        blocks: [
          {
            list: [
              "**It's close to a zero-sum game** before costs: every rupee or dollar one trader makes, another loses. After brokerage, taxes and spreads, the total is negative.",
              "**Professionals are on the other side**, with faster systems, better models and lower costs.",
              "**Time decay** eats option buyers' money every day, so being right about direction isn't enough; you also need the timing.",
              "**Leverage turns small mistakes into big losses**, and margin calls force you to sell at the worst moments.",
              "**Cheap weekly options feel like lottery tickets**, and are priced like them.",
            ],
          },
          { warn: "SEBI studies found that about 9 in 10 individual futures and options traders lost money in each year from FY22 to FY25. Courses and tipsters promising “consistent income” from options are a red flag.", title: "The numbers" },
          {
            sort: {
              prompt: "Hedging or speculation?",
              buckets: ["Hedging (reducing risk)", "Speculation (taking risk)"],
              items: [
                { text: "Buying a put to protect shares you already own", bucket: 0, why: "It limits your loss if the shares fall: a protective put." },
                { text: "Buying cheap weekly calls hoping for a big jump", bucket: 1, why: "A bet on direction and timing." },
                { text: "An exporter locking in an exchange rate for next quarter", bucket: 0, why: "It removes uncertainty about future income." },
                { text: "Using futures to double your exposure with borrowed money", bucket: 1, why: "Leverage magnifies risk." },
              ],
            },
          },
        ],
      },
      {
        title: "Rules and tax",
        blocks: [
          {
            table: {
              head: ["", "United States", "India"],
              rows: [
                ["Getting access", "Brokers approve option trading in levels, based on your experience and finances", "Brokers must check your income and show risk warnings"],
                ["Tax", "Gains are capital gains; broad index options get a 60/40 long-term/short-term split", "F&O profits are business income, taxed at your slab rate; you may need a tax audit"],
              ],
            },
          },
          "If you want to learn, use paper trading (simulated money) first, and treat any real money as tuition you can afford to lose.",
        ],
      },
    ],
    takeaways: [
      "Derivatives are contracts on an underlying asset, built for hedging but widely used to speculate.",
      "Futures are obligations with daily settlement and leverage that magnifies gains and losses.",
      "Option buyers risk only the premium but fight time decay; uncovered sellers can face unlimited losses.",
      "About 9 in 10 individual F&O traders in India lost money each year from FY22 to FY25.",
      "Long-term investors rarely need derivatives at all.",
    ],
    sources: [
      { label: "Study on F&O trading (SEBI)", url: "https://www.sebi.gov.in/reports-and-statistics/research.html" },
      { label: "Options (Investor.gov)", url: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/options" },
      { label: "Futures and options module (Zerodha Varsity)", url: "https://zerodha.com/varsity/module/futures-trading/" },
    ],
  },

  39: {
    intro:
      "Many tech jobs pay partly in company shares: RSUs at big public companies, stock options at startups, and ESOPs in India. Equity can be worth a fortune or nothing at all, and it comes with tax rules that catch people out. This lesson explains how each type works, when it's taxed, and how to value an offer.",
    sections: [
      {
        title: "The three main types",
        blocks: [
          {
            table: {
              head: ["Type", "What you get", "Common at", "Costs you"],
              rows: [
                ["[[RSU|RSUs]] (restricted stock units)", "Actual shares, delivered as they vest", "Public companies: Google, Amazon, Microsoft", "Nothing, but tax at vesting"],
                ["Stock options (ISOs and NSOs in the US)", "The right to buy shares at a fixed strike price", "Startups", "The strike price, when you exercise"],
                ["[[ESOP|ESOPs]] (India)", "Options to buy company shares at a set price", "Indian startups and listed firms", "The exercise price, plus tax"],
                ["ESPP (US)", "The right to buy company shares at a discount, often 15%", "Public companies", "Money from your paycheck"],
              ],
            },
          },
          { h: "Vesting" },
          "Equity arrives over time through [[vesting]]. The most common schedule is four years with a one-year cliff: nothing for the first 12 months, then 25% at once, then the rest monthly or quarterly. Leave before the cliff and you get nothing.",
        ],
      },
      {
        title: "How each is taxed",
        blocks: [
          "Tax depends on the type and the country, and it's often due before you've sold anything.",
          {
            table: {
              head: ["Event", "RSUs (US)", "Stock options (US)", "ESOPs (India)"],
              rows: [
                ["Grant", "No tax", "No tax", "No tax"],
                ["Vesting", "Value of shares taxed as income; employer usually withholds 22% federal", "No tax", "No tax"],
                ["Exercise", "Not applicable", "NSOs: the gain over strike is income. ISOs: no regular tax, but may trigger the alternative minimum tax (AMT)", "The gain over exercise price is taxed as salary (a perquisite); eligible startups can defer it"],
                ["Sale", "Gain since vesting is a capital gain", "Gain since exercise is a capital gain (ISOs held long enough get long-term rates on the whole gain)", "Gain since exercise is a capital gain"],
              ],
            },
          },
          { warn: "The 22% withheld on RSUs is often less than your real tax rate. If your income is high, you may owe more in April. Set aside extra or adjust your W-4.", title: "The RSU tax gap" },
          "Indian employees with RSUs or options in a foreign parent company are taxed in India on the perquisite, and must list the foreign shares in Schedule FA of their tax return, even if they haven't sold anything.",
          {
            check: {
              q: "200 of your RSUs vest when the share price is $150. What's taxed as income?",
              options: ["Nothing until you sell", "$30,000", "$150", "Only the gain after vesting"],
              answer: 1,
              why: "RSUs are taxed as income at vesting: 200 × $150 = $30,000.",
            },
          },
        ],
      },
      {
        title: "Valuing an offer",
        blocks: [
          "Public-company RSUs are almost like cash: you can sell them the day they vest. Startup options are a lottery ticket with real odds against you.",
          {
            example: {
              title: "Two offers",
              lines: [
                "Offer A: $140,000 salary plus $40,000 a year in RSUs at a public company.",
                "Offer B: $125,000 salary plus options on 20,000 shares at a startup. The latest round valued the shares at $5, with a strike price of $1.",
                "On paper, B's options are worth 20,000 × ($5 − $1) = $80,000, or $20,000 a year over four years.",
              ],
              result: "But startup preferred shares usually get paid first, many startups never reach a sale or IPO, and you may need cash to exercise. Treat B's equity as worth much less than it looks, or zero, when comparing.",
            },
          },
          {
            list: [
              "**Ask** how many shares exist in total, so you know your percentage, and the latest valuation.",
              "**Check the exercise window**: many startups give only 90 days after you leave to buy your options, or lose them.",
              "**Expect dilution**: each funding round issues new shares and shrinks your slice.",
              "**Ask about an 83(b) election** if you're offered early exercise: filed within 30 days, it can lower future tax.",
            ],
          },
        ],
      },
      {
        title: "Don't keep all your eggs in your employer's basket",
        blocks: [
          "If your salary and your savings both depend on one company, a bad year can cost you your job and your investments at the same time. Enron employees lost their retirement savings in 2001 for exactly this reason.",
          { widget: "diversify" },
          {
            sort: {
              prompt: "Sensible or risky?",
              buckets: ["Sensible", "Risky"],
              items: [
                { text: "Selling RSUs as they vest and investing in an index fund", bucket: 0, why: "Same tax as holding, but you diversify immediately." },
                { text: "Keeping 60% of your net worth in your employer's shares", bucket: 1, why: "Your income and savings depend on one company." },
                { text: "Joining an ESPP with a 15% discount and selling regularly", bucket: 0, why: "Locks in the discount without building concentration." },
                { text: "Borrowing to exercise startup options before a funding round", bucket: 1, why: "You could owe tax and debt on shares that become worthless." },
              ],
            },
          },
          { tip: "A common rule of thumb is to keep any single company, including your employer, under about 10% of your investments.", title: "A simple limit" },
        ],
      },
    ],
    takeaways: [
      "RSUs are shares taxed as income when they vest; startup options must be bought at a strike price; ESOPs in India are taxed at exercise and again on sale.",
      "Typical vesting is four years with a one-year cliff.",
      "RSU withholding (22% federal) is often too low for high earners.",
      "Value startup equity cautiously: preferences, dilution and failure rates mean paper value isn't cash.",
      "Sell vested shares regularly and keep any one company under about 10% of your investments.",
    ],
    sources: [
      { label: "Stock options (IRS Topic 427)", url: "https://www.irs.gov/taxtopics/tc427" },
      { label: "Employee stock plans (FINRA)", url: "https://www.finra.org/investors/insights/employee-stock-options" },
      { label: "Income Tax Department e-filing portal", url: "https://www.incometax.gov.in/iec/foportal/" },
    ],
  },

  38: {
    intro:
      "This lesson brings the whole course together. You'll go from “I have some savings” to a written plan: what to do first, how to choose your mix, which funds to use in the US or India, and how to run it with about an hour a year. Simple, low-cost and automatic beats clever.",
    sections: [
      {
        title: "Step 1: the foundations",
        blocks: [
          "Investing comes after a few basics. Skipping them means you may have to sell investments at a bad time.",
          {
            steps: [
              "**Build a starter emergency fund** of one month's expenses, then grow it to 3–6 months.",
              "**Get the free money**: contribute enough to your 401(k) for the full [[employer match]] (US), or make sure EPF is running (India).",
              "**Pay off high-interest debt**: credit cards at 20–40% beat any investment return.",
              "**Get health insurance**, and term life insurance if anyone depends on your income.",
              "**Then invest** for goals more than a few years away.",
            ],
          },
          { widget: "emergency" },
          {
            sort: {
              prompt: "Where should the next $500 (or ₹40,000) go first?",
              buckets: ["Do this first", "Do this later"],
              items: [
                { text: "Paying off a credit card charging 24% interest", bucket: 0, why: "A guaranteed 24% return beats investing." },
                { text: "Buying a single hot stock a friend recommended", bucket: 1, why: "Speculation comes last, if at all." },
                { text: "Reaching your employer's full 401(k) match", bucket: 0, why: "An instant 50–100% return." },
                { text: "Starting a crypto position", bucket: 1, why: "Only after the foundations and core investments." },
                { text: "Building one month of emergency savings", bucket: 0, why: "It stops a surprise bill becoming debt." },
              ],
            },
          },
        ],
      },
      {
        title: "Step 2: choose your mix",
        blocks: [
          "Your [[asset allocation]] decides most of your results. Base it on your [[time horizon]] and how you'd react to a fall, not on recent returns.",
          { widget: "allocation" },
          {
            table: {
              head: ["If the goal is…", "A sensible starting mix"],
              rows: [
                ["Less than 3 years away", "Savings, CDs or FDs, short-term debt funds or Treasury bills"],
                ["3 to 7 years away", "About 30–50% shares, the rest bonds and cash"],
                ["More than 7 years away (such as retirement)", "About 70–90% shares, 10–30% bonds, optionally 5–10% gold"],
              ],
            },
          },
        ],
      },
      {
        title: "Step 3: pick a few low-cost funds",
        blocks: [
          "A first portfolio needs only two to four funds. Broad [[index fund|index funds]] and [[ETF|ETFs]] give you thousands of companies at a tiny cost.",
          {
            table: {
              head: ["Building block", "United States", "India"],
              rows: [
                ["Home-country shares", "Total US market or S&P 500 index fund", "Nifty 50 index fund, plus optionally a Nifty Next 50 or flexi-cap fund"],
                ["International shares", "Total international index fund", "A fund of funds or ETF tracking US or global shares (new money is sometimes paused when industry limits on overseas investment are reached)"],
                ["Bonds and safety", "Total bond market fund or Treasuries", "PPF, EPF, short-duration or gilt funds"],
                ["Optional", "A small REIT fund", "5–10% in a gold ETF or gold fund"],
                ["All in one", "A target-date fund", "A balanced advantage or multi-asset fund"],
              ],
            },
          },
          "This is often called a **three-fund portfolio** in the US: total US shares, total international shares, total bonds. Costs matter: aim for an [[expense ratio]] under 0.2% for US index funds and under about 0.3% for direct-plan index funds in India.",
          { widget: "fees" },
          {
            example: {
              title: "Two first portfolios",
              lines: [
                "Maya, 23, Austin, investing $500 a month for retirement: 60% total US market, 30% total international, 10% total bond market, inside a Roth IRA and her 401(k).",
                "Rohan, 24, Pune, investing ₹15,000 a month for the long term: 50% Nifty 50 index fund, 20% flexi-cap fund, 15% international fund of funds, 10% PPF, 5% gold ETF.",
              ],
              result: "Both are simple, cheap, diversified across thousands of companies, and run by monthly automatic investments.",
            },
          },
        ],
      },
      {
        title: "Step 4: automate, then leave it alone",
        blocks: [
          {
            list: [
              "**Automate** contributions on payday: a SIP in India, automatic investments in the US. This is [[dollar-cost averaging]] built in.",
              "**Use tax-advantaged accounts first**: 401(k), IRA and HSA in the US; EPF, PPF, NPS and ELSS (if you use the old regime) in India.",
              "**Raise contributions** each time your pay rises; a step-up SIP does it automatically.",
              "**Rebalance once a year**, ideally with new money.",
              "**Review yearly**, not daily: goals, mix, costs, and whether anything in your life has changed.",
            ],
          },
          { widget: "dca" },
          {
            check: {
              q: "Which first portfolio is most sensible for a 25-year-old saving for retirement?",
              options: [
                "Five tech stocks picked from social media",
                "A low-cost mix of home and international share index funds plus some bonds, invested monthly",
                "Everything in a savings account",
                "Weekly options for faster growth",
              ],
              answer: 1,
              why: "Broad, cheap, diversified and automatic suits a long horizon.",
            },
          },
        ],
      },
      {
        title: "Your one-page plan",
        blocks: [
          "Write your plan down. A written plan is what keeps you investing when markets fall and headlines scream.",
          {
            steps: [
              "My goals, amounts and dates.",
              "My emergency fund target, and where it's kept.",
              "My target mix for each goal.",
              "The funds I use, and the amount invested automatically each month.",
              "When I rebalance and review (one date a year).",
              "What I'll do in a 30% crash: keep investing, and rebalance if my mix is off by 5 points or more.",
            ],
          },
          { tip: "Finfluent's goal planner and SIP calculator can turn these steps into numbers, and the AI coach can review your plan against your profile.", title: "Use the tools" },
        ],
      },
    ],
    takeaways: [
      "Foundations first: emergency fund, employer match or EPF, high-interest debt paid off, insurance in place.",
      "Set your mix by goal and time horizon; it matters more than which fund you pick.",
      "Two to four low-cost index funds are enough; a target-date or multi-asset fund can do it in one.",
      "Automate, use tax-advantaged accounts, raise contributions yearly and rebalance once a year.",
      "Write a one-page plan, including what you'll do in a crash.",
    ],
    sources: [
      { label: "Asset allocation and diversification (Investor.gov)", url: "https://www.investor.gov/introduction-investing/getting-started/asset-allocation" },
      { label: "Three-fund portfolio (Bogleheads)", url: "https://www.bogleheads.org/wiki/Three-fund_portfolio" },
      { label: "Investor education (AMFI)", url: "https://www.amfiindia.com/investor-corner" },
    ],
  },
};
