// Beginner lessons, part 3: scams, and first steps into investing.
// Format: see src/Components/lesson/Blocks.jsx.

export default {
  19: {
    intro:
      "Scammers don't need to hack anything when they can persuade you to hand over a code, click a link or send the money yourself. Almost every scam uses the same few tricks, and once you can name them, you'll spot most scams within seconds.",
    sections: [
      {
        title: "The tricks every scam uses",
        blocks: [
          "Whether it arrives by call, SMS, email, WhatsApp or a dating app, nearly every scam leans on the same pressure points.",
          {
            table: {
              head: ["Trick", "What it sounds like"],
              rows: [
                ["Urgency", "“Your account will be blocked in 2 hours.” “Pay now or the police will come.”"],
                ["Authority", "Someone claiming to be from your bank, the police, the CBI, the IRS, USCIS or your university."],
                ["Secrecy", "“Don't tell your family, this is a confidential investigation.”"],
                ["Greed", "“Guaranteed 5% a week.” “Exclusive pre-IPO shares.” “You've won a prize.”"],
                ["Odd payment methods", "Gift cards, crypto, wire transfers, UPI to a personal account, or cash pickup."],
                ["A request for codes", "Your [[OTP]], UPI PIN, card CVV, password or a screen-sharing app."],
              ],
            },
          },
          { tip: "If a message makes you feel scared, rushed or excited, stop. Hang up, close the chat, and contact the organisation yourself using a number from its official website or the back of your card.", title: "The one rule" },
        ],
      },
      {
        title: "Common scams in India",
        blocks: [
          {
            list: [
              "**“Digital arrest”**: callers posing as police, CBI, customs or courier staff say you're linked to a crime and keep you on a video call until you pay. There is no such thing as a digital arrest; real police never demand money over a video call.",
              "**UPI collect requests**: you're told you'll “receive” money and asked to enter your UPI PIN. You only ever enter your PIN to pay, never to receive.",
              "**Fake KYC updates**: an SMS says your bank account or SIM will be blocked unless you update [[KYC]] through a link.",
              "**Investment groups**: WhatsApp or Telegram groups share “tips” and move you to a fake trading app that shows big profits you can never withdraw.",
              "**Task and job scams**: you're paid small amounts to like videos or review hotels, then asked to “invest” to unlock bigger tasks.",
              "**Fake customer-care numbers** found through search results or social media.",
            ],
          },
          "Before investing through anyone, check they're registered with [[SEBI]] on its website. SEBI-registered brokers and fund houses won't ask you to send money to a personal bank account or UPI ID.",
        ],
      },
      {
        title: "Common scams in the US",
        blocks: [
          {
            list: [
              "**Government impersonation**: calls claiming to be the IRS, Social Security or immigration officials, saying you owe money or your visa is in trouble. International students are frequent targets. Government agencies don't demand payment by gift card, crypto or wire.",
              "**Fake job and cheque scams**: a “job” sends you a cheque, asks you to deposit it and send part back. The cheque bounces days later and you owe the bank.",
              "**Rental scams**: a cheap listing, a landlord who's “abroad”, and a deposit requested before you've seen the place.",
              "**Romance and “pig-butchering” scams**: a new online friend slowly introduces a crypto investment platform that shows fake gains.",
              "**Payment app scams**: Zelle and similar payments are like cash. Once sent, they're very hard to get back.",
            ],
          },
          { warn: "No real employer pays you before you start and then asks you to send money back. No real landlord rents a home without letting you see it or meet them first.", title: "Two simple tests" },
        ],
      },
      {
        title: "Spot the red flags",
        blocks: [
          {
            sort: {
              prompt: "Scam, or probably safe?",
              buckets: ["Scam", "Probably safe"],
              items: [
                { text: "A caller from “your bank” asks you to read out the OTP they just sent", bucket: 0, why: "Banks never ask for OTPs. Sharing one hands over your account." },
                { text: "Your bank's app shows a notification about a statement being ready", bucket: 1, why: "Expected, in the official app, and asks for nothing." },
                { text: "A WhatsApp group promises 3% returns a week through a special app", bucket: 0, why: "Guaranteed high returns are the classic sign of fraud." },
                { text: "“Enter your UPI PIN to receive ₹5,000 cashback”", bucket: 0, why: "You never need a PIN to receive money." },
                { text: "An email from your university's official domain about fee deadlines, with no link to pay", bucket: 1, why: "No urgency to pay through a link; you can check on the official portal." },
                { text: "A caller says your visa will be cancelled unless you buy gift cards", bucket: 0, why: "No government agency takes payment in gift cards." },
                { text: "A landlord asks for a deposit before showing you the flat because they're overseas", bucket: 0, why: "A classic rental scam." },
              ],
            },
          },
          {
            cards: [
              { front: "Phishing", back: "Messages or sites pretending to be someone you trust, to steal passwords, card details or OTPs." },
              { front: "Ponzi scheme", back: "Pays old investors with new investors' money, not real profits. Collapses when new money slows." },
              { front: "Pump and dump", back: "Groups hype a small stock to push its price up, then sell to the people they lured in." },
              { front: "OTP", back: "One-time password. Whoever has it can approve a payment or login as you. Never share it with anyone." },
            ],
          },
        ],
      },
      {
        title: "If it happens to you",
        blocks: [
          "Speed matters most. Money can sometimes be frozen if it's reported within hours.",
          {
            steps: [
              "Call your bank or card issuer immediately to block cards, UPI or transfers.",
              "In India, call the national cybercrime helpline on **1930** and file a complaint at cybercrime.gov.in. In the US, report to your bank, then ReportFraud.ftc.gov, and for online fraud the FBI's IC3.gov.",
              "Change passwords for email, banking and anything that used the same password; turn on two-factor authentication.",
              "Keep evidence: screenshots, numbers, transaction IDs.",
              "Watch out for “recovery” scams: people who promise to get your money back for a fee are usually scammers too.",
            ],
          },
          "Being scammed isn't a sign of stupidity. Scammers are professionals who target busy, stressed or trusting moments. Reporting helps stop them reaching the next person.",
          { tip: "Practise on Finfluent's Spot the Scam game: real-looking messages, and you decide which are fakes.", title: "Train your eye" },
        ],
      },
    ],
    takeaways: [
      "Urgency, authority, secrecy, greed and unusual payment methods are the signs of a scam.",
      "Never share an OTP, UPI PIN, CVV or password, and never enter a PIN to receive money.",
      "Government agencies, banks and employers don't demand payment by gift card, crypto or to personal accounts.",
      "Check that investment platforms and advisers are registered with SEBI or the SEC.",
      "If scammed, call your bank and report immediately (1930 in India; ReportFraud.ftc.gov in the US).",
    ],
    sources: [
      { label: "National Cyber Crime Reporting Portal (India)", url: "https://cybercrime.gov.in/" },
      { label: "How to avoid a scam (US FTC)", url: "https://consumer.ftc.gov/articles/how-avoid-scam" },
      { label: "Investor alerts (SEBI)", url: "https://investor.sebi.gov.in/" },
    ],
  },

  0: {
    intro:
      "Investing means using money today to buy something you expect to be worth more later, like a slice of a business, a loan that pays interest, or property. It's how ordinary people's savings outgrow inflation over the long run, and it's far less complicated than the jargon makes it sound.",
    sections: [
      {
        title: "Saving and investing do different jobs",
        blocks: [
          "Saving keeps money safe for things you'll need soon. Investing puts money to work for goals years away, accepting ups and downs along the way. You need both.",
          {
            table: {
              head: ["", "Saving", "Investing"],
              rows: [
                ["For", "Emergencies and goals under about 3 years away", "Goals 5+ years away, like retirement"],
                ["Where", "Savings accounts, FDs, high-yield savings", "Shares, bonds and funds that hold them"],
                ["Risk", "Very low: your balance doesn't fall", "Prices go up and down, sometimes sharply"],
                ["Long-run return", "Roughly in line with inflation", "Shares have historically beaten inflation by several percent a year"],
              ],
            },
          },
          {
            sort: {
              prompt: "Should this money be saved or invested?",
              buckets: ["Save", "Invest"],
              items: [
                { text: "Your emergency fund", bucket: 0, why: "It must be safe and ready at short notice." },
                { text: "Retirement 30 years away", bucket: 1, why: "Decades of time to ride out market falls." },
                { text: "Next semester's fees", bucket: 0, why: "Needed within months." },
                { text: "A child's university fund, 15 years away", bucket: 1, why: "A long horizon suits investing." },
              ],
            },
          },
        ],
      },
      {
        title: "Why leaving money idle costs you",
        blocks: [
          "[[Inflation]] slowly shrinks cash. If prices rise 6% a year, ₹100 kept as cash buys only about ₹56 of today's goods after ten years.",
          "Investing fights back with [[compounding]]: returns earn returns of their own. ₹10,000 growing at 10% a year becomes about ₹25,900 in 10 years and about ₹67,300 in 20.",
          { widget: "compound", props: { rate: 10, years: 20 } },
          {
            check: {
              q: "₹10,000 grows 10% a year with returns reinvested. Roughly what is it worth after 10 years?",
              options: ["₹11,000", "₹20,000", "₹26,000", "₹1,00,000"],
              answer: 2,
              why: "10,000 × 1.1¹⁰ ≈ ₹25,900. Simple interest would give only ₹20,000.",
            },
          },
        ],
      },
      {
        title: "Risk and return travel together",
        blocks: [
          "Investments that can grow faster also swing more. There's no investment that's high-return, safe and instantly available all at once; you always give up at least one.",
          {
            table: {
              head: ["Investment", "Risk", "Long-run return (rough)"],
              rows: [
                ["Savings account, FD", "Very low", "About inflation"],
                ["Government bonds", "Low", "A little above inflation"],
                ["Index funds (shares)", "Medium to high in any one year, lower over decades", "About 10% a year in the US since 1926; about 12% for the Nifty 50 since 1999"],
                ["Single company shares", "High", "Anything from losing everything to many times your money"],
                ["Crypto, F&O", "Very high", "No reliable average"],
              ],
              caption: "Past returns don't guarantee future ones. See Explore investments for the full comparison.",
            },
          },
          "Time is what makes risk manageable. In any single year, US shares have lost money roughly one year in four. Over 20-year periods, they have historically come out ahead every time. That's why investing is for long-term money only.",
          { warn: "Anyone promising high returns with no risk is either mistaken or lying. “Guaranteed” returns well above FD rates are the clearest sign of a scam.", title: "No free lunch" },
        ],
      },
      {
        title: "How to take your first step",
        blocks: [
          {
            steps: [
              "Build an emergency fund of 3–6 months of essential costs.",
              "Pay off expensive debt like credit card balances; no investment reliably beats 30–40% interest.",
              "Complete [[KYC]] (India) and open an investment account: a mutual fund app or broker in India, a brokerage account or your workplace retirement plan in the US.",
              "Start with a low-cost, diversified [[index fund]], through a monthly [[SIP]] or automatic investment, even with ₹500 or $50.",
              "Increase the amount when your income rises, and leave it alone through the ups and downs.",
            ],
          },
          { tip: "You don't need to pick stocks, time the market or watch it daily. A simple index fund, bought every month for decades, has beaten most professional fund managers.", title: "Simple beats clever" },
        ],
      },
    ],
    takeaways: [
      "Save for the short term and emergencies; invest for goals five or more years away.",
      "Inflation erodes idle cash; compounding grows invested money, and time is its strongest ingredient.",
      "Higher potential return always comes with more risk. “Guaranteed high returns” is a red flag.",
      "Start with an emergency fund and no expensive debt, then a small monthly investment in a low-cost index fund.",
    ],
    sources: [
      { label: "Introduction to investing (Investor.gov)", url: "https://www.investor.gov/introduction-investing" },
      { label: "Basics of investing (SEBI investor education)", url: "https://investor.sebi.gov.in/" },
    ],
  },

  1: {
    intro:
      "The stock market is just a place where people buy and sell small pieces of companies. Behind the flashing numbers is something simple: when you own a share, you own a slice of a real business, and your slice grows or shrinks with it.",
    sections: [
      {
        title: "What a share is",
        blocks: [
          "A company is divided into millions or billions of equal pieces called [[shares]]. Owning a share makes you a part-owner, or [[shareholder]], with a claim on the company's future profits.",
          {
            example: {
              title: "Your slice of a company",
              lines: ["A company has 10 crore shares.", "You buy 100 shares."],
              result: "You own 100 ÷ 10,00,00,000 = 0.000001% of the business, and its profits, assets and future.",
            },
          },
          "Shareholders make money in two ways: the share price rising (a [[capital gains|capital gain]] when you sell) and [[dividends]], which are parts of the company's profit paid out to shareholders. Some companies pay dividends; many fast-growing ones reinvest their profits instead.",
        ],
      },
      {
        title: "Why companies sell shares, and where they trade",
        blocks: [
          "Companies sell shares to raise money to grow, without taking a loan. The first time a company sells shares to the public is called an [[IPO]] (initial public offering). After that, investors trade the shares with each other on a [[stock exchange]].",
          {
            table: {
              head: ["", "India", "United States"],
              rows: [
                ["Main exchanges", "National Stock Exchange (NSE) and BSE (formerly Bombay Stock Exchange)", "New York Stock Exchange (NYSE) and Nasdaq"],
                ["Regulator", "[[SEBI]]", "[[SEC]]"],
                ["Main indices", "Nifty 50 and Sensex", "S&P 500, Dow Jones, Nasdaq Composite"],
                ["What you need", "A [[demat account]] and trading account with a broker", "A brokerage account"],
              ],
            },
          },
          "You never buy directly from the exchange. You place an order through a [[broker]], which sends it to the exchange to be matched with a seller.",
        ],
      },
      {
        title: "Why prices move",
        blocks: [
          "In the short run, a share price moves with supply and demand: more buyers than sellers pushes it up. Over the long run, it follows the company's profits. Investors are always trying to price in what they expect the business to earn in future.",
          {
            list: [
              "**Company news**: results, new products, a change of boss, a scandal.",
              "**The economy**: interest rates, inflation, growth or recession.",
              "**Industry changes**: new competitors, regulation or technology.",
              "**Mood**: fear and greed can push prices far from what businesses are worth for months or even years.",
            ],
          },
          {
            sort: {
              prompt: "Would this news usually push a company's share price up or down?",
              buckets: ["Up", "Down"],
              items: [
                { text: "Profits came in much higher than expected", bucket: 0, why: "Higher profits raise what the business is worth." },
                { text: "The company's biggest product is recalled", bucket: 1, why: "Lost sales and costs to fix it." },
                { text: "It wins a large long-term contract", bucket: 0, why: "Future revenue becomes more certain." },
                { text: "A fraud investigation is announced", bucket: 1, why: "Investors fear losses and lose trust." },
                { text: "Interest rates rise sharply across the economy", bucket: 1, why: "Borrowing costs more and future profits are worth less today." },
              ],
            },
          },
          "The total value of all a company's shares is its [[market cap]]: share price × number of shares. A company with 10 crore shares at ₹200 is worth ₹2,000 crore.",
        ],
      },
      {
        title: "Bull markets, bear markets and risk",
        blocks: [
          "A [[bull market]] is a long period of rising prices. A [[bear market]] is a fall of 20% or more from a peak. Both are normal: markets have always had both, and nobody can reliably predict when one turns into the other.",
          "One company can fail, but a whole market of companies has historically grown with the economy. That's why most people are better off owning many companies at once through an index fund than betting on a few.",
          {
            cards: [
              { front: "Share (stock)", back: "A slice of ownership in a company." },
              { front: "Dividend", back: "Part of a company's profit paid out to shareholders, usually in cash." },
              { front: "IPO", back: "Initial public offering: when a company first sells shares to the public and lists on an exchange." },
              { front: "Market cap", back: "Share price × number of shares: the market's price tag for the whole company." },
              { front: "Bear market", back: "A fall of 20% or more from a recent high." },
              { front: "Demat account", back: "An account that holds your shares electronically in India." },
            ],
          },
          {
            check: {
              q: "Which of these is an Indian stock exchange?",
              options: ["Nasdaq", "NSE", "SEBI", "RBI"],
              answer: 1,
              why: "The National Stock Exchange (NSE) is India's largest. SEBI regulates markets and the RBI is the central bank.",
            },
          },
        ],
      },
    ],
    takeaways: [
      "A share is a slice of ownership in a business; you profit from price rises and dividends.",
      "Companies raise money through IPOs; afterwards shares trade between investors on exchanges, through a broker.",
      "Short-term prices follow supply, demand and mood; long-term prices follow profits.",
      "Market cap = share price × number of shares.",
      "Falls of 20% or more happen regularly; owning many companies spreads the risk.",
    ],
    sources: [
      { label: "Stocks (Investor.gov)", url: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks" },
      { label: "Introduction to stock markets (Zerodha Varsity)", url: "https://zerodha.com/varsity/module/introduction-to-stock-markets/" },
    ],
  },

  2: {
    intro:
      "Fixed deposits and bonds are how you earn a steady, predictable return by lending your money: to a bank, a government or a company. They won't make you rich, but they're the stable foundation that lets the rest of your money take risks.",
    sections: [
      {
        title: "Fixed deposits and CDs",
        blocks: [
          "A [[fixed deposit]] (FD) locks your money with a bank for a fixed period, from 7 days to 10 years, at a fixed interest rate. The US equivalent is a [[certificate of deposit]] (CD).",
          {
            list: [
              "**Choose cumulative or payout**: cumulative FDs reinvest interest so it compounds; payout FDs send interest monthly or quarterly.",
              "**Breaking early** usually costs a penalty, often 0.5–1% off the rate in India.",
              "**Senior citizens** usually get 0.25–0.5% extra in India.",
              "**Recurring deposits** let you add a fixed amount monthly.",
              "**Safety**: deposits are insured up to ₹5 lakh per depositor per bank by [[DICGC]], or $250,000 by the [[FDIC]] in the US.",
              "**Tax**: interest is taxed at your slab rate, and banks deduct TDS once interest passes ₹50,000 a year.",
            ],
          },
          { tip: "Instead of one big FD, split it across several maturities (1, 2 and 3 years) and roll each over as it matures. Some money is always becoming available, and you don't bet everything on today's rate. This is called laddering.", title: "Ladder your deposits" },
          { widget: "compound", props: { monthly: 0, rate: 7, years: 5 } },
        ],
      },
      {
        title: "What a bond is",
        blocks: [
          "When you buy a [[bond]], you lend money to the issuer, a government or a company. In return it pays you regular interest (the [[coupon]]) and gives back the original amount (the [[face value]]) on a set date (the [[maturity]]).",
          {
            example: {
              title: "A 5-year government bond",
              lines: ["Face value: ₹1,000. Coupon: 7% a year. Maturity: 5 years.", "Each year you receive ₹70 in interest.", "After 5 years you get your ₹1,000 back."],
              result: "Total received: ₹350 interest + ₹1,000 principal.",
            },
          },
          {
            table: {
              head: ["Type", "Issuer", "Risk"],
              rows: [
                ["[[Government securities|G-Secs]], [[Treasury|Treasuries]]", "The Indian or US government", "Very low chance of default"],
                ["State development loans, municipal bonds", "States and cities", "Low"],
                ["Corporate bonds", "Companies", "Depends on the company's strength; higher rates for weaker firms"],
                ["Debt mutual funds, bond ETFs", "A fund holding many bonds", "Spread across issuers; varies by fund type"],
              ],
            },
          },
          "You can buy Indian government bonds directly through RBI Retail Direct, and US Treasuries through TreasuryDirect.gov. Most people use debt funds or bond ETFs instead, which hold many bonds at once.",
        ],
      },
      {
        title: "Why bond prices move with interest rates",
        blocks: [
          "Bonds can be bought and sold before they mature, and their prices change. The main reason is interest rates. If new bonds start paying more, older bonds paying less become less attractive, so their price falls until their effective [[yield]] matches the new rate. When rates fall, existing bonds rise in price.",
          { widget: "bondprice" },
          {
            check: {
              q: "Interest rates rise. What usually happens to the price of bonds you already hold?",
              options: ["It rises", "It falls", "It stays the same", "The bond is cancelled"],
              answer: 1,
              why: "Newer bonds pay more, so older bonds with lower coupons sell for less.",
            },
          },
          "If you hold a bond to maturity, these price swings don't matter: you still get every coupon and your face value back, unless the issuer defaults. They matter if you sell early, and they're why bond funds can fall in value when rates rise, as many did in 2022.",
        ],
      },
      {
        title: "What you give up for safety",
        blocks: [
          "FDs and high-quality bonds are lower risk than shares because their payments are fixed and lenders get paid before shareholders if a company fails. The trade-offs:",
          {
            list: [
              "**Lower long-run returns**: often only a little above inflation after tax.",
              "**Inflation risk**: fixed payments buy less as prices rise.",
              "**Interest-rate risk**: bond prices fall when rates rise (if you sell early).",
              "**Credit risk**: a company may fail to pay. Higher rates usually mean higher risk.",
              "**Lock-ins and penalties** on early withdrawal.",
            ],
          },
          {
            cards: [
              { front: "Coupon", back: "The fixed interest a bond pays, as a percentage of its face value." },
              { front: "Face value", back: "The amount the issuer repays when the bond matures, often ₹1,000 or $1,000." },
              { front: "Yield", back: "The return you actually earn on a bond at today's price." },
              { front: "Maturity", back: "The date the bond ends and you get your face value back." },
            ],
          },
        ],
      },
    ],
    takeaways: [
      "FDs and CDs lock money at a fixed rate; deposits are insured up to ₹5 lakh per bank in India and $250,000 in the US.",
      "A bond is a loan to a government or company that pays a fixed coupon and returns the face value at maturity.",
      "Bond prices move opposite to interest rates; holding to maturity avoids the price swings.",
      "Lower risk comes with lower long-run returns, plus inflation, rate and credit risk.",
    ],
    sources: [
      { label: "RBI Retail Direct (government bonds)", url: "https://rbiretaildirect.org.in/" },
      { label: "Bonds (Investor.gov)", url: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds" },
      { label: "TreasuryDirect", url: "https://www.treasurydirect.gov/" },
    ],
  },

  3: {
    intro:
      "An index fund buys every company in a market index, so you own the whole market in one go. It's cheap, simple and has quietly beaten most professional fund managers over long periods. For most people, it's the best place to start investing, and to stay.",
    sections: [
      {
        title: "What an index is",
        blocks: [
          "A market [[index]] is a list of companies that represents part of the market, with a single number tracking their combined value.",
          {
            table: {
              head: ["Index", "What it holds"],
              rows: [
                ["Nifty 50", "50 of the largest companies on India's NSE"],
                ["Sensex", "30 large companies on the BSE"],
                ["Nifty Next 50", "The next 50 largest Indian companies"],
                ["[[S&P 500]]", "About 500 large US companies"],
                ["Total US market", "Nearly every listed US company, around 3,500+"],
                ["MSCI World / FTSE All-World", "Thousands of companies across many countries"],
              ],
            },
          },
          "Most indices are weighted by [[market cap]]: bigger companies make up a bigger share. In the S&P 500, the largest ten companies make up over a third of the index.",
        ],
      },
      {
        title: "How an index fund works",
        blocks: [
          "An [[index fund]] simply buys the shares in an index, in the same proportions. There's no team of analysts trying to pick winners, so costs are tiny. When a company enters or leaves the index, the fund follows.",
          "Index funds come in two forms: index mutual funds (bought from the fund house, often by SIP, at the day's [[NAV]]) and index [[ETF|ETFs]] (traded on an exchange like a share, through a broker).",
          { h: "Passive versus active" },
          "An [[active fund]] pays managers to pick shares and try to beat the market. That costs more, and most don't succeed for long. S&P's SPIVA reports find that about 9 in 10 US large-company funds trailed the S&P 500 over 15 years, and most Indian large-cap funds have trailed their index over ten years.",
          "The first index fund for ordinary investors was launched by Vanguard's founder John Bogle in 1976. It was mocked at first; today index funds hold trillions of dollars.",
          {
            check: {
              q: "Why do index funds usually charge lower fees than active funds?",
              options: ["They're run by the government", "No team is paid to pick stocks", "They only hold small companies", "They don't pay any tax"],
              answer: 1,
              why: "Copying an index needs very little research, so the fund's running costs are low.",
            },
          },
        ],
      },
      {
        title: "Why low fees matter so much",
        blocks: [
          "Every fund charges a yearly fee, the [[expense ratio]], taken quietly from the fund's value. Index funds often charge 0.05–0.3% a year; active funds often charge 0.5–2%. The difference sounds small but compounds over decades.",
          { widget: "fees" },
          {
            example: {
              title: "One percentage point over 30 years",
              lines: ["₹1 lakh grows at 10% a year for 30 years: about ₹17.4 lakh.", "The same ₹1 lakh at 9% a year: about ₹13.3 lakh."],
              result: "A 1% yearly difference in costs leaves you with about a quarter less.",
            },
          },
        ],
      },
      {
        title: "Choosing an index fund",
        blocks: [
          {
            steps: [
              "**Pick the index**: a broad one like the Nifty 50, S&P 500 or a total-market or world index. Narrow sector indices are riskier.",
              "**Compare expense ratios**: for the same index, lower is better. In India, choose the **direct plan**.",
              "**Check tracking error**: how closely the fund matches its index. Smaller is better.",
              "**For ETFs, check trading volume**: some Indian ETFs trade thinly, so you may pay more than they're worth.",
              "**Automate it**: a monthly SIP or automatic investment, then leave it alone.",
            ],
          },
          {
            warn: "An index fund falls with the market. In 2008 the S&P 500 fell 37% and the Nifty 50 fell 52%. It doesn't protect you from crashes; it means you're never left behind when the market recovers.",
            title: "What index funds can't do",
          },
          {
            sort: {
              prompt: "Point in an index fund's favour, or a reason for caution?",
              buckets: ["In its favour", "Be careful"],
              items: [
                { text: "Expense ratio of 0.1% a year", bucket: 0, why: "Very low costs leave more of the return for you." },
                { text: "Tracks only one small sector", bucket: 1, why: "Narrow indices are concentrated and riskier." },
                { text: "Owns hundreds of companies", bucket: 0, why: "Wide diversification." },
                { text: "Very low daily trading volume (ETF)", bucket: 1, why: "You may pay a premium or struggle to sell at a fair price." },
                { text: "Tiny tracking error", bucket: 0, why: "It does its job of matching the index." },
              ],
            },
          },
        ],
      },
    ],
    takeaways: [
      "An index fund owns every company in an index, like the Nifty 50 or S&P 500, in one purchase.",
      "With no stock pickers to pay, fees are very low, and most active funds fail to beat the index over long periods.",
      "A 1% yearly fee difference can cost about a quarter of your wealth over 30 years.",
      "Choose a broad index, the lowest-cost direct plan or ETF, and check tracking error.",
      "Index funds still fall in crashes; they're for long-term money.",
    ],
    sources: [
      { label: "SPIVA scorecards (S&P Dow Jones Indices)", url: "https://www.spglobal.com/spdji/en/research-insights/spiva/" },
      { label: "Index funds (Investor.gov)", url: "https://www.investor.gov/introduction-investing/investing-basics/glossary/index-fund" },
      { label: "Passive funds explained (AMFI)", url: "https://www.amfiindia.com/investor-corner" },
    ],
  },
};
