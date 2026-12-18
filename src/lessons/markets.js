// Advanced lessons, part 1: how markets work, financial statements,
// valuation, analysis, dividends and bonds. Format: see src/Components/lesson/Blocks.jsx.

export default {
  10: {
    intro:
      "This is the full tour of how a stock market works: who the players are, how a company lists, what happens in the second between pressing Buy and owning a share, what it costs, and the safety nets behind it all. It covers India and the US side by side.",
    sections: [
      {
        title: "Who's who",
        blocks: [
          {
            table: {
              head: ["Role", "India", "United States"],
              rows: [
                ["Exchanges: where orders meet", "NSE, BSE", "NYSE, Nasdaq"],
                ["Regulator", "[[SEBI]]", "[[SEC]], with FINRA overseeing brokers"],
                ["Brokers: your gateway", "Zerodha, Groww, banks' broking arms and others", "Fidelity, Schwab, Robinhood and others"],
                ["Where your shares are held", "Depositories: NSDL and CDSL, in your [[demat account]]", "Held electronically through your broker and the DTCC"],
                ["Clearing: makes sure both sides pay", "Clearing corporations such as NSE Clearing", "National Securities Clearing Corporation"],
              ],
            },
          },
          "Big investors move markets most: mutual funds, pension funds, insurers and, in India, foreign portfolio investors (FPIs) whose buying and selling often drives short-term swings. Individual investors trade alongside all of them on the same exchanges.",
        ],
      },
      {
        title: "How a company lists: the IPO",
        blocks: [
          "In the **primary market**, a company sells new shares to raise money. In the **secondary market**, investors trade existing shares with each other; the company doesn't get any of that money.",
          {
            steps: [
              "The company hires investment banks and files an offer document: a draft red herring prospectus with SEBI in India, an S-1 with the SEC in the US.",
              "The regulator reviews it; investors can read every risk the company discloses.",
              "A price band is set (India) or the bankers gauge demand on a roadshow (US).",
              "Investors bid. In India, retail investors apply through their bank or broker using UPI; if the issue is oversubscribed, retail shares are allotted by lottery.",
              "Shares are allotted and listed on the exchange, and trading begins.",
            ],
          },
          { warn: "IPOs are often priced when market mood is hot, and first-day “listing gains” get the headlines. Many IPOs trade below their issue price a year or two later. Read the prospectus, especially the risk factors and how the money will be used.", title: "IPO hype" },
          {
            sort: {
              prompt: "Primary market or secondary market?",
              buckets: ["Primary market", "Secondary market"],
              items: [
                { text: "Applying for shares in a company's IPO", bucket: 0, why: "You buy new shares from the company." },
                { text: "Buying 10 shares of a listed bank through your broker", bucket: 1, why: "You buy from another investor." },
                { text: "A company raising money through a follow-on offer of new shares", bucket: 0, why: "New shares, money goes to the company." },
                { text: "Selling your shares after a price rise", bucket: 1, why: "A trade between investors." },
              ],
            },
          },
        ],
      },
      {
        title: "What happens when you press Buy",
        blocks: [
          "Every listed share has an order book: a live list of buy orders (bids) and sell orders (asks). A trade happens when a buyer's price meets a seller's. The gap between the best bid and the best ask is the [[bid-ask spread]].",
          {
            table: {
              head: ["Order type", "What it does", "Use it when"],
              rows: [
                ["[[Market order]]", "Buys or sells immediately at the best available price", "The share trades heavily and the spread is tiny"],
                ["[[Limit order]]", "Buys or sells only at your price or better", "Almost always, especially for smaller companies and ETFs"],
                ["Stop-loss", "Becomes an order to sell if the price falls to a trigger level", "To cap a loss on a trading position"],
              ],
            },
          },
          "After the trade, [[settlement]] happens: the shares move to your account and the money to the seller. Both India (since 2023) and the US (since May 2024) settle most share trades one business day later, known as T+1.",
          { h: "Market hours" },
          "NSE and BSE trade from 9:15 am to 3:30 pm India time; NYSE and Nasdaq from 9:30 am to 4:00 pm New York time, with extra pre-market and after-hours sessions that have thinner trading.",
        ],
      },
      {
        title: "Indices, sizes and corporate actions",
        blocks: [
          "Most indices weight companies by free-float [[market cap]]: the value of shares actually available to trade, excluding shares locked with founders or governments. Market cap is share price × number of shares, so a company with 10 crore shares at ₹200 is worth ₹2,000 crore.",
          "In India, SEBI defines company size by rank: the 100 biggest listed companies are large-cap, 101st to 250th mid-cap, and the rest small-cap. US definitions are looser, often by dollar size.",
          {
            cards: [
              { front: "Stock split", back: "One share becomes several cheaper ones (say 1 into 5). Your total value doesn't change." },
              { front: "Bonus issue", back: "India: free extra shares to existing holders (say 1 for every 1 held). The price adjusts down; value doesn't change." },
              { front: "Rights issue", back: "Existing shareholders get the right to buy new shares, usually at a discount." },
              { front: "Buyback", back: "The company buys back its own shares, returning cash and reducing the share count." },
              { front: "Circuit breaker", back: "A halt in trading when an index or share moves too far in a day, giving everyone time to pause." },
              { front: "Short selling", back: "Selling borrowed shares, hoping to buy them back cheaper later. Losses have no ceiling." },
            ],
          },
        ],
      },
      {
        title: "What trading costs, and what protects you",
        blocks: [
          {
            table: {
              head: ["", "India", "United States"],
              rows: [
                ["Brokerage", "Often zero for delivery trades at discount brokers; a flat fee or % elsewhere", "Usually $0 for shares and ETFs"],
                ["Taxes and charges", "Securities transaction tax (STT), exchange charges, SEBI fee, stamp duty, GST, and a demat charge when you sell", "Tiny SEC and FINRA fees on sales"],
                ["Hidden cost", "The bid-ask spread", "The bid-ask spread"],
                ["If your broker fails", "Your shares sit in your own demat account at the depository; exchanges also keep investor protection funds", "SIPC covers up to $500,000 per customer (including $250,000 cash) if a broker fails"],
                ["Complaints", "SEBI's SCORES portal", "SEC and FINRA"],
              ],
            },
          },
          "Neither India's protections nor SIPC cover investment losses. They protect you if a broker loses or misuses your assets, not if your shares fall.",
          {
            check: {
              q: "A company has 10 crore shares priced at ₹200. What is its market capitalisation?",
              options: ["₹200 crore", "₹2,000 crore", "₹20 crore", "₹10 crore"],
              answer: 1,
              why: "10 crore shares × ₹200 = ₹2,000 crore.",
            },
          },
        ],
      },
    ],
    takeaways: [
      "Exchanges match orders, brokers give you access, depositories hold your shares, and SEBI and the SEC regulate it all.",
      "IPOs happen in the primary market; everyday trading is the secondary market.",
      "Prefer limit orders; trades settle T+1 in both India and the US.",
      "Market cap = price × shares. SEBI ranks the top 100 as large-cap, 101–250 mid-cap.",
      "Investor protections cover broker failure, not market losses.",
    ],
    sources: [
      { label: "Introduction to stock markets (Zerodha Varsity)", url: "https://zerodha.com/varsity/module/introduction-to-stock-markets/" },
      { label: "How stock markets work (Investor.gov)", url: "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work" },
      { label: "SEBI investor education", url: "https://investor.sebi.gov.in/" },
    ],
  },

  23: {
    intro:
      "Every listed company publishes three financial statements: the income statement, the balance sheet and the cash flow statement. Together they tell you whether a business makes money, what it owns and owes, and whether real cash is coming in. You don't need to be an accountant to read them; you need to know which few lines matter.",
    sections: [
      {
        title: "Where to find them",
        blocks: [
          "In India, companies publish quarterly results and an [[annual report]] on their websites and on the NSE and BSE sites. In the US, they file a 10-K every year and a 10-Q every quarter with the SEC, free on its EDGAR database. Finfluent's stock research pages show the key figures for US companies.",
          {
            cards: [
              { front: "Income statement", back: "Revenue, costs and profit over a period: is the business profitable?" },
              { front: "Balance sheet", back: "What the company owns and owes on one date: is it financially strong?" },
              { front: "Cash flow statement", back: "Actual cash in and out over a period: are profits turning into cash?" },
            ],
          },
        ],
      },
      {
        title: "The income statement",
        blocks: [
          "The [[income statement]] (or profit and loss statement) starts at the top line, revenue, and subtracts costs until it reaches the bottom line, net profit.",
          {
            table: {
              head: ["Line", "Amount (₹ crore)", "What it tells you"],
              rows: [
                ["[[Revenue]] (sales)", "1,000", "Money earned from customers"],
                ["Cost of goods sold", "−600", "Direct costs of making or buying what's sold"],
                ["[[Gross margin|Gross profit]]", "400", "Gross margin of 40%"],
                ["Operating expenses", "−250", "Salaries, rent, marketing, R&D, [[depreciation]]"],
                ["[[Operating margin|Operating profit]] (EBIT)", "150", "Operating margin of 15%: profit from the core business"],
                ["Interest", "−20", "Cost of the company's debt"],
                ["Tax", "−30", "Income tax"],
                ["[[Net income|Net profit]]", "100", "Net margin of 10%"],
                ["[[EPS]] (net profit ÷ 50 crore shares)", "₹2", "Profit per share"],
              ],
            },
          },
          "Margins tell you more than raw profit. A rising gross margin can mean pricing power; a falling one can mean competition or rising costs. Compare margins with the same company's past and with its competitors.",
          {
            check: {
              q: "A company's revenue is $500 million and its net income is $40 million. What is its net margin?",
              options: ["4%", "8%", "12.5%", "40%"],
              answer: 1,
              why: "40 ÷ 500 = 8%.",
            },
          },
        ],
      },
      {
        title: "The balance sheet",
        blocks: [
          "The [[balance sheet]] is a snapshot on one date. It always balances: **assets = liabilities + shareholders' equity**. What a company owns was paid for either with borrowed money or with owners' money.",
          {
            table: {
              head: ["Assets (what it owns)", "Liabilities and equity (how it's funded)"],
              rows: [
                ["Cash and investments", "Short-term debts and bills to suppliers"],
                ["Money owed by customers (receivables)", "Long-term borrowings"],
                ["Inventory", "Other obligations"],
                ["Factories, equipment, property", "[[Shareholders' equity]]: owners' money plus retained profits"],
                ["Intangibles: brands, patents, goodwill", ""],
              ],
            },
          },
          "Key checks: [[debt-to-equity]] (how much the company relies on borrowing), the [[current ratio]] (short-term assets ÷ short-term liabilities; below 1 can signal strain), and [[ROE]] (net profit ÷ shareholders' equity: how well it uses owners' money).",
        ],
      },
      {
        title: "The cash flow statement",
        blocks: [
          "Profit isn't cash. A company can report profits while customers haven't paid yet, or while it spends heavily on new factories. The [[cash flow statement]] shows where cash actually came from and went.",
          {
            list: [
              "**Operating cash flow**: cash from the core business. Over time it should track net profit.",
              "**Investing cash flow**: spending on equipment and acquisitions (usually negative for a growing company).",
              "**Financing cash flow**: borrowing, repaying debt, issuing shares, paying dividends and buybacks.",
            ],
          },
          "**[[Free cash flow]]** = operating cash flow − capital spending. It's the cash left over that could be paid to shareholders, and many investors consider it the truest measure of a company's earnings power.",
          {
            sort: {
              prompt: "Which statement would show this?",
              buckets: ["Income statement", "Balance sheet", "Cash flow statement"],
              items: [
                { text: "Total revenue for the year", bucket: 0, why: "Revenue over a period is on the income statement." },
                { text: "How much debt the company has today", bucket: 1, why: "Debt owed on a date is on the balance sheet." },
                { text: "Cash spent building a new factory", bucket: 2, why: "Capital spending is in investing cash flow." },
                { text: "Earnings per share", bucket: 0, why: "EPS is at the bottom of the income statement." },
                { text: "Cash in the bank at year end", bucket: 1, why: "A balance on a date." },
                { text: "Dividends paid to shareholders", bucket: 2, why: "Part of financing cash flow." },
              ],
            },
          },
        ],
      },
      {
        title: "Red flags",
        blocks: [
          {
            list: [
              "Profits rising year after year while operating cash flow stays flat or falls.",
              "Receivables (money customers owe) growing much faster than sales.",
              "Repeated “one-off” or “exceptional” charges that keep appearing.",
              "Debt rising quickly with no matching growth in profit.",
              "An auditor resigning, or a qualified audit opinion.",
              "In India, large pledging of shares by promoters, or big related-party transactions.",
            ],
          },
          { tip: "Read a company's statements for at least five years, not one. Trends tell you far more than any single year.", title: "Look at trends" },
        ],
      },
    ],
    takeaways: [
      "The income statement shows profit, the balance sheet shows what's owned and owed, the cash flow statement shows real cash.",
      "Margins (gross, operating, net) reveal more than raw profit; compare with history and peers.",
      "Assets = liabilities + equity. Watch debt-to-equity, the current ratio and ROE.",
      "Free cash flow (operating cash flow minus capital spending) is a key test of earnings quality.",
      "Profits that never turn into cash are a warning sign.",
    ],
    sources: [
      { label: "Beginner's guide to financial statements (SEC)", url: "https://www.sec.gov/reportspubs/investor-publications/investorpubsbegfinstmtguidehtm.html" },
      { label: "Fundamental analysis module (Zerodha Varsity)", url: "https://zerodha.com/varsity/module/fundamental-analysis/" },
      { label: "EDGAR company filings (SEC)", url: "https://www.sec.gov/edgar/search/" },
    ],
  },

  24: {
    intro:
      "A great company can be a terrible investment if you pay too much for it, and an ordinary one can be a good investment at the right price. Valuation is about the gap between a share's price and what the business is worth. This lesson covers the common yardsticks, the idea behind discounted cash flow, and the traps.",
    sections: [
      {
        title: "Price is not value",
        blocks: [
          "A share's price is what the market will pay today. Its [[intrinsic value]] is what the business is worth based on the cash it will produce in future. Nobody knows that number exactly, which is why investors use several approaches and look for a margin of safety: buying well below their estimate of value, in case they're wrong.",
          "The market price already reflects what most investors expect. To do well by valuing companies yourself, you need to be right where the crowd is wrong, which is hard.",
        ],
      },
      {
        title: "The common yardsticks",
        blocks: [
          {
            table: {
              head: ["Measure", "Formula", "Best for", "Watch out"],
              rows: [
                ["[[P/E ratio]]", "Price ÷ earnings per share", "Profitable, stable companies", "Earnings can be one-off or manipulated"],
                ["[[Forward P/E]]", "Price ÷ next year's expected EPS", "Growing companies", "Relies on forecasts"],
                ["[[PEG ratio]]", "P/E ÷ expected growth rate", "Comparing growth companies", "Growth forecasts are often wrong"],
                ["[[P/B ratio]]", "Price ÷ book value per share", "Banks, insurers, asset-heavy firms", "Less useful for tech and brands"],
                ["[[P/S ratio]]", "Market cap ÷ revenue", "Young companies with no profit yet", "Ignores whether sales are profitable"],
                ["[[EV/EBITDA]]", "Enterprise value ÷ EBITDA", "Comparing companies with different debt levels", "EBITDA ignores capital spending"],
                ["[[Dividend yield]]", "Dividend per share ÷ price", "Mature, income-paying firms", "High yields can signal trouble"],
              ],
            },
          },
          { widget: "pe" },
          "A P/E of 25 means you're paying ₹25 for every ₹1 of yearly profit. Its inverse, the earnings yield (1 ÷ 25 = 4%), lets you compare with bond yields: if safe bonds pay 7%, a 4% earnings yield needs strong growth to be worth it.",
          { h: "Enterprise value" },
          "Market cap only counts shareholders. **Enterprise value** = market cap + debt − cash: roughly what it would cost to buy the whole business, debts included. That's why EV/EBITDA is fairer when comparing a debt-free company with a heavily indebted one.",
        ],
      },
      {
        title: "Compared with what?",
        blocks: [
          "A multiple means nothing on its own. Compare it three ways:",
          {
            list: [
              "**With the company's own history**: is it cheaper or dearer than its usual range?",
              "**With its peers**: banks with banks, software with software. Different industries naturally trade on different multiples.",
              "**With the market**: the S&P 500's long-run average P/E is roughly 15–17, and the Nifty 50's has typically been around 20, though both have spent long stretches above and below.",
            ],
          },
          "A high P/E isn't automatically expensive: a company growing profits 25% a year can deserve one. A low P/E isn't automatically cheap: the market may expect profits to shrink. That second case is called a **value trap**.",
          {
            check: {
              q: "Two banks: Bank A trades at a P/B of 1.0, Bank B at 3.5. What's the most sensible conclusion?",
              options: ["A is definitely the better buy", "The market expects B to earn much higher returns on its equity, so check whether that's justified", "B is definitely overpriced", "P/B doesn't apply to banks"],
              answer: 1,
              why: "Multiples reflect expectations. A higher P/B is justified only if the bank earns a higher ROE, sustainably.",
            },
          },
        ],
      },
      {
        title: "Discounted cash flow",
        blocks: [
          "[[Discounted cash flow|DCF]] is the theory behind all the multiples: a business is worth all the cash it will ever produce, adjusted for the fact that money in future is worth less than money today.",
          {
            steps: [
              "Forecast the company's free cash flow for, say, the next 5–10 years.",
              "Estimate a value for all the years after that (the terminal value).",
              "Discount each year's cash back to today, using a rate that reflects risk (often 8–12% for shares).",
              "Add them up, subtract debt, add cash, and divide by the number of shares.",
            ],
          },
          {
            example: {
              title: "How sensitive a DCF is",
              lines: [
                "A company produces ₹100 crore of free cash flow, expected to grow 5% a year forever.",
                "Using a 10% discount rate: value ≈ 100 × 1.05 ÷ (0.10 − 0.05) = ₹2,100 crore.",
                "At 9%: ₹2,625 crore. At 11%: ₹1,750 crore.",
              ],
              result: "A one-point change in one assumption moves the value by 17–25%. Treat any DCF as a range, not a precise answer.",
            },
          },
          { tip: "Finfluent's stock research pages show P/E, P/B, P/S, EV/EBITDA and more for US companies, each with a plain-English explanation.", title: "Practise on real companies" },
        ],
      },
    ],
    takeaways: [
      "Price is what you pay; value is what the business's future cash is worth. Aim for a margin of safety.",
      "Use the right yardstick: P/E for profitable firms, P/B for banks, P/S for unprofitable growers, EV/EBITDA across debt levels.",
      "Compare multiples with the company's history, its peers and the market.",
      "High multiples can be justified by growth; low ones can be value traps.",
      "DCF is the theory behind all of it, and very sensitive to assumptions.",
    ],
    sources: [
      { label: "Valuation (Aswath Damodaran, NYU Stern)", url: "https://pages.stern.nyu.edu/~adamodar/" },
      { label: "Fundamental analysis module (Zerodha Varsity)", url: "https://zerodha.com/varsity/module/fundamental-analysis/" },
    ],
  },

  35: {
    intro:
      "There are two broad ways people study shares. Fundamental analysis asks what a business is worth. Technical analysis studies price charts to guess where the price goes next. Knowing what each can and can't do protects you from courses and tipsters that overpromise.",
    sections: [
      {
        title: "Fundamental analysis",
        blocks: [
          "[[Fundamental analysis]] studies the business itself, then asks whether the share price is reasonable.",
          {
            steps: [
              "**Understand the business**: how does it make money, who are its customers, and what could disrupt it?",
              "**Study the industry**: growing or shrinking, how competitive, how regulated?",
              "**Look for a moat**: what stops competitors taking its profits?",
              "**Judge management**: track record, honesty, how they use spare cash.",
              "**Read the numbers**: growth, margins, debt, return on equity and cash flow over 5–10 years.",
              "**Value it**: compare multiples and estimate a range of fair value.",
            ],
          },
        ],
      },
      {
        title: "Moats: what protects profits",
        blocks: [
          "Warren Buffett popularised the idea of an economic [[moat]]: a durable advantage that protects a company's profits from competitors, like a moat around a castle.",
          {
            cards: [
              { front: "Network effects", back: "The product gets more valuable as more people use it, like payment networks or marketplaces." },
              { front: "Switching costs", back: "It's painful or expensive for customers to leave, like core banking or business software." },
              { front: "Intangible assets", back: "Brands, patents and licences competitors can't copy." },
              { front: "Cost advantage", back: "It can produce more cheaply than rivals, through scale or a unique process." },
              { front: "Efficient scale", back: "A market only big enough for one or two players, like an airport or a pipeline." },
            ],
          },
          "Moats can erode. Technology changes, regulation shifts and management can squander an advantage. Ask whether the moat is getting wider or narrower.",
          { h: "Management and governance" },
          "Good signs: honest communication, sensible use of cash, and owners who hold a meaningful stake. Warning signs: frequent changes of auditor, large related-party deals, aggressive accounting, and (in India) promoters pledging a large share of their holdings as loan collateral.",
        ],
      },
      {
        title: "Technical analysis",
        blocks: [
          "[[Technical analysis]] ignores the business and studies price and trading volume, assuming that patterns in investor behaviour repeat.",
          {
            table: {
              head: ["Tool", "What it shows"],
              rows: [
                ["Trend lines", "Whether prices are making higher highs (uptrend) or lower lows (downtrend)"],
                ["Moving averages (50-day, 200-day)", "The average price over a period, smoothing out noise; crossovers are read as signals"],
                ["Support and resistance", "Price levels where buying or selling has tended to appear before"],
                ["Volume", "How many shares changed hands; big moves on high volume are taken more seriously"],
                ["RSI, MACD and other indicators", "Formulas that try to show momentum or whether a move is stretched"],
                ["Candlestick patterns", "Each day's open, high, low and close drawn as a “candle”, read for patterns"],
              ],
            },
          },
          { warn: "SEBI found that about 7 in 10 individual intraday traders in India lost money in 2022–23, and about 9 in 10 lost in futures and options. Courses selling chart “strategies” rarely show their own audited results.", title: "What the evidence says" },
        ],
      },
      {
        title: "Which approach should you use?",
        blocks: [
          "Markets are competitive: thousands of professionals with better data and faster computers analyse the same charts and statements. That makes beating the market consistently very hard, whichever method you use. This is the core idea behind the efficient market hypothesis.",
          "For long-term investors, fundamental thinking is far more useful: it helps you understand what you own and stay calm when prices swing. Technical analysis is mostly used for short-term trading, where costs and taxes eat into returns.",
          {
            sort: {
              prompt: "Fundamental or technical analysis?",
              buckets: ["Fundamental", "Technical"],
              items: [
                { text: "Reading five years of cash flow statements", bucket: 0, why: "Studying the business's finances." },
                { text: "Buying because the price crossed above its 200-day moving average", bucket: 1, why: "A price-pattern signal." },
                { text: "Asking whether customers would switch to a rival", bucket: 0, why: "Assessing the moat." },
                { text: "Watching for a “head and shoulders” chart pattern", bucket: 1, why: "A chart pattern." },
                { text: "Comparing P/E with competitors", bucket: 0, why: "Valuation." },
              ],
            },
          },
          {
            check: {
              q: "What does a company's “moat” refer to?",
              options: ["Its cash pile", "A lasting advantage that protects its profits from competitors", "Its share price trend", "Its dividend policy"],
              answer: 1,
              why: "Moats such as network effects, switching costs and brands keep competitors at bay.",
            },
          },
        ],
      },
    ],
    takeaways: [
      "Fundamental analysis studies the business, its moat, management, numbers and valuation.",
      "Moats come from network effects, switching costs, intangible assets, cost advantages and efficient scale.",
      "Technical analysis studies price and volume patterns, mostly for short-term trading.",
      "Most individual short-term traders lose money after costs; beating the market consistently is hard.",
      "For long-term investors, understanding the business beats reading charts.",
    ],
    sources: [
      { label: "Fundamental analysis (Zerodha Varsity)", url: "https://zerodha.com/varsity/module/fundamental-analysis/" },
      { label: "Study on intraday traders (SEBI)", url: "https://www.sebi.gov.in/reports-and-statistics/research.html" },
      { label: "Economic moats (Morningstar)", url: "https://www.morningstar.com/stocks/what-is-moat" },
    ],
  },

  37: {
    intro:
      "Dividends are the part of a company's profits paid out to shareholders in cash. They feel like free money, but they aren't: the share price drops by about the same amount when a dividend is paid. What matters is total return, the price change plus dividends, and over the long run dividends have been a big part of it.",
    sections: [
      {
        title: "How dividends work",
        blocks: [
          "When a company makes a profit, it can keep it to grow the business, pay off debt, buy back shares, or pay a [[dividend]]. Mature, steady businesses tend to pay more; fast-growing ones often pay little or nothing.",
          {
            table: {
              head: ["Date", "What happens"],
              rows: [
                ["Declaration date", "The company announces the dividend and its dates."],
                ["Ex-dividend date", "Buy before this date to get the dividend. On this day the share price usually drops by about the dividend amount."],
                ["Record date", "The company checks who its shareholders are. With T+1 settlement, this is the same day as the ex-date in India and the US."],
                ["Payment date", "Cash lands in your bank or brokerage account."],
              ],
            },
          },
          {
            cards: [
              { front: "Dividend per share", back: "The cash paid for each share you own." },
              { front: "Dividend yield", back: "Yearly dividend ÷ share price. ₹20 on a ₹500 share = 4%." },
              { front: "Payout ratio", back: "Dividends ÷ net profit. 40% means the company pays out 40% of profit and keeps 60%." },
              { front: "Buyback", back: "The company buys its own shares instead of paying a dividend, raising each remaining share's slice of profits." },
            ],
          },
        ],
      },
      {
        title: "Total return",
        blocks: [
          "[[Total return]] = price change + dividends. Ignoring dividends understates how much shares have really earned. Over the long run, reinvested dividends have made up roughly a third of the S&P 500's total return.",
          {
            example: {
              title: "Price return versus total return",
              lines: ["You buy a share at ₹500. A year later it's ₹540, and you received ₹15 in dividends.", "Price return: 40 ÷ 500 = 8%.", "Total return: (40 + 15) ÷ 500 = 11%."],
              result: "Reinvested every year, that 3-point difference compounds into a large gap over decades.",
            },
          },
          "This is why indices come in two versions: a price index and a total return index (TRI), which assumes dividends are reinvested. In India, SEBI requires mutual funds to compare themselves with the TRI version, so dividends can't flatter a fund's record.",
          { widget: "compound", props: { monthly: 0, rate: 11, years: 25 } },
        ],
      },
      {
        title: "Dividend traps",
        blocks: [
          "A very high dividend yield can be a warning, not a bargain. The yield rises when the price falls, and prices often fall because investors expect the dividend to be cut.",
          {
            sort: {
              prompt: "Healthy dividend or possible trap?",
              buckets: ["Looks healthy", "Possible trap"],
              items: [
                { text: "3% yield, 40% payout ratio, profits growing", bucket: 0, why: "Room to keep paying and grow the dividend." },
                { text: "12% yield after the share price halved", bucket: 1, why: "The market expects trouble; a cut may follow." },
                { text: "Payout ratio of 130% for three years", bucket: 1, why: "Paying out more than it earns isn't sustainable." },
                { text: "Dividend raised steadily for 20 years with rising cash flow", bucket: 0, why: "A long record backed by cash." },
                { text: "Borrowing money to keep paying the dividend", bucket: 1, why: "Debt-funded dividends can't last." },
              ],
            },
          },
          { warn: "In Indian mutual funds, the IDCW (income distribution) option pays out part of your own investment, and it's taxed at your slab rate. For long-term goals, the growth option is usually better: returns stay invested and you choose when to sell.", title: "Mutual fund “dividends”" },
        ],
      },
      {
        title: "How dividends are taxed",
        blocks: [
          {
            table: {
              head: ["", "India", "United States"],
              rows: [
                ["For residents", "Added to your income and taxed at your slab rate. Companies deduct 10% TDS if they pay you more than ₹10,000 in a year.", "“Qualified” dividends are taxed at 0%, 15% or 20%; others as ordinary income."],
                ["For foreign investors", "Withholding applies, often reduced by tax treaties.", "30% is withheld for nonresidents, reduced to 25% for residents of India under the treaty if you file Form W-8BEN."],
              ],
            },
          },
          "Because dividends are taxed every year, while gains are only taxed when you sell, investors in high tax brackets often prefer companies that grow or buy back shares instead.",
          {
            check: {
              q: "A share costs $80 and pays $2.40 in dividends a year. What's its dividend yield?",
              options: ["2.4%", "3%", "8%", "30%"],
              answer: 1,
              why: "2.40 ÷ 80 = 3%.",
            },
          },
        ],
      },
    ],
    takeaways: [
      "A dividend is cash from profits; buy before the ex-dividend date to receive it.",
      "The share price drops by about the dividend, so judge investments by total return.",
      "Reinvested dividends have made up roughly a third of the S&P 500's long-run return.",
      "Very high yields and payout ratios over 100% are warning signs.",
      "India taxes dividends at your slab rate; the US withholds 25% for Indian residents with a W-8BEN.",
    ],
    sources: [
      { label: "Dividends (Investor.gov)", url: "https://www.investor.gov/introduction-investing/investing-basics/glossary/dividend" },
      { label: "Total return indices (NSE Indices)", url: "https://www.niftyindices.com/" },
    ],
  },

  32: {
    intro:
      "Bonds look simple: lend money, collect interest, get it back. But bond prices move every day, and a bond fund can fall 10–20% in a bad year. Understanding yield, duration and credit quality explains why, and helps you pick the right bonds for each goal.",
    sections: [
      {
        title: "Yield is what you actually earn",
        blocks: [
          "A bond's [[coupon]] is fixed, but its price changes. So investors look at [[yield]]: the return based on today's price.",
          {
            table: {
              head: ["Measure", "Means", "Example: ₹1,000 bond, 7% coupon, bought at ₹950"],
              rows: [
                ["Coupon rate", "Interest as % of face value", "7% = ₹70 a year"],
                ["Current yield", "Yearly interest ÷ today's price", "70 ÷ 950 = 7.4%"],
                ["[[Yield to maturity]]", "Total return if held to the end, including the gain from ₹950 back to ₹1,000", "Higher still, depending on years left"],
              ],
            },
          },
          "When people say “bond yields rose”, they mean prices fell. The two always move in opposite directions.",
          { widget: "bondprice" },
        ],
      },
      {
        title: "Duration: how sensitive a bond is",
        blocks: [
          "[[Duration]] measures how much a bond's price changes when interest rates move. A useful rule: **for every 1 percentage point rise in rates, a bond's price falls by about its duration in percent**.",
          {
            example: {
              title: "Duration at work",
              lines: ["A bond fund has a duration of 7 years.", "Interest rates rise by 1 percentage point."],
              result: "The fund's value falls by about 7%. If rates fall 1 point, it rises by about 7%.",
            },
          },
          "Longer bonds have longer duration. In 2022, as US rates rose sharply, long-term Treasury funds fell around 30%, while short-term bond funds fell only a few percent.",
          { tip: "Match a bond fund's duration to when you need the money. For money needed in 2 years, choose funds with a duration under about 2 years; then rate changes can't hurt you much.", title: "Match duration to your goal" },
        ],
      },
      {
        title: "Credit quality",
        blocks: [
          "[[Credit risk]] is the chance the borrower doesn't pay. Rating agencies grade bonds: CRISIL, ICRA and CARE in India; S&P, Moody's and Fitch globally.",
          {
            table: {
              head: ["Rating", "Meaning"],
              rows: [
                ["AAA", "Highest quality; very low risk of default"],
                ["AA, A", "High to upper-medium quality"],
                ["BBB", "Lowest [[credit rating|investment grade]]"],
                ["BB and below", "“High yield” or “junk”: higher interest, meaningfully higher default risk"],
                ["D", "In default"],
              ],
            },
          },
          "Lower-rated bonds pay a higher yield, the credit spread, to compensate for that risk. That extra yield can vanish fast if the company stumbles.",
          { warn: "In 2020, Franklin Templeton shut six Indian debt funds that held lower-rated bonds, freezing investors' money for months. The same year, Yes Bank's AT1 bonds, sold to many retail investors as “safe like an FD”, were written off. Higher yield always means higher risk.", title: "When “safe” wasn't" },
        ],
      },
      {
        title: "Types of bonds and the yield curve",
        blocks: [
          {
            table: {
              head: ["Type", "Notes"],
              rows: [
                ["Treasury bills", "Short-term government debt (up to a year), sold at a discount"],
                ["[[Government securities|Government bonds]]", "G-Secs and state loans (India), Treasury notes and bonds (US)"],
                ["Corporate bonds", "Issued by companies; yield depends on credit quality"],
                ["Inflation-linked bonds", "[[TIPS]] in the US adjust with inflation"],
                ["Floating-rate bonds", "Coupons reset with interest rates, so prices move little"],
                ["Tax-free bonds (India)", "Older issues from public-sector firms; interest is tax-free"],
              ],
            },
          },
          { h: "The yield curve" },
          "The [[yield curve]] plots yields for bonds of different lengths. Normally, longer bonds pay more, because you're locking money away for longer. When short-term yields rise above long-term ones, the curve is “inverted”. In the US, inversions have come before most recessions since the 1970s, though the timing has varied a lot.",
          {
            check: {
              q: "Your bond fund has a duration of 5 years. Rates rise by 2 percentage points. Roughly what happens to its value?",
              options: ["Rises 10%", "Falls about 10%", "Falls about 2%", "No change"],
              answer: 1,
              why: "About duration × rate change: 5 × 2 = a 10% fall.",
            },
          },
        ],
      },
    ],
    takeaways: [
      "Yield is the return at today's price; yields and prices always move in opposite directions.",
      "Duration ≈ the % price change for a 1-point rate move. Match it to when you need the money.",
      "Lower credit ratings pay more because they're riskier; AAA is highest quality, below BBB is junk.",
      "Higher yield is never free: AT1 bonds and credit-risk funds have caused real losses.",
      "An inverted yield curve has often come before US recessions.",
    ],
    sources: [
      { label: "Bonds (Investor.gov)", url: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds" },
      { label: "Debt mutual funds (AMFI)", url: "https://www.amfiindia.com/investor-corner" },
      { label: "RBI Retail Direct", url: "https://rbiretaildirect.org.in/" },
    ],
  },
};
