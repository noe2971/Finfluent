// Money words in plain English. `tool`, `lesson` and `page` say where to try
// or learn the idea; `aka` lists other ways the word is written, so lessons
// and research pages can underline it and show the meaning on hover.

const RAW = [
  // ------------------------------------------------------------ everyday money
  ["APR", "Annual percentage rate: the yearly cost of borrowing, including interest and some fees. It doesn't count compounding, so the real cost of a card balance is a little higher.", { lesson: "using-credit-cards-well", aka: ["annual percentage rate"] }],
  ["APY", "Annual percentage yield: what a savings account really pays in a year once interest is compounded. Compare accounts by APY, not by the headline rate.", { lesson: "how-banks-and-interest-work", aka: ["annual percentage yield"] }],
  ["Budget", "A plan for what you'll spend and save each month. Writing it down is what makes it work.", { tool: "budget-planner", aka: ["budgets", "budgeting"] }],
  ["50/30/20 rule", "A simple budget: about 50% of take-home pay on needs, 30% on wants and 20% on saving and paying off debt.", { tool: "budget-planner", aka: ["50/30/20"] }],
  ["Zero-based budget", "A budget where every unit of income gets a job (spending, saving or debt) until nothing is left unassigned.", { lesson: "budgeting-that-actually-works", aka: ["zero-based budgeting"] }],
  ["Sinking fund", "Money you set aside a little at a time for a known future cost, like a laptop, flights home or an annual fee.", { lesson: "budgeting-that-actually-works", aka: ["sinking funds"] }],
  ["Emergency fund", "Money kept aside for surprises like a job loss or a hospital bill, usually 3 to 6 months of essential costs, somewhere safe and easy to reach.", { tool: "emergency-fund-calculator", aka: ["emergency funds"] }],
  ["Take-home pay", "What lands in your bank account after tax, retirement contributions and other deductions. Budgets start from this number, not your salary.", { lesson: "your-first-paycheck", aka: ["net pay", "in-hand salary"] }],
  ["Gross pay", "Your pay before anything is taken out. In India, offer letters often quote CTC, which is higher still.", { lesson: "your-first-paycheck", aka: ["gross salary"] }],
  ["CTC", "Cost to company: everything an Indian employer spends on you in a year, including PF, gratuity and bonuses. Your in-hand pay is noticeably lower.", { lesson: "your-first-paycheck", aka: ["cost to company"] }],
  ["Net worth", "Everything you own minus everything you owe. Tracking it over time is the simplest measure of financial progress.", { page: "/net-worth" }],
  ["Asset", "Something you own that has value, such as cash, investments or property.", { page: "/net-worth", aka: ["assets"] }],
  ["Liability", "Money you owe, such as a loan or a credit card balance.", { page: "/net-worth", aka: ["liabilities"] }],
  ["Liquidity", "How quickly you can turn something into cash without losing value. A savings account is very liquid; a house is not.", { aka: ["liquid"] }],
  ["Inflation", "The rate at which prices rise. At 6% inflation, something costing ₹100 today costs about ₹179 in 10 years.", { tool: "inflation-calculator" }],
  ["Purchasing power", "How much your money can actually buy. Inflation slowly reduces it.", { lesson: "inflation-and-real-returns" }],
  ["Real return", "Your return after inflation. An FD paying 7% when prices rise 5% gives a real return of about 2%.", { tool: "fd-calculator", aka: ["real returns"] }],
  ["Nominal return", "A return before taking inflation into account: the number on your statement.", { lesson: "inflation-and-real-returns", aka: ["nominal returns"] }],
  ["Compound interest", "Interest earned on your interest as well as your original money. Given time, it makes savings grow faster and faster.", { tool: "compound-interest-calculator", aka: ["compounding", "compounds"] }],
  ["Simple interest", "Interest paid only on the original amount, never on earlier interest.", { lesson: "the-power-of-compounding" }],
  ["Principal", "The original amount you invest or borrow, before any interest.", { lesson: "the-power-of-compounding" }],
  ["Rule of 72", "A shortcut: divide 72 by a yearly return to see roughly how many years money takes to double. At 8%, about 9 years.", { tool: "compound-interest-calculator" }],
  ["High-yield savings account", "A US savings account, usually at an online bank, paying several times the interest of a typical big-bank account. Deposits are still FDIC-insured.", { lesson: "how-banks-and-interest-work", aka: ["HYSA", "high-yield savings"] }],
  ["FDIC", "The US agency that insures bank deposits up to $250,000 per depositor, per bank, per account type.", { lesson: "how-banks-and-interest-work", aka: ["FDIC-insured"] }],
  ["DICGC", "India's deposit insurer: it covers up to ₹5 lakh per depositor in each bank, including savings, current accounts and FDs.", { lesson: "how-banks-and-interest-work" }],
  ["Fixed deposit", "Money left with a bank for a fixed time at a fixed interest rate. Safe and predictable; interest is taxed at your slab rate.", { tool: "fd-calculator", aka: ["FD", "FDs", "fixed deposits"] }],
  ["Certificate of deposit", "The US version of a fixed deposit: you lock money with a bank for a set term at a set rate.", { lesson: "fixed-deposits-and-bonds", aka: ["CD", "CDs"] }],
  ["Recurring deposit", "A bank deposit where you put in a fixed amount every month for a set term at a fixed rate.", { tool: "fd-calculator", aka: ["RD"] }],
  ["Repo rate", "The interest rate at which the Reserve Bank of India lends to banks. When it changes, loan and deposit rates usually follow.", { lesson: "interest-rates-inflation-and-the-economy" }],
  ["Federal funds rate", "The short-term interest rate the US Federal Reserve targets. It ripples through to savings rates, loans and mortgages.", { lesson: "interest-rates-inflation-and-the-economy", aka: ["fed funds rate"] }],
  ["Central bank", "The institution that manages a country's money and interest rates: the Federal Reserve in the US, the Reserve Bank of India in India.", { lesson: "interest-rates-inflation-and-the-economy", aka: ["central banks", "Federal Reserve", "RBI"] }],
  ["Recession", "A broad fall in economic activity lasting months, usually with rising unemployment and falling profits.", { lesson: "interest-rates-inflation-and-the-economy", aka: ["recessions"] }],
  ["GDP", "Gross domestic product: the total value of everything a country produces in a year. Its growth rate is the economy's headline speed.", { lesson: "interest-rates-inflation-and-the-economy" }],
  ["UPI", "Unified Payments Interface: India's instant bank-to-bank payment system. Your UPI PIN is only for sending money, never for receiving it.", { page: "/scams" }],
  ["KYC", "Know your customer: the identity check (PAN, Aadhaar, address) that banks, brokers and funds must do. It's never done through a link in a text message.", { page: "/scams" }],
  ["Phishing", "A message pretending to be from a bank, company or government to trick you into sharing passwords, OTPs or card details.", { page: "/scams" }],
  ["OTP", "One-time password: a short code sent to your phone to approve a login or payment. No real bank or agency will ever ask you to read it out.", { page: "/scams" }],
  ["Ponzi scheme", "A fraud that pays early investors with money from newer ones. It always collapses once new money slows.", { lesson: "spotting-money-scams" }],
  ["Remittance", "Money sent across borders, for example from a job in the US to family in India. Fees hide in the exchange rate as well as the stated charge.", { lesson: "money-for-international-students-in-the-us", aka: ["remittances"] }],
  ["Exchange rate", "The price of one currency in another, such as how many rupees one dollar buys.", { lesson: "money-for-international-students-in-the-us", aka: ["exchange rates"] }],

  // ------------------------------------------------------------ credit and debt
  ["Credit score", "A number that shows lenders how reliably you repay: 300 to 900 in India (CIBIL is the best known) and 300 to 850 for US FICO scores. Paying every bill on time is the biggest factor.", { lesson: "credit-scores-explained", aka: ["credit scores", "CIBIL score", "FICO score", "credit rating"] }],
  ["Credit report", "The record of your loans, cards and payments that credit scores are calculated from. You can check yours free and dispute mistakes.", { lesson: "credit-scores-explained", aka: ["credit reports", "credit history"] }],
  ["Credit utilization", "How much of your total card limit you're using. Keeping it under about 30%, and ideally under 10%, helps your score.", { lesson: "credit-scores-explained", aka: ["credit utilisation", "utilization"] }],
  ["Hard inquiry", "A check of your credit when you apply for a loan or card. Each one can dip your score slightly for a while.", { lesson: "credit-scores-explained", aka: ["hard inquiries", "hard pull"] }],
  ["Secured credit card", "A card backed by a deposit you pay upfront. It's a common way to build a credit history from nothing.", { lesson: "money-for-international-students-in-the-us", aka: ["secured card"] }],
  ["Minimum due", "The smallest payment a credit card accepts each month. Pay only this and the rest is charged interest, often around 3.5% a month in India or 20%+ a year in the US.", { tool: "debt-payoff-calculator", aka: ["minimum payment", "minimum amount due"] }],
  ["Grace period", "The days between your card statement and the due date. Pay the full balance by then and you pay no interest on purchases.", { lesson: "using-credit-cards-well" }],
  ["Statement balance", "What you owed on a card when the statement was produced. Paying this in full avoids interest.", { lesson: "using-credit-cards-well" }],
  ["EMI", "Equated monthly instalment: the fixed amount you pay each month to repay a loan with interest.", { tool: "emi-calculator", aka: ["EMIs"] }],
  ["Amortization", "Paying off a loan in regular instalments. Early payments are mostly interest; later ones are mostly principal.", { tool: "emi-calculator", aka: ["amortisation", "amortization schedule"] }],
  ["Debt avalanche", "Paying off debts by clearing the highest interest rate first. It saves the most money.", { tool: "debt-payoff-calculator", aka: ["avalanche method"] }],
  ["Debt snowball", "Paying off debts by clearing the smallest balance first. The quick wins keep many people going.", { tool: "debt-payoff-calculator", aka: ["snowball method"] }],
  ["Collateral", "Something you pledge to a lender, like a house or gold, that they can take if you don't repay.", { lesson: "good-debt-bad-debt-and-getting-out-of-it" }],
  ["Buy now, pay later", "Splitting a purchase into instalments, often interest-free if paid on time, with steep fees and credit damage if not.", { lesson: "good-debt-bad-debt-and-getting-out-of-it", aka: ["BNPL"] }],
  ["Default", "Failing to repay a loan as agreed. It badly damages your credit score for years.", { lesson: "good-debt-bad-debt-and-getting-out-of-it", aka: ["defaults"] }],

  // ------------------------------------------------------------ investing basics
  ["Stock", "Also called a share: a small piece of ownership in a company. Its price rises and falls with the company's prospects and the market's mood.", { lesson: "stock-market-basics", aka: ["stocks", "share", "shares", "equities"] }],
  ["Shareholder", "Someone who owns shares in a company, and so a slice of its profits and votes.", { lesson: "stock-market-basics", aka: ["shareholders", "stockholder", "stockholders"] }],
  ["Equity", "Ownership. A share is equity in a company, and an equity fund invests mainly in shares.", { lesson: "introduction-to-investing" }],
  ["Bond", "A loan you give to a government or company. They pay you interest and return your money on a set date. Usually steadier than shares, with lower returns.", { lesson: "fixed-deposits-and-bonds", aka: ["bonds"] }],
  ["Dividend", "A share of a company's profit paid to its shareholders, usually in cash.", { lesson: "dividends-and-total-return", aka: ["dividends"] }],
  ["Capital gains", "The profit when you sell an investment for more than you paid. How long you held it changes how it's taxed in both India and the US.", { lesson: "tax-saving-investments-in-india", aka: ["capital gain"] }],
  ["Total return", "Everything an investment earned: price change plus dividends or interest, usually assuming they're reinvested.", { lesson: "dividends-and-total-return" }],
  ["Portfolio", "All of your investments taken together.", { page: "/practice", aka: ["portfolios"] }],
  ["Diversification", "Spreading money across many investments so one bad result can't sink you. An index fund diversifies across dozens of companies in one go.", { lesson: "diversification", aka: ["diversify", "diversified"] }],
  ["Asset allocation", "How you split your money between types of investment, such as shares, bonds, gold and cash. It matters more to your long-run results than which single fund you pick.", { lesson: "asset-allocation-and-rebalancing" }],
  ["Asset class", "A family of investments that behave alike, such as shares, bonds, cash, property, gold and crypto.", { page: "/explore", aka: ["asset classes"] }],
  ["Rebalancing", "Selling some of what has grown and buying what has lagged, to bring your mix back to plan. Many people do it once a year.", { lesson: "asset-allocation-and-rebalancing", aka: ["rebalance"] }],
  ["Risk tolerance", "How much your investments can fall before you'd lose sleep or sell. It depends on your goals, your time horizon and your temperament.", { page: "/personality" }],
  ["Time horizon", "How long until you need the money. The longer it is, the more ups and downs you can ride out.", { lesson: "risk-return-and-time", aka: ["time horizons"] }],
  ["Volatility", "How much and how fast a price moves up and down. Shares are more volatile than FDs, which is the price of their higher long-run returns.", { lesson: "risk-return-and-time", aka: ["volatile"] }],
  ["Risk premium", "The extra return investors expect for taking more risk, such as shares over government bonds.", { lesson: "risk-return-and-time" }],
  ["Drawdown", "How far an investment has fallen from its last peak. A 50% drawdown needs a 100% gain to recover.", { lesson: "risk-return-and-time", aka: ["drawdowns"] }],
  ["Lump sum", "Investing a large amount in one go, rather than a fixed amount every month.", { tool: "compound-interest-calculator" }],
  ["SIP", "Systematic investment plan: investing a fixed amount every month, usually into a mutual fund. It builds the habit and averages out the price you pay.", { tool: "sip-calculator", aka: ["SIPs"] }],
  ["Dollar-cost averaging", "Investing a fixed amount on a regular schedule whatever the price, so you buy more units when prices are low. The US name for what Indian investors call a SIP.", { lesson: "sips-and-dollar-cost-averaging", aka: ["DCA", "rupee-cost averaging"] }],
  ["Step-up SIP", "A SIP whose monthly amount rises every year, often in line with your pay. Even a 10% yearly step-up makes a big difference over time.", { tool: "sip-calculator" }],
  ["CAGR", "Compound annual growth rate: the steady yearly growth that would turn a starting amount into an ending amount. It smooths out the ups and downs.", { tool: "compound-interest-calculator" }],
  ["XIRR", "A yearly return that accounts for money going in at different times, as with a SIP. It's the fair way to measure SIP returns.", { tool: "sip-calculator" }],
  ["Benchmark", "The index an investment is measured against, such as the S&P 500 or Nifty 50.", { lesson: "index-funds", aka: ["benchmarks"] }],
  ["Bull market", "A long stretch when prices rise and investors feel confident.", { lesson: "stock-market-basics", aka: ["bull markets"] }],
  ["Bear market", "A long fall in prices, usually counted as 20% or more down from a recent high. Bear markets have always ended, though some take years.", { lesson: "stock-market-basics", aka: ["bear markets"] }],
  ["Correction", "A fall of 10% to 20% from a recent high. Corrections happen every year or two on average.", { lesson: "risk-return-and-time", aka: ["market correction"] }],

  // ------------------------------------------------------------ markets
  ["Stock exchange", "A marketplace where shares are bought and sold, such as the NSE and BSE in India, or the NYSE and Nasdaq in the US.", { lesson: "stock-market-basics", aka: ["stock exchanges", "exchange", "NSE", "BSE", "NYSE", "Nasdaq"] }],
  ["Index", "A list of companies whose combined price tracks part of the market, like the S&P 500 or Nifty 50.", { lesson: "index-funds", aka: ["indices", "indexes", "market index"] }],
  ["S&P 500", "An index of about 500 of the largest US companies, weighted by size. The most widely used yardstick for the US stock market.", { lesson: "index-funds" }],
  ["Nifty 50 and Sensex", "India's two best-known stock market indices: the Nifty 50 tracks 50 large companies on the NSE, and the Sensex 30 on the BSE.", { lesson: "index-funds", aka: ["Nifty 50", "Sensex", "Nifty"] }],
  ["Market capitalisation", "A company's total value on the stock market: its share price times its number of shares. Companies are grouped into large, mid and small caps.", { lesson: "valuing-a-company", aka: ["market cap", "market capitalization", "large-cap", "mid-cap", "small-cap"] }],
  ["IPO", "Initial public offering: when a company first sells shares to the public and lists on an exchange.", { lesson: "the-complete-stock-market-course", aka: ["IPOs", "initial public offering"] }],
  ["Broker", "A firm that places your buy and sell orders on an exchange, such as Zerodha or Groww in India and Fidelity or Schwab in the US.", { lesson: "the-complete-stock-market-course", aka: ["brokers", "brokerage", "brokerage account"] }],
  ["Demat account", "An account that holds your shares and other securities electronically. You need one, plus a trading account with a broker, to buy shares in India.", { lesson: "stock-market-basics", aka: ["demat"] }],
  ["Ticker", "The short code a share trades under, like AAPL for Apple or TCS for Tata Consultancy Services.", { page: "/livestocks", aka: ["ticker symbol", "tickers"] }],
  ["Market order", "An order to buy or sell straight away at the best price available.", { lesson: "the-complete-stock-market-course", aka: ["market orders"] }],
  ["Limit order", "An order to buy or sell only at a price you set or better. It may not fill.", { lesson: "the-complete-stock-market-course", aka: ["limit orders"] }],
  ["Bid-ask spread", "The gap between the highest price buyers offer and the lowest sellers accept. A small, hidden cost every time you trade.", { lesson: "etfs-in-depth", aka: ["spread", "bid and ask"] }],
  ["Settlement", "When a trade is completed and shares and cash actually change hands: the next trading day (T+1) in both India and the US.", { lesson: "the-complete-stock-market-course", aka: ["T+1"] }],
  ["SEBI", "Securities and Exchange Board of India: the regulator for stock markets, brokers, mutual funds and investment advisers. You can check anyone's registration on its website.", { lesson: "the-complete-stock-market-course" }],
  ["SEC", "Securities and Exchange Commission: the US markets regulator. Company filings are free to read on its EDGAR site.", { lesson: "the-complete-stock-market-course", aka: ["EDGAR"] }],
  ["Short selling", "Borrowing shares to sell now, hoping to buy them back cheaper later. Losses have no ceiling if the price rises.", { lesson: "futures-and-options", aka: ["shorting", "short sellers"] }],
  ["Liquidity (trading)", "How easily a share or fund can be traded without moving its price. Large companies and popular ETFs trade easily.", { lesson: "etfs-in-depth", aka: ["trading volume", "volume"] }],
  ["Sector", "A group of companies in the same line of business, such as banks, technology or healthcare.", { lesson: "interest-rates-inflation-and-the-economy", aka: ["sectors", "industry"] }],

  // ------------------------------------------------------------ funds
  ["Mutual fund", "A pool of money from many investors, run by a professional manager who buys shares, bonds or both. You own units of the pool.", { lesson: "mutual-funds", aka: ["mutual funds"] }],
  ["Index fund", "A fund that simply copies a market index such as the Nifty 50 or S&P 500. Low fees and broad diversification make it a popular first investment.", { lesson: "index-funds", aka: ["index funds"] }],
  ["ETF", "Exchange-traded fund: a basket of investments, often tracking an index, that you buy and sell on the stock exchange like a single share.", { lesson: "etfs-in-depth", aka: ["ETFs", "exchange-traded fund", "exchange-traded funds"] }],
  ["Expense ratio", "The yearly fee a mutual fund or ETF charges, as a percentage of your money. Small differences add up over decades; direct plans cost less than regular ones.", { lesson: "etfs-in-depth", aka: ["expense ratios", "TER"] }],
  ["NAV", "Net asset value: the price of one unit of a mutual fund, worked out at the end of each business day.", { lesson: "mutual-funds" }],
  ["Active fund", "A fund whose manager picks investments to try to beat an index. Most fail to after fees over long periods.", { lesson: "mutual-funds", aka: ["active funds", "actively managed", "active management"] }],
  ["Passive fund", "A fund that copies an index instead of picking investments, which keeps costs low.", { lesson: "index-funds", aka: ["passive funds", "passive investing"] }],
  ["Direct plan", "The version of an Indian mutual fund bought straight from the fund house, without a distributor's commission, so it costs less every year.", { lesson: "mutual-funds", aka: ["direct plans", "regular plan"] }],
  ["Exit load", "A fee some mutual funds charge if you sell within a set period, often 1% within a year.", { lesson: "mutual-funds" }],
  ["Tracking error", "How far an index fund's return drifts from the index it copies. Smaller is better.", { lesson: "etfs-in-depth" }],
  ["Large-cap fund", "A fund that invests in the biggest companies. In India, the top 100 by market value count as large caps.", { lesson: "mutual-funds", aka: ["large cap", "flexi-cap", "small-cap fund"] }],
  ["Target-date fund", "A fund that shifts from shares toward bonds as a chosen retirement year approaches. Common in US 401(k) plans.", { lesson: "us-retirement-accounts", aka: ["target-date funds"] }],
  ["REIT", "Real estate investment trust: a company that owns income-producing property and pays most of its profit out to investors. A way to own property in small amounts.", { lesson: "real-estate-investing", aka: ["REITs", "InvITs"] }],

  // ------------------------------------------------------------ bonds
  ["Coupon", "The fixed interest a bond pays, as a percentage of its face value.", { lesson: "bonds-in-depth", aka: ["coupons", "coupon rate"] }],
  ["Yield", "The yearly income from an investment as a percentage of its price. For a bond, it moves opposite to the price.", { lesson: "bonds-in-depth", aka: ["yields", "bond yield"] }],
  ["Yield to maturity", "The total yearly return a bond gives if you hold it to the end, counting coupons and the gain or loss to face value.", { lesson: "bonds-in-depth", aka: ["YTM"] }],
  ["Maturity", "The date a bond or deposit ends and your money is repaid.", { lesson: "bonds-in-depth", aka: ["matures"] }],
  ["Face value", "The amount a bond repays at maturity, and the base its coupon is calculated on.", { lesson: "bonds-in-depth", aka: ["par value"] }],
  ["Duration", "How sensitive a bond's price is to interest rates. A duration of 7 means about a 7% price fall if rates rise 1 point.", { lesson: "bonds-in-depth" }],
  ["Credit risk", "The chance a borrower can't pay its interest or repay a bond. Riskier borrowers have to pay higher rates.", { lesson: "bonds-in-depth", aka: ["default risk"] }],
  ["Credit rating", "A grade from an agency like S&P, Moody's or CRISIL on how likely a bond issuer is to repay. AAA is the safest.", { lesson: "bonds-in-depth", aka: ["credit ratings", "investment grade", "junk bonds"] }],
  ["Treasury", "A bond issued by the US government. Treasury bills last up to a year, notes up to 10 years and bonds up to 30.", { lesson: "bonds-in-depth", aka: ["Treasuries", "T-bill", "T-bills", "Treasury bills"] }],
  ["Government securities", "Bonds issued by India's central or state governments. Individuals can buy them directly through RBI Retail Direct.", { lesson: "bonds-in-depth", aka: ["G-Secs", "G-Sec", "gilt"] }],
  ["Yield curve", "A chart of interest rates on government bonds from short to long terms. When short rates are above long ones, it's called inverted.", { lesson: "interest-rates-inflation-and-the-economy", aka: ["inverted yield curve"] }],
  ["TIPS", "Treasury Inflation-Protected Securities: US government bonds whose value rises with inflation.", { lesson: "bonds-in-depth" }],

  // ------------------------------------------------------------ company analysis
  ["Revenue", "All the money a company brings in from selling its products or services, before any costs. Also called sales or the top line.", { lesson: "reading-financial-statements", aka: ["sales", "top line", "turnover"] }],
  ["Net income", "Profit left after every cost, interest and tax. Also called the bottom line or earnings.", { lesson: "reading-financial-statements", aka: ["net profit", "earnings", "bottom line", "profit after tax"] }],
  ["Income statement", "The report of a company's revenue, costs and profit over a period. In India it's called the profit and loss statement.", { lesson: "reading-financial-statements", aka: ["profit and loss statement", "P&L"] }],
  ["Balance sheet", "A snapshot of what a company owns (assets), owes (liabilities) and what's left for shareholders (equity) on one date.", { lesson: "reading-financial-statements", aka: ["balance sheets"] }],
  ["Cash flow statement", "The report of cash actually coming in and going out, from operations, investing and financing.", { lesson: "reading-financial-statements", aka: ["cash flow", "cash flows"] }],
  ["Free cash flow", "Cash from running the business minus spending on equipment and buildings. Money the company could return to shareholders or reinvest.", { lesson: "reading-financial-statements", aka: ["FCF"] }],
  ["Shareholders' equity", "What would be left for shareholders if a company sold its assets and paid its debts: assets minus liabilities. Also called book value.", { lesson: "reading-financial-statements", aka: ["book value", "net assets"] }],
  ["EBITDA", "Earnings before interest, tax, depreciation and amortisation: a rough measure of profit from operations before accounting and financing choices.", { lesson: "valuing-a-company" }],
  ["Depreciation", "Spreading the cost of equipment or buildings over the years they're used, as an expense on the income statement.", { lesson: "reading-financial-statements" }],
  ["EPS", "Earnings per share: a company's yearly profit divided by its number of shares.", { lesson: "valuing-a-company", aka: ["earnings per share"] }],
  ["P/E ratio", "Price-to-earnings ratio: a share's price divided by the company's yearly profit per share. It shows how much investors pay for each rupee or dollar of profit.", { lesson: "valuing-a-company", aka: ["P/E", "PE ratio", "price-to-earnings", "price-to-earnings ratio"] }],
  ["Forward P/E", "Price divided by the profit per share analysts expect over the next year, rather than the last one.", { lesson: "valuing-a-company" }],
  ["PEG ratio", "The P/E ratio divided by the expected yearly profit growth rate. A rough way to judge whether a high P/E is backed by fast growth.", { lesson: "valuing-a-company", aka: ["PEG"] }],
  ["P/B ratio", "Price-to-book ratio: share price divided by book value per share. Often used for banks and asset-heavy companies.", { lesson: "valuing-a-company", aka: ["price-to-book", "P/B"] }],
  ["P/S ratio", "Price-to-sales ratio: market value divided by a year's revenue. Useful for young companies that don't make a profit yet.", { lesson: "valuing-a-company", aka: ["price-to-sales", "P/S"] }],
  ["EV/EBITDA", "Enterprise value (market value plus debt minus cash) divided by EBITDA. It compares companies with different amounts of debt.", { lesson: "valuing-a-company", aka: ["enterprise value"] }],
  ["Gross margin", "The share of revenue left after the direct cost of making what's sold.", { lesson: "reading-financial-statements", aka: ["gross margins", "gross profit"] }],
  ["Operating margin", "The share of revenue left after the cost of goods and the costs of running the business, before interest and tax.", { lesson: "reading-financial-statements", aka: ["operating margins", "operating profit", "operating income"] }],
  ["Net margin", "The share of revenue that ends up as profit after every cost and tax.", { lesson: "reading-financial-statements", aka: ["net margins", "profit margin", "net profit margin"] }],
  ["ROE", "Return on equity: yearly profit as a percentage of shareholders' equity. How hard the owners' money is working.", { lesson: "valuing-a-company", aka: ["return on equity"] }],
  ["ROA", "Return on assets: yearly profit as a percentage of everything the company owns.", { lesson: "valuing-a-company", aka: ["return on assets"] }],
  ["Debt-to-equity", "Total debt divided by shareholders' equity. Higher means more borrowing, which raises both risk and potential returns.", { lesson: "reading-financial-statements", aka: ["debt-to-equity ratio", "leverage ratio"] }],
  ["Current ratio", "Short-term assets divided by short-term liabilities. Below 1 can mean a company could struggle to pay its bills over the next year.", { lesson: "reading-financial-statements" }],
  ["Dividend yield", "A year's dividends as a percentage of the share price. A 2% yield pays about 2 for every 100 invested.", { lesson: "dividends-and-total-return", aka: ["dividend yields"] }],
  ["Payout ratio", "The share of profit a company pays out as dividends.", { lesson: "dividends-and-total-return", aka: ["dividend payout ratio"] }],
  ["Buyback", "When a company buys back its own shares, leaving each remaining share a slightly larger slice of the business.", { lesson: "dividends-and-total-return", aka: ["buybacks", "share buyback", "share repurchase"] }],
  ["Beta", "How much a share tends to move compared with the whole market. A beta of 1.5 has tended to rise or fall 1.5% when the market moves 1%.", { lesson: "risk-return-and-time" }],
  ["52-week range", "The lowest and highest prices over the past year. It shows where today's price sits in the recent swing.", { page: "/livestocks", aka: ["52-week high", "52-week low"] }],
  ["Earnings surprise", "How far a company's reported profit per share beat or missed what analysts expected.", { page: "/livestocks", aka: ["earnings surprises", "earnings beat", "earnings miss"] }],
  ["Analyst rating", "A recommendation such as buy, hold or sell from a research analyst at a bank or broker. Ratings are opinions, are often wrong, and analysts can have conflicts of interest.", { page: "/livestocks", aka: ["analyst ratings", "analyst recommendations", "consensus rating"] }],
  ["Intrinsic value", "What a business is really worth based on the cash it will produce, as opposed to its current market price.", { lesson: "valuing-a-company" }],
  ["Discounted cash flow", "A valuation that adds up a company's expected future cash, shrunk to today's money using a discount rate.", { lesson: "valuing-a-company", aka: ["DCF"] }],
  ["Moat", "A lasting advantage, like a brand, network or low costs, that protects a company's profits from competitors.", { lesson: "fundamental-and-technical-analysis", aka: ["economic moat", "competitive advantage"] }],
  ["Fundamental analysis", "Judging an investment by the business behind it: its sales, profits, debt, management and prospects.", { lesson: "fundamental-and-technical-analysis" }],
  ["Technical analysis", "Studying price charts and trading volume for patterns. Its record for predicting prices is weak.", { lesson: "fundamental-and-technical-analysis", aka: ["moving average", "moving averages", "chart patterns"] }],
  ["Annual report", "A company's yearly document with its audited accounts and management's account of the year. In the US, the 10-K.", { lesson: "reading-financial-statements", aka: ["10-K", "10-Q", "annual reports"] }],

  // ------------------------------------------------------------ derivatives and alternatives
  ["Derivative", "A contract whose value comes from something else, like a share, index or commodity. Futures and options are the most common.", { lesson: "futures-and-options", aka: ["derivatives", "F&O"] }],
  ["Futures", "A contract to buy or sell something at a set price on a future date. Small price moves create big gains or losses.", { lesson: "futures-and-options", aka: ["futures contract", "futures contracts"] }],
  ["Option", "A contract giving the right, but not the duty, to buy (a call) or sell (a put) at a set price before a date.", { lesson: "futures-and-options", aka: ["options", "call option", "put option", "calls", "puts"] }],
  ["Strike price", "The price at which an option lets you buy or sell.", { lesson: "futures-and-options", aka: ["strike"] }],
  ["Premium (options)", "The price paid to buy an option. The buyer can lose all of it; the seller keeps it but takes on the risk.", { lesson: "futures-and-options", aka: ["option premium"] }],
  ["Leverage", "Using borrowed money or contracts to control a bigger position than your cash. It multiplies losses as well as gains.", { lesson: "futures-and-options", aka: ["leveraged", "margin trading"] }],
  ["Margin", "Money you put up as security when trading futures or borrowing from a broker. If prices move against you, you may have to add more.", { lesson: "futures-and-options", aka: ["margin call"] }],
  ["Hedging", "Taking a position that gains when another loses, to reduce risk. Insurance is a kind of hedge.", { lesson: "futures-and-options", aka: ["hedge"] }],
  ["Cryptocurrency", "Digital money recorded on a blockchain rather than issued by a central bank. Prices swing wildly and there's no deposit insurance.", { lesson: "cryptocurrency-explained", aka: ["crypto", "Bitcoin", "Ethereum", "cryptocurrencies"] }],
  ["Blockchain", "A shared digital record of transactions that's very hard to change once written.", { lesson: "cryptocurrency-explained", aka: ["blockchains"] }],
  ["Stablecoin", "A cryptocurrency designed to hold a steady value, usually one US dollar. Only as safe as the reserves behind it.", { lesson: "cryptocurrency-explained", aka: ["stablecoins"] }],
  ["Sovereign Gold Bond", "Indian government bonds priced in gold that paid 2.5% interest a year on top. New issues have stopped, but existing ones still trade.", { lesson: "gold-as-an-investment", aka: ["SGB", "SGBs", "sovereign gold bonds"] }],
  ["Digital gold", "Small amounts of gold bought through apps and stored by a vault company. Not regulated by SEBI or the RBI.", { lesson: "gold-as-an-investment" }],
  ["Rental yield", "A year's rent as a percentage of a property's price. In big Indian cities it's often only 2% to 4%.", { lesson: "real-estate-investing" }],

  // ------------------------------------------------------------ retirement and tax: India
  ["PPF", "Public Provident Fund: a government savings scheme with a 15-year lock-in, deposits of up to ₹1.5 lakh a year and tax-free interest.", { tool: "ppf-calculator" }],
  ["EPF", "Employees' Provident Fund: Indian retirement savings where you and your employer each put in 12% of your basic pay.", { lesson: "your-first-paycheck", aka: ["PF", "provident fund"] }],
  ["NPS", "National Pension System: a government-regulated, market-linked retirement account. At 60 you can take part as a lump sum; the rest buys a monthly pension.", { tool: "retirement-calculator" }],
  ["ELSS", "Equity Linked Savings Scheme: a mutual fund that invests in shares and qualifies for tax deduction under Section 80C in the old regime. Its 3-year lock-in is the shortest of the 80C options.", { tool: "income-tax-calculator", aka: ["tax-saving fund"] }],
  ["Section 80C", "The part of India's tax law that lets you deduct up to ₹1.5 lakh a year for things like PPF, ELSS, EPF, life insurance and home-loan principal. Only in the old regime.", { tool: "income-tax-calculator", aka: ["80C"] }],
  ["Tax regime", "India's two ways to work out income tax. The new regime has lower rates and few deductions; the old one has higher rates but allows deductions like 80C and HRA.", { tool: "income-tax-calculator", aka: ["new regime", "old regime", "new tax regime", "old tax regime"] }],
  ["Standard deduction", "A flat amount you can subtract from income before tax. In India, salaried people get ₹75,000 in the new regime and ₹50,000 in the old; the US has its own, much larger, standard deduction.", { tool: "income-tax-calculator" }],
  ["Tax slab", "A band of income taxed at one rate. Only the income inside each band pays that band's rate.", { tool: "income-tax-calculator", aka: ["tax slabs", "tax bracket", "tax brackets", "marginal tax rate"] }],
  ["TDS", "Tax deducted at source: tax taken out before money reaches you, such as from your salary or FD interest.", { lesson: "your-first-paycheck" }],
  ["HRA", "House rent allowance: part of an Indian salary meant for rent, partly tax-free if you rent, in the old regime.", { lesson: "your-first-paycheck" }],
  ["Lock-in period", "The time you must stay invested before you can withdraw, such as 3 years for ELSS or 15 for PPF.", { lesson: "tax-saving-investments-in-india", aka: ["lock-in"] }],
  ["LTCG", "Long-term capital gains: profit on investments held long enough to count as long-term. In India, gains on shares and equity funds held over a year are taxed at 12.5% above ₹1.25 lakh a year.", { lesson: "tax-saving-investments-in-india", aka: ["long-term capital gains", "STCG", "short-term capital gains"] }],
  ["NRE account", "A rupee account for non-resident Indians, funded from abroad. Interest is tax-free in India and the money can be sent back out freely.", { lesson: "money-for-international-students-in-the-us", aka: ["NRO account", "NRE", "NRO"] }],

  // ------------------------------------------------------------ retirement and tax: US
  ["401(k)", "A US workplace retirement account. Money goes in from your pay before tax (or after tax for Roth 401(k)s), and many employers add a match.", { lesson: "us-retirement-accounts", aka: ["401k", "401(k)s"] }],
  ["Employer match", "Money your employer adds to your 401(k) when you contribute, such as 50 cents per dollar up to 6% of pay. Skipping it leaves free money behind.", { lesson: "us-retirement-accounts", aka: ["company match", "matching contribution"] }],
  ["IRA", "Individual retirement account: a US account you open yourself, with tax benefits for retirement saving.", { lesson: "us-retirement-accounts", aka: ["IRAs", "traditional IRA"] }],
  ["Roth", "A US account type where you pay tax on money going in, and qualified withdrawals in retirement are tax-free.", { lesson: "us-retirement-accounts", aka: ["Roth IRA", "Roth 401(k)"] }],
  ["HSA", "Health savings account: a US account for medical costs, paired with a high-deductible health plan. Money goes in tax-free, grows tax-free and comes out tax-free for medical bills.", { lesson: "us-retirement-accounts", aka: ["health savings account"] }],
  ["Vesting", "Earning full ownership of employer money or shares over time. Leave before you're vested and you lose the unvested part.", { lesson: "stock-options-rsus-and-esops", aka: ["vest", "vested", "vesting schedule", "cliff"] }],
  ["W-4", "The form you give a US employer to set how much federal tax is withheld from each paycheck.", { lesson: "your-first-paycheck" }],
  ["FICA", "US payroll taxes for Social Security (6.2%) and Medicare (1.45%). Many F-1 students are exempt during their first five calendar years in the US.", { lesson: "your-first-paycheck", aka: ["Social Security tax", "Medicare tax"] }],
  ["Withholding", "Tax your employer takes from each paycheck and sends to the government in advance of your tax return.", { lesson: "your-first-paycheck", aka: ["tax withholding", "withheld"] }],
  ["Tax return", "The yearly form where you report income and work out whether you owe more tax or get a refund. Nonresident students in the US file Form 1040-NR.", { lesson: "money-for-international-students-in-the-us", aka: ["tax returns", "1040-NR", "ITR"] }],
  ["SSN and ITIN", "US tax ID numbers. You get a Social Security number if you're allowed to work; an ITIN is for people who need to file taxes without one.", { lesson: "money-for-international-students-in-the-us", aka: ["SSN", "ITIN", "Social Security number"] }],
  ["OPT", "Optional Practical Training: work permission for F-1 students in their field, up to 12 months, plus 24 more for STEM degrees.", { lesson: "money-for-international-students-in-the-us", aka: ["STEM OPT", "F-1"] }],
  ["RSU", "Restricted stock unit: company shares promised to an employee that become theirs as they vest. Taxed as income when they vest.", { lesson: "stock-options-rsus-and-esops", aka: ["RSUs", "restricted stock units"] }],
  ["ESOP", "Employee stock option plan: the right to buy company shares at a set price after they vest. Common at startups.", { lesson: "stock-options-rsus-and-esops", aka: ["ESOPs", "stock options", "employee stock options"] }],

  // ------------------------------------------------------------ protection
  ["Health insurance", "Cover that pays hospital bills. Worth having your own policy as well as any from your employer, which ends when you leave the job.", { lesson: "insurance-basics" }],
  ["Term insurance", "Pure life cover for a set number of years: it pays your family if you die during the term, and nothing otherwise. That's why it's the cheapest way to get a large cover.", { lesson: "insurance-basics", aka: ["term life insurance", "term plan", "term life"] }],
  ["Premium", "What you pay for an insurance policy, monthly or yearly.", { lesson: "insurance-basics", aka: ["premiums"] }],
  ["Deductible", "What you pay out of pocket before insurance starts paying. A higher deductible usually means a lower premium.", { lesson: "insurance-basics", aka: ["deductibles", "copay", "co-pay"] }],
  ["Sum insured", "The most an insurance policy will pay out. For life cover, often 10 to 15 times yearly income.", { lesson: "insurance-basics", aka: ["sum assured", "cover amount"] }],
  ["ULIP", "Unit-linked insurance plan: a product mixing insurance and investment. Usually costs more than buying term cover and a mutual fund separately.", { lesson: "insurance-basics", aka: ["ULIPs", "endowment plan", "endowment plans"] }],

  // ------------------------------------------------------------ behaviour
  ["Loss aversion", "The pain of losing feels about twice as strong as the pleasure of gaining the same amount, which pushes people to sell in panics.", { lesson: "money-and-the-mind" }],
  ["FOMO", "Fear of missing out: piling into whatever has just gone up because everyone else seems to be getting rich.", { lesson: "money-and-the-mind", aka: ["fear of missing out"] }],
  ["Herd behaviour", "Doing what everyone else is doing with money, which inflates bubbles and deepens crashes.", { lesson: "money-and-the-mind", aka: ["herd mentality", "herding"] }],
  ["Confirmation bias", "Noticing only the information that supports what you already believe.", { lesson: "money-and-the-mind" }],
  ["Recency bias", "Assuming whatever happened lately will keep happening.", { lesson: "money-and-the-mind" }],
  ["Anchoring", "Fixing on a number you saw first, like the price you paid, and judging everything against it.", { lesson: "money-and-the-mind" }],
  ["Lifestyle inflation", "Spending more every time you earn more, so savings never grow. Also called lifestyle creep.", { lesson: "budgeting-that-actually-works", aka: ["lifestyle creep"] }],
  ["Bubble", "When prices rise far above what the underlying asset is worth, driven by excitement, before falling sharply.", { lesson: "money-and-the-mind", aka: ["bubbles"] }],
];

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const GLOSSARY = RAW.map(([term, definition, { aka = [], ...links } = {}]) => ({ term, slug: slugify(term), definition, aka, ...links })).sort((a, b) =>
  a.term.localeCompare(b.term)
);

