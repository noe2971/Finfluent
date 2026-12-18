// Beginner lessons, part 2: inflation, payslips, credit scores, credit cards
// and debt. Format: see src/Components/lesson/Blocks.jsx.

export default {
  14: {
    intro:
      "Inflation is the slow, steady rise in prices that makes the same money buy less each year. It doesn't show up as a fee or a bill, which is why it's easy to ignore and why it quietly decides whether your savings are really growing.",
    sections: [
      {
        title: "What inflation is",
        blocks: [
          "[[Inflation]] is the rate at which the general level of prices rises. If inflation is 5%, something that cost ₹100 last year costs about ₹105 now. Your ₹100 note hasn't changed, but its [[purchasing power]] has fallen.",
          "Governments measure it by tracking the price of a typical basket of goods and services, including food, rent, fuel, transport, healthcare and education. This is the Consumer Price Index (CPI).",
          {
            table: {
              head: ["", "India", "United States"],
              rows: [
                ["Who targets it", "The Reserve Bank of India's Monetary Policy Committee", "The Federal Reserve"],
                ["Target", "4%, with a band of 2–6%", "2% a year on average"],
                ["Recent history", "Mostly around 4–7% over the past decade", "About 2% for years, then a peak of 9.1% in June 2022"],
              ],
            },
          },
          "A little inflation is considered healthy: it encourages spending and investment rather than hoarding cash. Very high inflation destroys savings, and falling prices (deflation) can stall an economy as people delay buying.",
        ],
      },
      {
        title: "Why prices rise",
        blocks: [
          {
            list: [
              "**Too much demand**: when people and businesses want to buy more than the economy can produce, sellers raise prices.",
              "**Rising costs**: when oil, wages or raw materials get more expensive, businesses pass the cost on.",
              "**More money in circulation**: when money and credit grow faster than the goods available, each unit of money buys less.",
              "**Expectations**: if everyone expects prices to rise, workers ask for higher pay and shops raise prices early, which keeps inflation going.",
            ],
          },
          "Central banks fight inflation mainly by raising interest rates, which makes borrowing more expensive and cools spending. You'll meet this again in the lesson on interest rates and the economy.",
        ],
      },
      {
        title: "What it does to your money",
        blocks: [
          "Inflation compounds, just like interest. At 6% a year, prices double in about 12 years. Money that sits still loses value every year.",
          { widget: "inflation" },
          "Your personal inflation rate may be higher than the official one. In India, school and college fees and healthcare have often risen faster than general prices, and so has rent in many big US cities. Plan for those goals with a higher inflation rate.",
          {
            check: {
              q: "Prices rise 5% a year. Roughly what will ₹1,00,000 in cash buy in 10 years, in today's money?",
              options: ["₹1,00,000", "₹95,000", "About ₹61,000", "About ₹25,000"],
              answer: 2,
              why: "₹1,00,000 ÷ 1.05¹⁰ ≈ ₹61,400. Cash lost about 39% of its buying power.",
            },
          },
        ],
      },
      {
        title: "Real returns: the number that matters",
        blocks: [
          "A [[nominal return]] is the headline figure: “this FD pays 7%”. A [[real return]] is what's left after inflation, and after tax it's what actually grows your buying power.",
          {
            example: {
              title: "An FD after tax and inflation",
              lines: ["FD interest: 7% a year.", "Tax at the 30% slab: 7% × 0.7 = 4.9% after tax.", "Inflation: 5%."],
              result: "Real return after tax: about −0.1%. The FD only just keeps up with prices.",
            },
          },
          { widget: "realreturn" },
          "This is why long-term money usually needs to be in assets that have historically beaten inflation over long periods, mainly shares, while short-term money stays safe and accepts a low real return.",
          { h: "Ways to protect against inflation" },
          {
            list: [
              "Shares of companies, which can raise prices and grow profits over time (through index funds for most people).",
              "Inflation-linked bonds: [[TIPS]] and Series I savings bonds in the US.",
              "Real assets like property and, to some degree, gold over long periods.",
              "Your own earning power: skills that raise your income faster than prices.",
            ],
          },
        ],
      },
    ],
    takeaways: [
      "Inflation is the yearly rise in prices; it shrinks the buying power of money that isn't growing.",
      "India's RBI targets 4% (2–6%) and the US Federal Reserve 2%. Your personal inflation can be higher.",
      "At 6% inflation, prices double in about 12 years.",
      "Judge savings by their real return: after tax and inflation. Long-term money needs assets that beat inflation.",
    ],
    sources: [
      { label: "Monetary policy and inflation targeting (RBI)", url: "https://www.rbi.org.in/" },
      { label: "Consumer Price Index (US Bureau of Labor Statistics)", url: "https://www.bls.gov/cpi/" },
      { label: "Inflation explained (Investopedia)", url: "https://www.investopedia.com/terms/i/inflation.asp" },
    ],
  },

  21: {
    intro:
      "Your first payslip is one of the most important documents you'll get, and one of the most confusing. The number in your offer letter is not the number that lands in your account. This lesson walks through where the difference goes, in India and the US, and what you can still control.",
    sections: [
      {
        title: "Offer letter versus bank account",
        blocks: [
          "Every pay packet goes through three stages: what the company spends on you, what you earn before deductions ([[gross pay]]), and what actually reaches your bank account ([[take-home pay]], often called in-hand or net pay).",
          {
            cards: [
              { front: "CTC", back: "Cost to company (India): everything the employer spends on you in a year, including its own PF contribution, gratuity and bonuses you may not receive monthly." },
              { front: "Gross pay", back: "Your earnings before any deductions: basic pay plus allowances (India), or salary before tax (US)." },
              { front: "Take-home pay", back: "What lands in your bank account after tax, retirement contributions and other deductions." },
              { front: "TDS", back: "Tax deducted at source (India): income tax your employer takes from each payslip and pays to the government for you." },
              { front: "Withholding", back: "US term for income tax and payroll taxes your employer takes from each paycheck." },
              { front: "Form 16 / W-2", back: "The yearly summary of your pay and tax deducted, used to file your tax return in India / the US." },
            ],
          },
        ],
      },
      {
        title: "An Indian payslip, line by line",
        blocks: [
          "Indian salaries are split into components. The exact mix varies by company, but most payslips look something like this.",
          {
            table: {
              head: ["Line", "What it is"],
              rows: [
                ["Basic pay", "The core of your salary, often 40–50% of CTC. PF and gratuity are calculated on it."],
                ["[[HRA]]", "House rent allowance. Partly tax-free in the old tax regime if you pay rent."],
                ["Special allowance", "The balancing figure, fully taxable."],
                ["Employee [[EPF|PF]] (deduction)", "12% of basic goes into your Employees' Provident Fund, a retirement account that earned 8.25% for 2024–25."],
                ["Professional tax (deduction)", "A small state tax, about ₹200 a month in many states. Not every state charges it."],
                ["[[TDS]] (deduction)", "Income tax, spread across the year based on the [[tax regime]] you chose and the investments you declared."],
              ],
            },
          },
          {
            example: {
              title: "A ₹12 lakh CTC in Bengaluru",
              lines: [
                "CTC: ₹12,00,000 a year, with basic pay of ₹30,000 a month.",
                "The employer's own PF (₹43,200) and gratuity (about ₹17,300) are inside the CTC but not paid to you monthly.",
                "Gross pay: about ₹95,000 a month.",
                "Deductions: your PF ₹3,600 and professional tax ₹200. Under the new tax regime, income up to ₹12.75 lakh for salaried people has no tax, so TDS is zero.",
              ],
              result: "Take-home pay: about ₹91,000 a month. If part of the CTC is a yearly bonus, the monthly figure is lower.",
            },
          },
          { tip: "Tell your employer which tax regime you want at the start of the year, and submit proof of investments and rent on time, or they'll deduct more tax than you owe. You can claim any excess back when you file your return (ITR), but it ties up your money.", title: "Declare early" },
        ],
      },
      {
        title: "A US paycheck, line by line",
        blocks: [
          "US paychecks come every two weeks or twice a month. Deductions fall into three groups: pre-tax deductions, taxes, and after-tax deductions.",
          {
            table: {
              head: ["Line", "What it is"],
              rows: [
                ["[[401(k)]] (pre-tax)", "Retirement savings taken before income tax, which lowers your tax bill. Roth 401(k) contributions come out after tax instead."],
                ["Health, dental, vision", "Your share of insurance premiums, usually pre-tax."],
                ["Federal income tax", "Withheld based on the [[W-4]] form you filled in when you started."],
                ["Social Security and Medicare ([[FICA]])", "6.2% and 1.45% of pay. F-1 students who are nonresidents for tax are usually exempt; check that it isn't being taken."],
                ["State and local tax", "Varies: none in Texas, Florida or Washington state; a flat rate in Pennsylvania; progressive rates in New York and California."],
              ],
            },
          },
          {
            example: {
              title: "$72,000 a year, paid monthly",
              lines: ["Gross: $6,000 a month.", "401(k) at 5%: −$300. Health premium: −$150.", "Federal income tax: about −$510. Social Security: −$363. Medicare: −$85.", "State tax (around 3%): about −$180."],
              result: "Take-home pay: about $4,400 a month. Your own figures depend on your W-4, state and benefits.",
            },
          },
          { warn: "A big tax refund in spring isn't a bonus. It means too much was withheld all year, an interest-free loan to the government. If you get a large refund every year, adjust your W-4.", title: "Refunds aren't free money" },
        ],
      },
      {
        title: "What to do with your first salary",
        blocks: [
          {
            steps: [
              "Check every line of your first payslip against your offer letter. Payroll mistakes are common and easiest to fix early.",
              "Set up automatic transfers on payday: emergency fund first, then investments.",
              "Join your retirement plan from day one, and contribute enough to get any [[employer match]] in full.",
              "Choose your tax regime (India) or check your W-4 (US) so withholding is about right.",
              "Keep your Form 16 or W-2 and payslips. You'll need them to file taxes and for loans or visa applications.",
            ],
          },
          {
            check: {
              q: "Your offer letter says a CTC of ₹10 lakh. Why is your monthly in-hand pay less than ₹83,333?",
              options: ["The bank charges a fee", "CTC includes the employer's PF and other items, and your own PF and tax are deducted", "Salaries are paid for 13 months", "The offer letter is wrong"],
              answer: 1,
              why: "CTC is the employer's total cost. Its own PF, gratuity and bonuses aren't paid monthly, and your PF, professional tax and TDS come out too.",
            },
          },
        ],
      },
    ],
    takeaways: [
      "CTC (India) and salary (US) are not what you take home: deductions for retirement, insurance and tax come first.",
      "Check your first payslip line by line, and keep payslips, Form 16 or W-2 for tax filing.",
      "Declare your tax regime and investments (India) or set your W-4 (US) so the right amount of tax is withheld.",
      "Join your retirement plan from day one and take the full employer match. F-1 students should check they aren't charged FICA.",
    ],
    sources: [
      { label: "Understanding your Form 16 and TDS (Income Tax Department)", url: "https://www.incometax.gov.in/iec/foportal/" },
      { label: "Tax withholding estimator (IRS)", url: "https://www.irs.gov/individuals/tax-withholding-estimator" },
      { label: "Foreign student liability for Social Security and Medicare taxes (IRS)", url: "https://www.irs.gov/individuals/international-taxpayers/foreign-student-liability-for-social-security-and-medicare-taxes" },
    ],
  },

  16: {
    intro:
      "A credit score is a three-digit number that tells lenders how likely you are to repay. It affects whether you get a loan or card, the interest rate you pay and, in the US, even whether a landlord will rent to you. The good news: it's built by a few simple habits.",
    sections: [
      {
        title: "What a credit score is",
        blocks: [
          "Every time you use credit, your lender reports it to [[credit report|credit bureaus]]: how much you owe, whether you paid on time, how long you've had each account. A [[credit score]] summarises that history in one number.",
          {
            table: {
              head: ["", "India", "United States"],
              rows: [
                ["Bureaus", "TransUnion CIBIL, Experian, Equifax, CRIF High Mark", "Experian, Equifax, TransUnion"],
                ["Score range", "300–900 (CIBIL)", "300–850 (FICO and VantageScore)"],
                ["Considered good", "750 and above", "About 670+ good, 740+ very good"],
                ["Free reports", "One free full report a year from each bureau", "Free weekly reports at AnnualCreditReport.com"],
              ],
            },
          },
          "Checking your own score is a soft enquiry and never lowers it. Check it at least once a year and dispute any mistakes with the bureau.",
        ],
      },
      {
        title: "The five things that move your score",
        blocks: [
          "FICO, the most widely used US score, publishes roughly how much each factor counts. Indian bureaus use similar factors.",
          {
            table: {
              head: ["Factor", "Weight (FICO)", "What helps"],
              rows: [
                ["Payment history", "35%", "Paying every bill on time. One payment 30+ days late can drop a good score sharply."],
                ["Amounts owed", "30%", "Using a small share of your credit limits: under 30%, ideally under 10%."],
                ["Length of history", "15%", "Older accounts. Don't close your first card without a reason."],
                ["New credit", "10%", "Few applications. Each one can add a [[hard inquiry]]."],
                ["Credit mix", "10%", "A mix of cards and loans, built naturally over time."],
              ],
            },
          },
          { widget: "utilization" },
          {
            check: {
              q: "Which single habit matters most for your credit score?",
              options: ["Having many credit cards", "Paying every bill on time", "Earning a high salary", "Checking your score often"],
              answer: 1,
              why: "Payment history is the biggest factor. Your salary isn't part of your score at all.",
            },
          },
        ],
      },
      {
        title: "Building credit from nothing",
        blocks: [
          "Students, recent graduates and people who've just moved countries often have no credit history, which is called being “credit invisible”. Lenders can't judge you, so approvals are harder. Ways to start:",
          {
            list: [
              "**A [[secured credit card]]**: you put down a deposit (in India, often an FD) that becomes your limit. Use it lightly and pay in full.",
              "**A student card** from your bank, with a low limit.",
              "**Becoming an authorised user** on a family member's card (US). Their good history can help yours.",
              "**A credit-builder loan** (US) from a credit union: you repay a small loan into a savings account.",
              "**Carrying history across borders**: in the US, some issuers use services like Nova Credit to read your Indian credit report.",
            ],
          },
          { tip: "Put one small recurring bill, like a phone plan or streaming service, on the card and set autopay for the full statement balance. Your history builds itself with no risk of interest.", title: "The easiest setup" },
          "Most people see a usable score within six months of opening their first account. A strong score takes a few years of on-time payments.",
        ],
      },
      {
        title: "What hurts, and how long",
        blocks: [
          {
            sort: {
              prompt: "Does this help or hurt your credit score?",
              buckets: ["Helps", "Hurts"],
              items: [
                { text: "Paying the full card bill on time every month", bucket: 0, why: "On-time payments are the biggest positive factor." },
                { text: "Applying for five cards in one month", bucket: 1, why: "Many hard inquiries in a short time look risky." },
                { text: "Using 85% of your card limit", bucket: 1, why: "High utilisation suggests you're stretched." },
                { text: "Keeping your oldest card open", bucket: 0, why: "It lengthens your credit history." },
                { text: "“Settling” a loan for less than you owe", bucket: 1, why: "A settled account tells lenders you didn't repay in full." },
                { text: "Checking your own score", bucket: 0, why: "Trick question: it's a soft enquiry and has no effect at all. Knowing your score helps you." },
              ],
            },
          },
          "In the US, most late payments stay on your report for seven years, though their effect fades over time. In India, a loan marked “settled” or “written off” can make lenders refuse you for years. If you're struggling, talk to the lender before you miss a payment.",
          { warn: "Companies promising to “fix” or “clean” your credit score for a fee can't remove accurate information. You can dispute genuine errors yourself, for free.", title: "Credit repair scams" },
        ],
      },
    ],
    takeaways: [
      "Your credit score summarises how you've handled credit; lenders use it to decide approvals and interest rates.",
      "Pay on time, every time; it's the biggest factor.",
      "Keep card balances under 30% of your limit, ideally under 10%.",
      "Start with a secured or student card, one small bill and autopay in full.",
      "Check your reports yearly for free and dispute mistakes yourself.",
    ],
    sources: [
      { label: "What's in my FICO Scores? (myFICO)", url: "https://www.myfico.com/credit-education/whats-in-your-credit-score" },
      { label: "Free credit reports (AnnualCreditReport.com)", url: "https://www.annualcreditreport.com/" },
      { label: "Credit information companies (RBI)", url: "https://www.rbi.org.in/" },
    ],
  },

  17: {
    intro:
      "A credit card is a short-term loan with a 50-day interest-free window and a 40% penalty if you get it wrong. Used well, it builds your credit score, protects you from fraud and pays you rewards. Used badly, it's one of the most expensive ways to borrow money.",
    sections: [
      {
        title: "How a credit card bill works",
        blocks: [
          "Each card runs on a monthly cycle. Learn these four dates and amounts and you understand the whole product.",
          {
            cards: [
              { front: "Statement date", back: "The day each month your bill is generated, listing everything you spent in the cycle." },
              { front: "Statement balance", back: "What you owed on the statement date. Pay this in full and you pay no interest." },
              { front: "Due date", back: "The last day to pay without a late fee, usually about 15–25 days after the statement date." },
              { front: "Minimum due", back: "The smallest payment that avoids a late fee, often 5% of the balance in India or about 1–2% plus interest in the US. Paying only this triggers interest." },
              { front: "Grace period", back: "The interest-free window between buying something and the due date, up to about 50 days. You keep it only if you pay in full." },
              { front: "APR", back: "The yearly interest rate on unpaid balances: often 36–45% in India and around 20–25% in the US." },
            ],
          },
          {
            example: {
              title: "The interest-free window",
              lines: ["Your statement date is the 5th and the due date is the 25th.", "You buy a ₹10,000 phone on the 6th: it appears on next month's statement (5th) and is due on the 25th."],
              result: "That's about 50 days of free credit, as long as you pay the full statement balance.",
            },
          },
        ],
      },
      {
        title: "The minimum-payment trap",
        blocks: [
          "The minimum due is designed to keep you paying for a long time. If you pay anything less than the full statement balance:",
          {
            list: [
              "Interest is charged on the unpaid amount, at rates of around 3–3.75% a month in India (plus 18% GST on the interest) or roughly 2% a month in the US.",
              "In India, interest is usually charged on every purchase from the day you made it, not just the unpaid part.",
              "New purchases lose the interest-free period until you clear the balance completely.",
            ],
          },
          { widget: "creditcard" },
          {
            check: {
              q: "Your statement balance is $800 and the minimum due is $25. What should you pay to avoid interest?",
              options: ["$25", "$100", "$800", "Whatever you can afford"],
              answer: 2,
              why: "Only paying the full statement balance keeps you interest-free.",
            },
          },
        ],
      },
      {
        title: "Using a card well",
        blocks: [
          {
            steps: [
              "Set up autopay for the **full statement balance**, not the minimum.",
              "Treat the card like a debit card: only spend money you already have in your account.",
              "Keep the balance under 30% of your limit, and under 10% if you're building your score.",
              "Never withdraw cash on a credit card. Cash advances have a fee of about 2.5–5%, no interest-free period and interest from day one.",
              "Check every statement for charges you don't recognise and report them immediately.",
            ],
          },
          "Cards also protect you. In the US, federal law caps your liability for unauthorised charges, and most issuers offer zero liability. In India, RBI rules limit your liability if you report fraud within three working days. Using a credit card online keeps fraud away from your bank balance, unlike a debit card.",
          { h: "Are rewards worth it?" },
          "Cashback and points are a real perk, typically worth 1–2% of spending, and more in some categories. But one month of interest at 3.5% wipes out a year of 1% cashback. Rewards are only worth chasing if you always pay in full.",
          { warn: "Paying in a foreign currency usually adds a 2–3.5% markup (plus GST in India). And if a shop or ATM abroad offers to charge you in your home currency, decline: this “dynamic currency conversion” often uses a poor exchange rate.", title: "Abroad" },
        ],
      },
      {
        title: "Card or buy now, pay later?",
        blocks: [
          "[[Buy now, pay later]] (BNPL) apps and “no-cost EMI” offers split a purchase into instalments. They can be fine for a planned purchase you could afford anyway, but watch for:",
          {
            list: [
              "Late fees, and in some cases interest if you miss a payment.",
              "“No-cost” EMIs where the interest is built into the price or you lose a discount you'd get paying in full, plus processing fees.",
              "Several small plans adding up to a big monthly commitment.",
              "Missed payments that can be reported to credit bureaus.",
            ],
          },
          {
            sort: {
              prompt: "Good card habit or costly mistake?",
              buckets: ["Good habit", "Costly mistake"],
              items: [
                { text: "Autopay for the full statement balance", bucket: 0, why: "You never pay interest or late fees." },
                { text: "Withdrawing cash from an ATM with your credit card", bucket: 1, why: "Fees plus interest from day one." },
                { text: "Paying the minimum due every month", bucket: 1, why: "Interest builds on the rest, at 20–45% a year." },
                { text: "Using the card for online shopping instead of a debit card", bucket: 0, why: "Better fraud protection, and your bank balance isn't exposed." },
                { text: "Accepting charges in your home currency abroad", bucket: 1, why: "Dynamic currency conversion usually has a poor rate." },
              ],
            },
          },
        ],
      },
    ],
    takeaways: [
      "Pay the full statement balance every month and a credit card costs you nothing.",
      "Paying only the minimum triggers interest of 20–45% a year, and in India on all purchases from day one.",
      "Never take cash out on a credit card.",
      "Rewards are worth it only if you never pay interest.",
      "Cards give better fraud protection than debit cards; report unknown charges immediately.",
    ],
    sources: [
      { label: "Credit cards: key terms (CFPB)", url: "https://www.consumerfinance.gov/consumer-tools/credit-cards/" },
      { label: "Master Direction on credit and debit cards (RBI)", url: "https://www.rbi.org.in/" },
    ],
  },

  18: {
    intro:
      "Debt isn't automatically bad. A loan that helps you earn more or buy something that holds its value can be worth it. A loan for things that are gone in a month, at 20–40% interest, quietly drains your future. This lesson is about telling them apart, and getting out when you're in too deep.",
    sections: [
      {
        title: "Good debt and bad debt",
        blocks: [
          "Ask two questions about any loan: what does it cost, and what does it buy? Debt is more likely to be worthwhile when the interest is low and what you buy holds value or raises your income.",
          {
            table: {
              head: ["Usually reasonable", "Usually harmful"],
              rows: [
                ["An education loan for a degree with good job prospects", "Credit card balances carried month to month"],
                ["A home loan with an EMI you can comfortably afford", "Personal loans for holidays, weddings or gadgets"],
                ["A business loan with a clear plan", "Buy now, pay later for everyday wants"],
                ["A small car loan for a car you need for work", "Instant-loan apps and payday loans"],
              ],
              caption: "Even “good” debt becomes bad if the payments stretch you too far.",
            },
          },
          {
            sort: {
              prompt: "Probably worth it, or probably not?",
              buckets: ["Probably worth it", "Probably not"],
              items: [
                { text: "₹15 lakh education loan for a master's in a high-demand field", bucket: 0, why: "Likely to raise your earnings for decades." },
                { text: "Personal loan at 18% for a destination wedding", bucket: 1, why: "A one-day event paid for over years." },
                { text: "Financing the newest phone at 24% APR", bucket: 1, why: "It loses value quickly; save up instead." },
                { text: "A home loan whose EMI is 25% of your take-home pay", bucket: 0, why: "An affordable EMI on an asset you'll live in." },
                { text: "A loan app that approves you in 5 minutes with no checks", bucket: 1, why: "Often extremely expensive, and sometimes outright scams." },
              ],
            },
          },
        ],
      },
      {
        title: "What a loan really costs",
        blocks: [
          "The interest rate is only part of the cost. Also look at processing fees (often 1–3% of the loan in India), insurance bundled into the loan, and penalties for paying early.",
          { widget: "emi" },
          "Notice how a longer loan has a smaller [[EMI]] but much more interest overall. Lenders like to sell the low monthly number; you should look at the total.",
          { h: "How much is too much?" },
          "A common guide is to keep all loan repayments under about 30–40% of your take-home pay. Lenders in India look at a similar figure (sometimes called FOIR) and US lenders at your debt-to-income ratio, often around 36% or less.",
          {
            check: {
              q: "Two offers for the same loan: 3 years at ₹16,000 a month, or 5 years at ₹11,000 a month. Which costs less in total?",
              options: ["The 3-year loan", "The 5-year loan", "They cost the same", "It depends on inflation only"],
              answer: 0,
              why: "3 × 12 × ₹16,000 = ₹5.76 lakh, versus 5 × 12 × ₹11,000 = ₹6.6 lakh. The lower EMI costs more overall.",
            },
          },
        ],
      },
      {
        title: "Getting out of debt",
        blocks: [
          {
            steps: [
              "List every debt: balance, interest rate and minimum payment.",
              "Stop adding to it. Take the cards out of your apps and wallet.",
              "Build a small buffer (one month of essentials) so a surprise doesn't push you back into debt.",
              "Pay the minimum on everything, and put every extra rupee or dollar towards one debt at a time.",
              "When one is cleared, roll its payment into the next.",
            ],
          },
          "Which debt first? There are two well-known methods.",
          {
            table: {
              head: ["Method", "Order", "Why people pick it"],
              rows: [
                ["[[Debt avalanche]]", "Highest interest rate first", "Saves the most interest and is mathematically best."],
                ["[[Debt snowball]]", "Smallest balance first", "Quick wins keep you motivated. Research suggests it helps some people stick with it."],
              ],
            },
          },
          { tip: "Finfluent's debt payoff calculator compares both methods for your own debts and shows your debt-free date.", title: "Try it with your numbers" },
          { h: "Other tools" },
          {
            list: [
              "**Balance transfer**: move a card balance to a card with a low introductory rate. Check the transfer fee and what happens when the offer ends.",
              "**Consolidation loan**: replace several expensive debts with one cheaper loan. It only helps if you stop using the cards.",
              "**Prepaying**: in India, banks can't charge prepayment penalties on floating-rate home loans to individuals, so extra payments go straight to the principal.",
              "**Talk to your lender early**: many will restructure payments if you ask before you fall behind.",
            ],
          },
        ],
      },
      {
        title: "Debt traps to avoid",
        blocks: [
          { warn: "Unregulated instant-loan apps have charged huge fees, accessed borrowers' contacts and harassed their families. In India, only borrow from banks and NBFCs registered with the RBI; check the lender on the RBI website or the Sachet portal.", title: "Instant-loan apps" },
          {
            list: [
              "**Payday loans** (US): fees that work out to several hundred percent a year.",
              "**Debt settlement companies**: they may charge large fees and tell you to stop paying, which damages your credit.",
              "**Borrowing to invest**: losses are magnified, and you still owe the loan.",
              "**Co-signing for someone else**: you become responsible for their debt.",
            ],
          },
          "If debt is overwhelming, get free help: in the US, nonprofit credit counsellors (for example, members of the NFCC); in India, speak to your bank's grievance team, and use the RBI's complaint system if a lender treats you unfairly.",
        ],
      },
    ],
    takeaways: [
      "Debt can be worth it when it's cheap and buys something that lasts or raises your income.",
      "Look at the total cost of a loan, including fees, not just the EMI.",
      "Keep all loan repayments under about 30–40% of take-home pay.",
      "To get out: stop borrowing, pay minimums everywhere, attack one debt at a time (avalanche saves most, snowball motivates).",
      "Avoid instant-loan apps, payday loans and paid debt-settlement firms.",
    ],
    sources: [
      { label: "Debt collection and repayment help (CFPB)", url: "https://www.consumerfinance.gov/consumer-tools/debt-collection/" },
      { label: "Check if a lender is registered (RBI Sachet)", url: "https://sachet.rbi.org.in/" },
    ],
  },
};
