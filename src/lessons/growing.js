// Intermediate lessons, part 1: risk and time, diversification, mutual funds,
// ETFs and SIPs. Format: see src/Components/lesson/Blocks.jsx.

export default {
  22: {
    intro:
      "Every investment is a trade between risk and return. Safer things pay less; things that can pay more can also fall hard. The most useful thing to understand about that trade is how time changes it: risk that's frightening over one year often becomes manageable over twenty.",
    sections: [
      {
        title: "What “risk” really means",
        blocks: [
          "In everyday language, risk means the chance of losing money. In investing it has a few forms, and every investment carries at least one of them.",
          {
            table: {
              head: ["Risk", "What it means", "Hits hardest"],
              rows: [
                ["Market risk", "Prices fall across the market, regardless of what you own", "Shares"],
                ["Inflation risk", "Your money grows slower than prices", "Cash, FDs, long bonds"],
                ["Interest-rate risk", "Rates rise and existing bond prices fall", "Long-term bonds"],
                ["[[Credit risk]]", "A borrower fails to repay", "Corporate bonds, P2P lending"],
                ["[[Liquidity]] risk", "You can't sell quickly at a fair price", "Property, small companies, some ETFs"],
                ["Concentration risk", "Too much in one company, sector or country", "Single stocks, employer shares"],
                ["Currency risk", "Exchange rates move against you", "Foreign investments, money sent abroad"],
              ],
            },
          },
          "Investors usually measure how bumpy an investment is with [[volatility]]: how far its returns typically swing around their average. Large-company US shares have swung roughly 15–20% a year; Indian shares a little more.",
        ],
      },
      {
        title: "Why risk pays",
        blocks: [
          "Nobody would buy something risky if it paid the same as a safe deposit. So riskier assets have to offer higher expected returns to attract buyers. That extra expected return is the [[risk premium]].",
          {
            example: {
              title: "The share-market risk premium",
              lines: ["Over the long run, US shares have returned about 10% a year and short-term Treasury bills about 3%."],
              result: "The difference, about 7 percentage points a year, is the reward investors have historically earned for accepting share-market swings. It's an average over decades, not a promise for any year.",
            },
          },
          "Notice the word “expected”. A risk premium is paid on average, over long periods. In any single year, risky assets can do far worse than safe ones.",
        ],
      },
      {
        title: "How time changes the picture",
        blocks: [
          "Here's the most important chart in investing, in words. For US shares since 1926, single-year returns have ranged from about +54% to −43%. But over every 20-year period, the yearly average has been positive, roughly between 3% and 18% a year.",
          {
            table: {
              head: ["Holding period", "Chance US shares lost money (since 1926, roughly)"],
              rows: [
                ["1 year", "About 1 in 4"],
                ["5 years", "About 1 in 10"],
                ["10 years", "A handful of periods, mainly around the 1930s and the 2000s"],
                ["20 years", "None so far"],
              ],
              caption: "History, not a guarantee. Indian shares have had similar patterns with bigger swings, over a shorter history.",
            },
          },
          "This is why time horizon decides how much risk you can take. Money needed next year can't wait out a crash. Money for retirement in 30 years can.",
          { h: "Big losses take big gains to recover" },
          "Losses and gains aren't symmetrical. If an investment falls 50%, it needs to double just to get back to where it started.",
          { widget: "drawdown" },
        ],
      },
      {
        title: "Tolerance versus capacity",
        blocks: [
          "Two different questions decide how much risk is right for you:",
          {
            list: [
              "**[[Risk tolerance]]** is emotional: can you watch your investments fall 30% without panicking and selling?",
              "**Risk capacity** is practical: can your finances survive a fall? It depends on your time horizon, income stability, emergency fund and other goals.",
            ],
          },
          "Take the lower of the two. A 23-year-old with a stable job has high capacity, but if a 20% drop would make them sell everything, their portfolio should be gentler. Selling in a panic turns a temporary fall into a permanent loss.",
          {
            sort: {
              prompt: "Higher risk capacity or lower risk capacity?",
              buckets: ["Higher capacity", "Lower capacity"],
              items: [
                { text: "Investing for retirement 35 years away", bucket: 0, why: "Decades to recover from falls." },
                { text: "Saving for a house deposit next year", bucket: 1, why: "No time to recover from a crash." },
                { text: "Stable government job with a full emergency fund", bucket: 0, why: "You're unlikely to be forced to sell." },
                { text: "Freelancer with irregular income and no savings", bucket: 1, why: "You may need to sell at a bad time." },
                { text: "Living on your investments in retirement", bucket: 1, why: "Withdrawals during a crash lock in losses." },
              ],
            },
          },
          {
            check: {
              q: "An investment falls 50%. How much does it need to rise to get back to where it started?",
              options: ["50%", "75%", "100%", "150%"],
              answer: 2,
              why: "From 50 back to 100 is a 100% gain.",
            },
          },
        ],
      },
    ],
    takeaways: [
      "Risk comes in several forms: market, inflation, interest rate, credit, liquidity, concentration and currency.",
      "Riskier assets must offer higher expected returns, the risk premium, but only on average over long periods.",
      "Time tames share-market risk: losing years are common, losing 20-year periods have been rare to nonexistent.",
      "A 50% loss needs a 100% gain to recover.",
      "Match risk to the lower of your tolerance (emotions) and capacity (finances and time).",
    ],
    sources: [
      { label: "Assessing your risk tolerance (Investor.gov)", url: "https://www.investor.gov/introduction-investing/getting-started/assessing-your-risk-tolerance" },
      { label: "Risk and return (Zerodha Varsity)", url: "https://zerodha.com/varsity/" },
    ],
  },

  8: {
    intro:
      "Diversification means spreading your money so that no single bad bet can sink you. It's often called the only free lunch in investing: it lowers your risk without necessarily lowering your expected return.",
    sections: [
      {
        title: "Why one basket is dangerous",
        blocks: [
          "Any single company can fail, even big famous ones. Satyam collapsed in an accounting fraud in 2009. Yes Bank's shares lost over 90% of their value before its 2020 rescue. In the US, Enron and Lehman Brothers went from giants to bankrupt. Shareholders in each lost most or all of their money.",
          "If one company is 5% of your money, its collapse hurts. If it's 80%, it can wreck your plans. This risk, specific to one company or sector, is called unsystematic risk, and you can almost eliminate it by owning many companies.",
          { warn: "Holding lots of your own employer's shares doubles up your risk: if the company struggles, you could lose your job and your savings at the same time.", title: "Your employer's shares" },
        ],
      },
      {
        title: "How spreading out reduces risk",
        blocks: [
          "When you own many investments that don't all move together, one's losses are cushioned by another's gains. How much this helps depends on **correlation**: how closely investments move in step.",
          { widget: "diversify" },
          "Notice the curve flattens. Going from 1 to 20 companies removes most company-specific risk; going from 200 to 2,000 adds little. What remains is market risk (systematic risk): the risk that the whole market falls. Diversifying across shares alone can't remove that.",
          {
            check: {
              q: "What is the main goal of diversification?",
              options: ["To guarantee profits", "To limit the damage any one investment can do", "To own as many funds as possible", "To avoid paying tax"],
              answer: 1,
              why: "Spreading money means one failure can't sink your whole portfolio.",
            },
          },
        ],
      },
      {
        title: "Diversifying in four directions",
        blocks: [
          {
            table: {
              head: ["Across", "Example", "Protects against"],
              rows: [
                ["Companies", "An index fund of 50 or 500 companies instead of 3 stocks", "One company failing"],
                ["Sectors", "Banks, tech, consumer goods, healthcare, energy", "One industry's bad decade"],
                ["[[Asset class|Asset classes]]", "Shares, bonds, gold, cash", "Shares falling all at once"],
                ["Countries", "Indian, US and international funds", "One economy or currency struggling"],
              ],
            },
          },
          "Most people's portfolios are heavily tilted to their home country. Yet US companies make up around 60% of the world's share-market value and India only a few percent. Japan's market took over 30 years to regain its 1989 peak; a Japanese investor who owned only Japanese shares waited a very long time.",
          {
            sort: {
              prompt: "Which portfolio is better diversified?",
              buckets: ["Well diversified", "Concentrated"],
              items: [
                { text: "A Nifty 50 index fund, a bond fund and some gold", bucket: 0, why: "Many companies plus different asset classes." },
                { text: "Five IT company shares", bucket: 1, why: "One sector: they tend to rise and fall together." },
                { text: "A world index fund plus government bonds", bucket: 0, why: "Thousands of companies across countries, plus bonds." },
                { text: "All your savings in your employer's shares", bucket: 1, why: "Your job and savings depend on one company." },
                { text: "Ten different small-cap funds", bucket: 1, why: "Many funds, but they own similar companies: false diversification." },
              ],
            },
          },
        ],
      },
      {
        title: "Limits, and keeping your mix on track",
        blocks: [
          "Diversification has limits. In a severe crisis, many risky assets fall together: in 2008, shares around the world dropped sharply at the same time. High-quality government bonds and cash are what typically hold up then.",
          "Owning more funds isn't the same as more diversification. Ten large-cap funds mostly own the same companies. Two or three well-chosen, broad funds can be more diversified than fifteen overlapping ones.",
          { h: "Rebalancing" },
          "Over time, whatever rises fastest takes up more of your portfolio, quietly raising your risk. [[Rebalancing]] means bringing your mix back to its target, usually once a year or when it drifts more than about 5 percentage points.",
          {
            example: {
              title: "Rebalancing a 70/30 mix",
              lines: ["Target: 70% shares, 30% bonds. You start with ₹7 lakh in shares and ₹3 lakh in bonds.", "A strong year: shares grow to ₹9 lakh, bonds to ₹3.1 lakh. Shares are now 74%."],
              result: "Move about ₹50,000 from shares to bonds, or direct new money to bonds until you're back at 70/30.",
            },
          },
          { tip: "Rebalance with new money first: send your monthly investment to whatever is under its target. It avoids selling, and in India and the US, avoids triggering tax.", title: "The tax-friendly way" },
        ],
      },
    ],
    takeaways: [
      "Diversification limits the damage any single investment can do.",
      "Owning 20+ companies removes most company-specific risk; market-wide risk remains.",
      "Diversify across companies, sectors, asset classes and countries.",
      "More funds isn't more diversification if they own the same things.",
      "Rebalance yearly, or when your mix drifts, to keep your risk where you chose it.",
    ],
    sources: [
      { label: "Asset allocation and diversification (Investor.gov)", url: "https://www.investor.gov/introduction-investing/getting-started/asset-allocation" },
      { label: "Diversification (Investopedia)", url: "https://www.investopedia.com/terms/d/diversification.asp" },
    ],
  },

  7: {
    intro:
      "A mutual fund pools money from thousands of investors and hands it to a professional to invest. With as little as ₹100 or a few dollars, you can own a slice of hundreds of shares or bonds. The trick is choosing the right kind, at the right cost.",
    sections: [
      {
        title: "How a mutual fund works",
        blocks: [
          "When you invest in a [[mutual fund]], you buy units. Your money joins everyone else's, and the fund manager invests the whole pool according to the fund's stated objective. If the fund's investments rise, so does the value of each unit.",
          "The value of one unit is the [[NAV]] (net asset value): the fund's total assets minus its costs, divided by the number of units. It's calculated once at the end of each trading day, and every buy or sell order that day gets that price.",
          {
            example: {
              title: "Buying units",
              lines: ["You invest ₹10,000 in a fund whose NAV is ₹50.", "You get 200 units. A year later, the NAV is ₹56."],
              result: "Your units are worth ₹11,200, a 12% gain.",
            },
          },
          { warn: "A fund with a NAV of ₹10 isn't “cheaper” than one with a NAV of ₹500. NAV only reflects how much each unit has grown since launch. What matters is how the fund's investments perform from here.", title: "NAV isn't a price tag" },
          "In India, mutual funds are run by asset management companies (AMCs), regulated by SEBI, with industry body AMFI. In the US, they're regulated by the SEC.",
        ],
      },
      {
        title: "The main types",
        blocks: [
          {
            table: {
              head: ["Type", "Invests in", "Suits"],
              rows: [
                ["Equity funds", "Company shares. In India: large-cap (top 100 companies), mid-cap (101–250), small-cap (251 onwards), flexi-cap, sector funds, [[ELSS]]", "Goals 5–7+ years away"],
                ["Debt funds", "Bonds and money-market instruments: overnight, liquid, short-duration, corporate bond, gilt", "Short to medium-term goals, emergency money (liquid funds)"],
                ["Hybrid funds", "A mix of shares and bonds: aggressive hybrid, balanced advantage, multi-asset", "Medium-term goals, or one-fund simplicity"],
                ["[[Index fund|Index funds]]", "Everything in an index, passively", "Low-cost core of a long-term portfolio"],
                ["Fund of funds", "Other funds, often international ones", "Reaching foreign markets from India"],
              ],
            },
          },
          {
            check: {
              q: "A fund that invests mainly in bonds is called…",
              options: ["An equity fund", "A debt fund", "An index fund", "A sector fund"],
              answer: 1,
              why: "Debt funds invest in bonds and other fixed-income instruments.",
            },
          },
        ],
      },
      {
        title: "What funds cost",
        blocks: [
          {
            list: [
              "**[[Expense ratio]]** (TER): a yearly percentage taken from the fund's assets, from about 0.05% for some index funds to over 2% for some active funds.",
              "**[[Exit load]]**: a charge for selling early, often 1% if you redeem an equity fund within a year.",
              "**Taxes**: equity funds are taxed like shares in India (12.5% on long-term gains above ₹1.25 lakh a year after 12 months; 20% within 12 months); debt funds bought since April 2023 are taxed at your slab rate.",
            ],
          },
          { h: "Direct versus regular plans (India)" },
          "Every Indian fund comes in two versions. A **regular plan** includes a commission paid every year to the distributor or app that sold it to you. A **[[direct plan]]** has no commission, so its expense ratio is lower, often by 0.5–1.5 percentage points a year, for exactly the same investments.",
          { widget: "fees" },
          { tip: "Buy direct plans through the fund house's website, MF Central, or apps that offer direct plans. If you want advice, a SEBI-registered investment adviser charges you a fee directly instead of earning hidden commissions.", title: "How to buy direct" },
        ],
      },
      {
        title: "Choosing a fund",
        blocks: [
          {
            steps: [
              "Match the category to your goal's time horizon first. Category matters more than the specific fund.",
              "For long-term equity, consider a low-cost index fund as your core.",
              "For an active fund, compare it with its [[benchmark]] over 5–10 years, not just last year.",
              "Check the expense ratio, fund size, and how long the manager has been in charge.",
              "Read the riskometer and the scheme document's objective.",
              "Avoid owning lots of funds in the same category: they overlap.",
            ],
          },
          { warn: "Last year's top-performing fund is often not next year's. Funds that topped the charts are usually there because their style or sector was in fashion, and fashions change.", title: "Don't chase last year's winner" },
          {
            sort: {
              prompt: "Good sign or warning sign when picking a fund?",
              buckets: ["Good sign", "Warning sign"],
              items: [
                { text: "Direct plan with a low expense ratio", bucket: 0, why: "More of the return stays with you." },
                { text: "Chosen because it was #1 last year", bucket: 1, why: "Short-term winners rarely stay on top." },
                { text: "Beat its benchmark over 10 years after fees", bucket: 0, why: "A long, consistent record is meaningful." },
                { text: "Sold to you by someone who won't say how they're paid", bucket: 1, why: "Hidden commissions can bias advice." },
                { text: "Fits your goal's time horizon", bucket: 0, why: "The right category matters most." },
              ],
            },
          },
        ],
      },
    ],
    takeaways: [
      "A mutual fund pools money and invests it for you; you own units priced at the daily NAV.",
      "Equity funds suit long-term goals, debt funds short-term ones, hybrids sit in between.",
      "Costs matter: compare expense ratios, and in India choose direct plans to avoid commissions.",
      "Judge funds against their benchmark over 5–10 years, and don't chase last year's winner.",
    ],
    sources: [
      { label: "Investor corner (AMFI)", url: "https://www.amfiindia.com/investor-corner" },
      { label: "Mutual funds (Investor.gov)", url: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds-etfs" },
      { label: "Categorisation of mutual fund schemes (SEBI)", url: "https://www.sebi.gov.in/" },
    ],
  },

  25: {
    intro:
      "An exchange-traded fund (ETF) is a fund that trades on the stock exchange like a single share. It gives you the diversification of a fund with the flexibility of a stock, and the best ones charge almost nothing. But how you buy matters more than with a regular fund.",
    sections: [
      {
        title: "How ETFs work",
        blocks: [
          "An [[ETF]] holds a basket of investments, usually tracking an index like the Nifty 50 or S&P 500. Unlike a mutual fund, which you buy from the fund house at the end-of-day NAV, you buy ETF units from other investors on an exchange, at any time during market hours, through a broker.",
          "So an ETF has two values: the market price you trade at, and the NAV of what it holds. Large financial firms (called authorised participants or market makers) keep them close by creating new units when the price runs above NAV and redeeming units when it falls below.",
          {
            cards: [
              { front: "NAV", back: "The value of what the ETF holds, per unit." },
              { front: "iNAV", back: "Indicative NAV: an estimate of the ETF's NAV updated during the day, to compare with its market price." },
              { front: "Bid-ask spread", back: "The gap between the highest price buyers offer and the lowest price sellers accept. A small, hidden cost of trading." },
              { front: "Tracking error", back: "How much an ETF's returns differ from its index. Smaller is better." },
            ],
          },
        ],
      },
      {
        title: "ETFs or index mutual funds?",
        blocks: [
          {
            table: {
              head: ["", "ETF", "Index mutual fund"],
              rows: [
                ["How you buy", "On an exchange through a broker, during market hours", "From the fund house or an app, at the end-of-day NAV"],
                ["Account needed (India)", "[[Demat account]] and trading account", "Just KYC; no demat needed"],
                ["Automatic SIP", "Possible through some brokers", "Easy, from about ₹100"],
                ["Costs", "Often the lowest expense ratios, plus brokerage and the spread", "Slightly higher expense ratio, no trading costs"],
                ["US tax", "Usually very tax-efficient", "Can occasionally pay out taxable gains"],
                ["Fractional units", "Many US brokers sell fractions", "Any amount you like"],
              ],
            },
          },
          "In India, index mutual funds are often simpler for monthly investing. In the US, broad ETFs like VOO, VTI or VXUS are the default for many investors, especially with commission-free brokers and fractional shares.",
        ],
      },
      {
        title: "How to pick and buy an ETF",
        blocks: [
          {
            steps: [
              "**Choose the index first**: broad market indices for the core of your portfolio.",
              "**Compare expense ratios** among ETFs on the same index.",
              "**Check liquidity**: daily trading volume and assets. Thinly traded ETFs can have wide spreads.",
              "**Check tracking difference**: how far its yearly return lagged the index.",
              "**Compare price with iNAV** before buying. In India, some ETFs, especially international ones, have traded at premiums of 5% or more when demand outran supply.",
              "**Use a [[limit order]]** at or near the iNAV, rather than a market order, and avoid the first and last minutes of trading when spreads are wider.",
            ],
          },
          {
            check: {
              q: "An ETF's iNAV is ₹100 but its market price is ₹106. What's happening?",
              options: ["It's a bargain", "It's trading at a 6% premium to what it holds", "The fund has gained 6% today", "It pays a 6% dividend"],
              answer: 1,
              why: "Paying ₹106 for ₹100 of assets means you lose that premium if the price returns to NAV.",
            },
          },
        ],
      },
      {
        title: "ETFs to approach with caution",
        blocks: [
          "Most ETFs are simple index trackers. Some are built for short-term traders and can behave in surprising ways.",
          {
            sort: {
              prompt: "Sensible long-term holding, or handle with care?",
              buckets: ["Sensible core holding", "Handle with care"],
              items: [
                { text: "A broad S&P 500 ETF with a 0.03% fee", bucket: 0, why: "Low cost, very diversified." },
                { text: "A 3× leveraged Nasdaq ETF", bucket: 1, why: "Resets daily; over months it can lose money even if the index ends flat." },
                { text: "A Nifty 50 ETF with high daily volume", bucket: 0, why: "Liquid and diversified." },
                { text: "A thinly traded thematic ETF trading at a 7% premium", bucket: 1, why: "You overpay, and may struggle to sell at a fair price." },
                { text: "An inverse ETF that rises when the market falls", bucket: 1, why: "Built for short-term bets, not long-term holding." },
              ],
            },
          },
          { warn: "Leveraged and inverse ETFs reset their exposure every day. Over longer periods, especially in choppy markets, their returns can differ wildly from 2× or 3× the index, often for the worse. They're tools for day traders.", title: "Leveraged ETFs" },
        ],
      },
    ],
    takeaways: [
      "ETFs are funds that trade on an exchange like shares, usually tracking an index at very low cost.",
      "Their price can drift from their NAV; compare with iNAV and use limit orders.",
      "Choose by index, expense ratio, trading volume and tracking difference.",
      "In India, index mutual funds are often easier for SIPs; in the US, broad ETFs are a common default.",
      "Avoid leveraged and inverse ETFs for long-term money.",
    ],
    sources: [
      { label: "Exchange-traded funds (Investor.gov)", url: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds-etfs" },
      { label: "ETFs explained (NSE)", url: "https://www.nseindia.com/products-services/equity-derivatives-etf" },
    ],
  },

  26: {
    intro:
      "A SIP, or systematic investment plan, means investing a fixed amount every month, whatever the market is doing. In the US it's called dollar-cost averaging. It's the simplest way to build wealth, because it turns investing into a habit and takes guessing out of the picture.",
    sections: [
      {
        title: "How a SIP works",
        blocks: [
          "You choose a fund, an amount and a date. Every month, that amount is taken from your bank account and invested at the day's NAV. When prices are high, it buys fewer units; when prices are low, it buys more.",
          { widget: "dca" },
          "Because a fixed amount buys more units when prices are low, your average cost per unit always ends up at or below the average price over the period. This is called [[dollar-cost averaging]], or rupee-cost averaging.",
        ],
      },
      {
        title: "Why SIPs work",
        blocks: [
          {
            list: [
              "**No timing needed**: nobody can reliably predict the market, and a SIP doesn't try.",
              "**Discipline**: the money is invested before you can spend it.",
              "**Small amounts**: many Indian funds accept SIPs from ₹100–₹500 a month.",
              "**Falls become opportunities**: a market drop means your SIP buys more cheaply, which is a calmer way to see a crash.",
              "**Easy to grow**: a [[step-up SIP]] raises the amount automatically each year as your income grows.",
            ],
          },
          { widget: "compound", props: { start: 0, rate: 12, years: 20 } },
          { warn: "Many people stop their SIPs when markets fall, which is exactly when they buy the most units cheaply. Stopping in a crash and restarting once prices recover means buying high and skipping the lows.", title: "The costly mistake" },
        ],
      },
      {
        title: "SIP or lump sum?",
        blocks: [
          "If you get a large amount at once, such as a bonus or inheritance, should you invest it all now or spread it out?",
          "Vanguard studied this for US, UK and Australian markets and found that investing a lump sum immediately beat spreading it over 12 months about two-thirds of the time. Markets rise more often than they fall, so money invested sooner usually has more time to grow.",
          "But the lump sum loses badly if a crash comes right after you invest, and that regret makes some people quit investing altogether. Spreading it over 6–12 months is a reasonable compromise if it helps you sleep and stay invested.",
          {
            check: {
              q: "Why does investing a lump sum straight away usually beat spreading it out?",
              options: ["Funds charge less for lump sums", "Markets rise more often than they fall, so earlier money has longer to grow", "SIPs are taxed more", "Lump sums are guaranteed"],
              answer: 1,
              why: "On average, time in the market beats waiting, though not in every case.",
            },
          },
        ],
      },
      {
        title: "Setting one up",
        blocks: [
          {
            steps: [
              "Pick the fund that suits your goal, ideally a low-cost index fund for long-term money, in the direct plan (India).",
              "Choose an amount you can keep up for years, even in a tight month.",
              "Pick a date just after payday so the money is there.",
              "Set up the mandate (autopay) with your bank.",
              "Add a yearly step-up, say 10%, so your investing grows with your income.",
              "Leave it alone. Check yearly, not daily.",
            ],
          },
          "To measure how a SIP has done, don't just compare total invested with today's value: each instalment has been invested for a different length of time. Apps use [[XIRR]], an annualised return that accounts for each instalment's timing.",
          "The SIP date makes very little difference over the long run. Don't spend energy trying to optimise it.",
        ],
      },
    ],
    takeaways: [
      "A SIP invests a fixed amount at regular intervals, buying more units when prices are low.",
      "Its strengths are discipline, automation and removing the urge to time the market.",
      "Never stop a SIP because the market fell; that's when it does its best work.",
      "A lump sum invested at once usually beats spreading it out, but spreading over 6–12 months is fine if it keeps you invested.",
      "Use XIRR to judge a SIP's return.",
    ],
    sources: [
      { label: "Dollar-cost averaging vs lump-sum investing (Vanguard)", url: "https://corporate.vanguard.com/content/dam/corp/research/pdf/cost_averaging_invest_now_or_temporarily_hold_your_cash.pdf" },
      { label: "Systematic investment plans (AMFI)", url: "https://www.amfiindia.com/investor-corner" },
    ],
  },
};
