// Money words in plain English. `tool` and `lesson` are slugs to link to.

const RAW = [
  ["Asset allocation", "How you split your money between types of investment, such as shares, bonds, gold and cash. It matters more to your long-run results than which single fund you pick.", { lesson: "diversification" }],
  ["Bear market", "A long fall in prices, usually counted as 20% or more down from a recent high. Bear markets have always ended, though some take years.", { lesson: "stock-market-basics" }],
  ["Bond", "A loan you give to a government or company. They pay you interest and return your money on a set date. Usually steadier than shares, with lower returns.", { lesson: "fixed-deposits-and-bonds" }],
  ["Budget", "A plan for what you'll spend and save each month. Writing it down is what makes it work.", { tool: "budget-planner" }],
  ["Bull market", "A long stretch when prices rise and investors feel confident.", { lesson: "stock-market-basics" }],
  ["CAGR", "Compound annual growth rate: the steady yearly growth that would turn a starting amount into an ending amount. It smooths out the ups and downs.", { tool: "compound-interest-calculator" }],
  ["Capital gains", "The profit when you sell an investment for more than you paid. In India, shares and equity funds held for over a year count as long-term and are taxed at a lower rate than short-term gains."],
  ["Compound interest", "Interest earned on your interest as well as your original money. Given time, it makes savings grow faster and faster.", { tool: "compound-interest-calculator" }],
  ["Credit score", "A number, 300 to 900 in India (CIBIL is the best known), that shows lenders how reliably you repay. Paying every bill on time is the biggest factor; 750 or more is usually seen as good."],
  ["Demat account", "An account that holds your shares and other securities electronically. You need one, plus a trading account with a broker, to buy shares in India.", { lesson: "stock-market-basics" }],
  ["Diversification", "Spreading money across many investments so one bad result can't sink you. An index fund diversifies across dozens of companies in one go.", { lesson: "diversification" }],
  ["Dividend", "A share of a company's profit paid to its shareholders, usually in cash.", { lesson: "stock-market-basics" }],
  ["ELSS", "Equity Linked Savings Scheme: a mutual fund that invests in shares and qualifies for tax deduction under Section 80C in the old regime. Its 3-year lock-in is the shortest of the 80C options.", { tool: "income-tax-calculator" }],
  ["EMI", "Equated monthly instalment: the fixed amount you pay each month to repay a loan with interest.", { tool: "emi-calculator" }],
  ["Emergency fund", "Money kept aside for surprises like a job loss or a hospital bill, usually 3 to 6 months of essential costs, somewhere safe and easy to reach.", { tool: "emergency-fund-calculator" }],
  ["Equity", "Ownership. A share is equity in a company, and an equity fund invests mainly in shares.", { lesson: "introduction-to-investing" }],
  ["ETF", "Exchange-traded fund: a basket of investments, often tracking an index, that you buy and sell on the stock exchange like a single share.", { lesson: "index-funds" }],
  ["Expense ratio", "The yearly fee a mutual fund or ETF charges, as a percentage of your money. Small differences add up over decades; direct plans cost less than regular ones.", { lesson: "mutual-funds" }],
  ["Fixed deposit", "Money left with a bank for a fixed time at a fixed interest rate. Safe and predictable; interest is taxed at your slab rate.", { tool: "fd-calculator" }],
  ["Health insurance", "Cover that pays hospital bills. Worth having your own policy as well as any from your employer, which ends when you leave the job."],
  ["Index fund", "A fund that simply copies a market index such as the Nifty 50 or S&P 500. Low fees and broad diversification make it a popular first investment.", { lesson: "index-funds" }],
  ["Inflation", "The rate at which prices rise. At 6% inflation, something costing ₹100 today costs about ₹179 in 10 years.", { tool: "inflation-calculator" }],
  ["KYC", "Know your customer: the identity check (PAN, Aadhaar, address) that banks, brokers and funds must do. It's never done through a link in a text message.", { page: "/scams" }],
  ["Liquidity", "How quickly you can turn something into cash without losing value. A savings account is very liquid; a house is not."],
  ["Lump sum", "Investing a large amount in one go, rather than a fixed amount every month.", { tool: "compound-interest-calculator" }],
  ["Market capitalisation", "A company's total value on the stock market: its share price times its number of shares. Companies are grouped into large, mid and small caps.", { lesson: "stock-market-basics" }],
  ["Minimum due", "The smallest payment a credit card accepts each month. Pay only this and the rest is charged interest, often around 3.5% a month, which is over 40% a year.", { tool: "debt-payoff-calculator" }],
  ["Mutual fund", "A pool of money from many investors, run by a professional manager who buys shares, bonds or both. You own units of the pool.", { lesson: "mutual-funds" }],
  ["NAV", "Net asset value: the price of one unit of a mutual fund, worked out at the end of each business day.", { lesson: "mutual-funds" }],
  ["Net worth", "Everything you own minus everything you owe. Tracking it over time is the simplest measure of financial progress.", { page: "/net-worth" }],
  ["Nifty 50 and Sensex", "India's two best-known stock market indices: the Nifty 50 tracks 50 large companies on the NSE, and the Sensex 30 on the BSE.", { lesson: "index-funds" }],
  ["NPS", "National Pension System: a government-regulated, market-linked retirement account. At 60 you can take part as a lump sum; the rest buys a monthly pension.", { tool: "retirement-calculator" }],
  ["P/E ratio", "Price-to-earnings ratio: a share's price divided by the company's yearly profit per share. It shows how much investors pay for each rupee of profit.", { lesson: "stock-market-basics" }],
  ["Portfolio", "All of your investments taken together.", { page: "/practice" }],
  ["PPF", "Public Provident Fund: a government savings scheme with a 15-year lock-in, deposits of up to ₹1.5 lakh a year and tax-free interest.", { tool: "ppf-calculator" }],
  ["Real return", "Your return after inflation. An FD paying 7% when prices rise 5% gives a real return of about 2%.", { tool: "fd-calculator" }],
  ["Rebalancing", "Selling some of what has grown and buying what has lagged, to bring your mix back to plan. Many people do it once a year.", { lesson: "diversification" }],
  ["Repo rate", "The interest rate at which the Reserve Bank of India lends to banks. When it changes, loan and deposit rates usually follow."],
  ["Risk tolerance", "How much your investments can fall before you'd lose sleep or sell. It depends on your goals, your time horizon and your temperament.", { page: "/personality" }],
  ["Rule of 72", "A shortcut: divide 72 by a yearly return to see roughly how many years money takes to double. At 8%, about 9 years.", { tool: "compound-interest-calculator" }],
  ["SEBI", "Securities and Exchange Board of India: the regulator for stock markets, brokers, mutual funds and investment advisers. You can check anyone's registration on its website."],
  ["Section 80C", "The part of India's tax law that lets you deduct up to ₹1.5 lakh a year for things like PPF, ELSS, EPF, life insurance and home-loan principal. Only in the old regime.", { tool: "income-tax-calculator" }],
  ["SIP", "Systematic investment plan: investing a fixed amount every month, usually into a mutual fund. It builds the habit and averages out the price you pay.", { tool: "sip-calculator" }],
  ["Standard deduction", "A flat amount salaried people can subtract from income before tax: ₹75,000 in the new regime and ₹50,000 in the old.", { tool: "income-tax-calculator" }],
  ["Step-up SIP", "A SIP whose monthly amount rises every year, often in line with your pay. Even a 10% yearly step-up makes a big difference over time.", { tool: "sip-calculator" }],
  ["Stock", "Also called a share: a small piece of ownership in a company. Its price rises and falls with the company's prospects and the market's mood.", { lesson: "stock-market-basics" }],
  ["Tax regime", "India's two ways to work out income tax. The new regime has lower rates and few deductions; the old one has higher rates but allows deductions like 80C and HRA.", { tool: "income-tax-calculator" }],
  ["Term insurance", "Pure life cover for a set number of years: it pays your family if you die during the term, and nothing otherwise. That's why it's the cheapest way to get a large cover."],
  ["UPI", "Unified Payments Interface: India's instant bank-to-bank payment system. Your UPI PIN is only for sending money, never for receiving it.", { page: "/scams" }],
  ["Volatility", "How much and how fast a price moves up and down. Shares are more volatile than FDs, which is the price of their higher long-run returns."],
  ["XIRR", "A yearly return that accounts for money going in at different times, as with a SIP. It's the fair way to measure SIP returns.", { tool: "sip-calculator" }],
];

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const GLOSSARY = RAW.map(([term, definition, links = {}]) => ({ term, slug: slugify(term), definition, ...links })).sort((a, b) =>
  a.term.localeCompare(b.term)
);

/** Glossary terms that appear in a piece of text, e.g. a lesson's key ideas. */
export function termsIn(text, limit = 8) {
  const hay = ` ${text.toLowerCase()} `;
  const short = (term) => term.replace(/ \(.*\)$/, "").split(" and ")[0];
  return GLOSSARY.filter((g) => {
    const word = short(g.term).toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`[^a-z]${word}(s|es)?[^a-z]`).test(hay);
  }).slice(0, limit);
}