/** The word people would naturally write, e.g. "Liquidity (trading)" → "Liquidity". */
const plainWord = (term) => term.replace(/ \(.*\)$/, "");

// Every way a term can be written.
const LOOKUP = new Map();
const NAMES = [];
for (const entry of GLOSSARY) {
  for (const name of [plainWord(entry.term), ...entry.aka]) {
    const key = name.toLowerCase();
    if (LOOKUP.has(key)) continue;
    LOOKUP.set(key, entry);
    NAMES.push(name);
  }
}

/** The glossary entry for a word or phrase, if there is one. */
export const glossaryEntry = (word) => LOOKUP.get(String(word || "").toLowerCase()) ?? GLOSSARY.find((g) => g.slug === word) ?? null;

// Everyday words that are only sometimes jargon ("another option", "spread
// your money"). Lessons underline these only where they're marked [[like this]].
const AMBIGUOUS = new Set(
  "option options calls puts spread exchange default defaults volume margin premium premiums yield yields index strike cliff vest vested hedge maturity matures duration correction sector sectors industry share shares principal sales earnings asset assets liability liabilities liquid equities exchange lock-in compounds budget budgets budgeting portfolio portfolios turnover top line bottom line bond yield beta coupon coupons broker brokers brokerage sector".split(" ")
);

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
// Acronyms (SEC, IRA, OPT) must match in capitals; other words in any case.
const isAcronym = (name) => /^[A-Z0-9&/().+-]+$/.test(name) && /[A-Z].*[A-Z]/.test(name);
const anyCase = (name) => escape(name).replace(/[a-z]/gi, (c) => `[${c.toLowerCase()}${c.toUpperCase()}]`);
const AUTO = NAMES.filter((n) => !AMBIGUOUS.has(n.toLowerCase())).sort((a, b) => b.length - a.length);

// Whole words only; a trailing "s" is allowed so "dividends" finds "Dividend".
export const TERM_PATTERN = new RegExp(
  `(?<![\\p{L}\\p{N}])(${AUTO.map((n) => (isAcronym(n) ? escape(n) : anyCase(n))).join("|")})(?:s|es)?(?![\\p{L}\\p{N}])`,
  "gu"
);

/** Glossary terms that appear in a piece of text, e.g. a lesson's key ideas. */
export function termsIn(text, limit = 8) {
  const found = new Map();
  for (const m of String(text).matchAll(TERM_PATTERN)) {
    const entry = glossaryEntry(m[1]);
    if (entry && !found.has(entry.slug)) found.set(entry.slug, entry);
    if (found.size >= limit) break;
  }
  return [...found.values()];
}
