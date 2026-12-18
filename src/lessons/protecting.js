// Intermediate lessons, part 3: Indian tax, insurance, behavioural finance and
// money for international students. Format: see src/Components/lesson/Blocks.jsx.

export default {
  29: {
    intro:
      "Tax planning in India used to mean a March scramble for anything with “80C” on it. Since the new tax regime became the default, the questions have changed: which regime should you choose, are tax-saving products still worth it, and how are your investment gains taxed? Figures here are for FY 2025–26 and 2026–27; tax rules change, so check before you file.",
    sections: [
      {
        title: "Two regimes, one choice",
        blocks: [
          "India has two income-tax systems. The **new regime** is the default: lower rates, almost no deductions. The **old regime** has higher rates but lets you subtract investments, insurance, rent and loan interest from your income.",
          {
            table: {
              head: ["Taxable income", "New regime rate", "Old regime rate"],
              rows: [
                ["Up to ₹2.5 lakh", "0%", "0%"],
                ["₹2.5–4 lakh", "0%", "5%"],
                ["₹4–5 lakh", "5%", "5%"],
                ["₹5–8 lakh", "5%", "20%"],
                ["₹8–10 lakh", "10%", "20%"],
                ["₹10–12 lakh", "10%", "30%"],
                ["₹12–16 lakh", "15%", "30%"],
                ["₹16–20 lakh", "20%", "30%"],
                ["₹20–24 lakh", "25%", "30%"],
                ["Above ₹24 lakh", "30%", "30%"],
              ],
              caption: "Plus 4% health and education cess on the tax. New regime: no tax at all up to ₹12 lakh of taxable income thanks to a rebate, and salaried people get a ₹75,000 standard deduction (₹50,000 in the old regime).",
            },
          },
          "So in the new regime, a salaried person earning up to ₹12.75 lakh pays no income tax.",
          { h: "Which regime wins?" },
          {
            example: {
              title: "₹15 lakh salary with ₹3.45 lakh of deductions",
              lines: [
                "Old regime: deductions of ₹1.5 lakh (80C), ₹25,000 (health insurance), ₹50,000 (NPS) and ₹1.2 lakh (HRA), plus the ₹50,000 standard deduction. Taxable: ₹11.05 lakh. Tax with cess: about ₹1,49,800.",
                "New regime: only the ₹75,000 standard deduction. Taxable: ₹14.25 lakh. Tax with cess: ₹97,500.",
              ],
              result: "The new regime saves about ₹52,000. At this salary, the old regime only wins with more than about ₹5.45 lakh of deductions.",
            },
          },
          { tip: "Finfluent's income tax calculator compares both regimes with your own salary and deductions, and shows the break-even point.", title: "Run your own numbers" },
          "Salaried people can switch regimes each year when filing their return. People with business income have far fewer chances to switch.",
        ],
      },
      {
        title: "Deductions in the old regime",
        blocks: [
          "If the old regime suits you (usually with a home loan, high rent and full use of 80C), these are the main deductions:",
          {
            table: {
              head: ["Section", "For", "Limit a year"],
              rows: [
                ["[[Section 80C|80C]]", "EPF, PPF, ELSS, life insurance premiums, 5-year tax-saver FDs, NSC, Sukanya Samriddhi, home loan principal, children's tuition fees", "₹1.5 lakh in total"],
                ["80CCD(1B)", "Your own contributions to NPS", "₹50,000 extra"],
                ["80D", "Health insurance premiums", "₹25,000 for your family, plus ₹25,000 for parents (₹50,000 each if senior citizens)"],
                ["HRA exemption", "Rent paid, if your salary has HRA", "A formula based on rent, salary and city"],
                ["24(b)", "Home loan interest on a self-occupied home", "₹2 lakh"],
                ["80E", "Interest on an education loan", "No limit, for up to 8 years"],
              ],
            },
          },
          "Even in the new regime, your employer's contribution to your NPS account (up to 14% of basic pay) is deductible.",
          {
            sort: {
              prompt: "Does it count towards Section 80C?",
              buckets: ["Counts for 80C", "Doesn't"],
              items: [
                { text: "ELSS mutual fund", bucket: 0, why: "Tax-saving equity funds qualify." },
                { text: "A regular 1-year FD", bucket: 1, why: "Only special 5-year tax-saver FDs qualify." },
                { text: "Your EPF contributions", bucket: 0, why: "Your share of EPF counts." },
                { text: "Health insurance premium", bucket: 1, why: "That's Section 80D, a separate limit." },
                { text: "PPF deposits", bucket: 0, why: "PPF is a classic 80C option." },
                { text: "Home loan interest", bucket: 1, why: "Interest falls under Section 24(b); only the principal counts for 80C." },
              ],
            },
          },
        ],
      },
      {
        title: "Comparing tax-saving investments",
        blocks: [
          {
            table: {
              head: ["Option", "Lock-in", "Returns", "Tax on returns"],
              rows: [
                ["[[ELSS]]", "3 years (shortest)", "Market-linked, from shares", "Like equity: 12.5% on long-term gains above ₹1.25 lakh"],
                ["[[PPF]]", "15 years, partial withdrawals from year 7", "Government-set, 7.1% recently", "Tax-free"],
                ["[[EPF]] (voluntary extra)", "Until you leave or retire", "Declared yearly, 8.25% for 2024–25", "Tax-free up to limits"],
                ["[[NPS]]", "Mostly until 60", "Market-linked, low cost", "Partly tax-free at exit; part must buy an annuity"],
                ["Tax-saver FD", "5 years", "Bank FD rate", "Taxed at your slab rate"],
                ["Life insurance ([[ULIP|endowment, ULIPs]])", "5+ years", "Often 4–6%", "Varies; usually poor value"],
              ],
            },
          },
          { warn: "Don't buy an insurance policy just to save tax. Endowment and money-back plans mix poor insurance with poor investing. Buy cheap term insurance for protection, and invest separately.", title: "The insurance trap" },
        ],
      },
      {
        title: "How your investments are taxed",
        blocks: [
          "Investment gains (capital gains) are taxed differently from your salary, and the rules depend on what you held and for how long. These rates apply to sales from 23 July 2024.",
          {
            table: {
              head: ["Investment", "Long-term if held", "Long-term tax", "Short-term tax"],
              rows: [
                ["Listed shares, equity funds", "Over 12 months", "12.5% on gains above ₹1.25 lakh a year", "20%"],
                ["Debt funds (bought from April 2023)", "Not applicable", "Taxed at your slab rate, however long you hold", "Slab rate"],
                ["Gold ETFs", "Over 12 months", "12.5%", "Slab rate"],
                ["Gold funds, physical gold, property", "Over 24 months", "12.5%", "Slab rate"],
                ["Crypto", "Not applicable", "Flat 30% plus cess, no loss set-off", "Same"],
                ["FD and savings interest", "Not applicable", "Slab rate every year", "Same"],
              ],
            },
          },
          { tip: "Each financial year, up to ₹1.25 lakh of long-term gains on shares and equity funds is tax-free. Selling enough to use that allowance, and buying back, resets your purchase price higher at no tax cost. This is called gains harvesting.", title: "Use the ₹1.25 lakh allowance" },
          {
            check: {
              q: "You sell equity mutual fund units after 2 years with a ₹2 lakh gain and no other gains. How much is taxed?",
              options: ["All ₹2 lakh at 20%", "₹75,000 at 12.5%", "Nothing", "₹2 lakh at your slab rate"],
              answer: 1,
              why: "Long-term equity gains above ₹1.25 lakh are taxed at 12.5%: (₹2 lakh − ₹1.25 lakh) × 12.5% = ₹9,375 plus cess.",
            },
          },
          "File your income tax return (ITR) by 31 July for most salaried people, and check the Annual Information Statement (AIS) on the tax portal first: it lists the interest, dividends and trades the department already knows about.",
        ],
      },
    ],
    takeaways: [
      "The new regime is the default and, after its 2025 changes, cheaper for most salaried people; no tax up to ₹12.75 lakh of salary.",
      "The old regime only wins with large deductions: 80C, 80D, NPS, HRA and home loan interest.",
      "ELSS has the shortest 80C lock-in; PPF and EPF are tax-free; avoid buying insurance just for tax.",
      "Equity gains held over 12 months: 12.5% above ₹1.25 lakh a year; short-term: 20%. Debt funds: slab rate.",
      "Tax rules change every budget; check the current rules before you file.",
    ],
    sources: [
      { label: "Income Tax Department e-filing portal", url: "https://www.incometax.gov.in/iec/foportal/" },
      { label: "Tax-saving instruments (AMFI)", url: "https://www.amfiindia.com/investor-corner" },
    ],
  },

  30: {
    intro:
      "Insurance is the part of personal finance nobody enjoys paying for, until the day it saves them. The idea is simple: you pay a small, certain cost to avoid a large, uncertain one you couldn't afford. The skill is buying the cover that matters, and skipping the products that don't.",
    sections: [
      {
        title: "What insurance is for",
        blocks: [
          "Insurance pools risk. Thousands of people pay a [[premium]]; the few who suffer a disaster are paid from the pool. It's worth paying for when a loss would be financially devastating, not for small costs you could cover from savings.",
          {
            sort: {
              prompt: "Insure it, or cover it from savings?",
              buckets: ["Insure it", "Cover it yourself"],
              items: [
                { text: "A hospital stay costing ₹8 lakh", bucket: 0, why: "Too large for most people to pay out of pocket." },
                { text: "A cracked phone screen", bucket: 1, why: "Small and affordable; phone insurance usually costs more than it pays." },
                { text: "Your family losing your income if you died", bucket: 0, why: "A catastrophic loss: term life insurance covers it cheaply." },
                { text: "A product's “extended warranty” at checkout", bucket: 1, why: "Usually overpriced for the risk covered." },
                { text: "Liability if you injure someone in a car accident", bucket: 0, why: "Can run into huge amounts, and is legally required." },
              ],
            },
          },
        ],
      },
      {
        title: "Health insurance",
        blocks: [
          "Medical bills are one of the most common reasons families fall into debt. Health insurance is the first cover almost everyone needs.",
          {
            cards: [
              { front: "Premium", back: "What you pay for the policy, monthly or yearly." },
              { front: "Sum insured", back: "The most the insurer will pay in a policy year (India)." },
              { front: "Deductible", back: "What you pay yourself before insurance starts paying." },
              { front: "Co-pay", back: "A fixed amount or percentage of each bill you pay yourself." },
              { front: "Out-of-pocket maximum", back: "US: the most you'll pay in a year for covered care; the insurer pays everything after." },
              { front: "Waiting period", back: "Time before certain conditions, like pre-existing illnesses, are covered (India)." },
            ],
          },
          { h: "In India" },
          {
            list: [
              "Aim for at least ₹5–10 lakh of cover in a big city; a family floater covers everyone under one limit.",
              "A **super top-up** adds a large amount of cover cheaply above a deductible.",
              "Check room-rent limits, co-pays, the waiting period for pre-existing conditions (capped at three years for new policies), and the insurer's hospital network for cashless claims.",
              "Don't rely only on your employer's cover: it ends when you leave or lose your job.",
              "Premiums qualify for Section 80D in the old tax regime.",
            ],
          },
          { h: "In the US" },
          {
            list: [
              "Most people get cover through an employer, the Marketplace (healthcare.gov) or their university. Most universities require international students to have health insurance.",
              "Compare the total cost: premiums plus the deductible and out-of-pocket maximum, not just the premium.",
              "Stay in-network where possible; out-of-network care can cost far more.",
              "High-deductible plans can be paired with an HSA.",
            ],
          },
        ],
      },
      {
        title: "Life insurance",
        blocks: [
          "Life insurance replaces your income if you die. If nobody depends on your income, as for many students and single young professionals, you may not need it yet. Once you have a partner, children, parents relying on you or a large loan, you probably do.",
          "**[[Term insurance]]** is the right kind for almost everyone: it pays out only if you die during the term, so it's cheap. A healthy non-smoker in their twenties can often get ₹1 crore of cover in India for around ₹10,000–15,000 a year, or $500,000 in the US for a few hundred dollars a year.",
          {
            example: {
              title: "How much cover?",
              lines: ["A common guide is 10–15 times your yearly income, plus any big loans.", "Earning ₹12 lakh a year with a ₹30 lakh home loan: about ₹1.5–2 crore of term cover."],
              result: "That would let your family replace your income and clear the loan.",
            },
          },
          { warn: "Endowment, money-back, ULIPs and (in the US) most whole-life policies mix insurance with investment. They usually offer far less cover for the money and returns of about 4–6%. Buying term insurance and investing the difference almost always leaves your family better off.", title: "Don't mix insurance and investing" },
        ],
      },
      {
        title: "Other cover worth knowing",
        blocks: [
          {
            table: {
              head: ["Cover", "Who needs it"],
              rows: [
                ["Motor insurance", "Every vehicle owner. Third-party cover is legally required in India and in nearly every US state."],
                ["Renters insurance (US)", "Tenants: protects belongings and liability, often around $15–20 a month."],
                ["Home insurance", "Homeowners, especially with a mortgage; cheap in India relative to the risk."],
                ["Personal accident and disability", "Anyone whose income depends on being able to work."],
                ["Travel insurance", "International trips, especially to the US where medical care is expensive."],
              ],
            },
          },
          "When you buy any policy, tell the truth about your health, smoking and history. Claims are often rejected for non-disclosure. Add a nominee, and tell your family where your policies are.",
          {
            check: {
              q: "A 26-year-old with dependent parents wants life cover. What's usually the best choice?",
              options: ["An endowment plan", "A term insurance plan", "A ULIP", "No cover at all"],
              answer: 1,
              why: "Term insurance gives the most cover for the least money; invest separately for growth.",
            },
          },
        ],
      },
    ],
    takeaways: [
      "Insure against losses you couldn't afford; cover small costs from savings.",
      "Health insurance comes first: in India aim for ₹5–10 lakh+ of your own cover; in the US compare premiums plus out-of-pocket costs.",
      "Buy term life insurance once others depend on your income: about 10–15× income plus loans.",
      "Avoid products that mix insurance and investment.",
      "Disclose everything honestly so claims are paid.",
    ],
    sources: [
      { label: "Policyholder handbooks (IRDAI)", url: "https://policyholder.gov.in/" },
      { label: "Health coverage basics (HealthCare.gov)", url: "https://www.healthcare.gov/glossary/" },
    ],
  },

  31: {
    intro:
      "Investing is simple but not easy. The maths is straightforward; the hard part is our own brain, which evolved to run from danger and follow the crowd, not to sit calmly through a market crash. Knowing the mental traps by name is the first step to avoiding them.",
    sections: [
      {
        title: "The behaviour gap",
        blocks: [
          "Investors often earn less than the funds they invest in. How? They buy after prices have risen and sell after they've fallen. Morningstar's yearly “Mind the Gap” study has found investors' returns trail their funds' returns by roughly a percentage point a year, just from the timing of their buying and selling.",
          "Over a 30-year career, losing about one percentage point a year can cost a quarter of your final wealth. Nothing about the investments caused that loss. Behaviour did.",
        ],
      },
      {
        title: "The biggest biases",
        blocks: [
          "Psychologists Daniel Kahneman and Amos Tversky showed how predictably people make financial mistakes. These are the ones that cost investors most.",
          {
            cards: [
              { front: "Loss aversion", back: "Losses hurt about twice as much as equal gains feel good, so we panic-sell in falls and avoid sensible risks." },
              { front: "Herd behaviour", back: "Doing what everyone else is doing: buying hot IPOs, crypto or stocks because friends are." },
              { front: "FOMO", back: "Fear of missing out: the urge to jump in after prices have already soared." },
              { front: "Overconfidence", back: "Thinking you can beat the market. Studies found the most active traders earned the least." },
              { front: "Recency bias", back: "Assuming recent trends will continue: buying after booms, selling after crashes." },
              { front: "Anchoring", back: "Fixating on a number, like the price you paid, rather than what the investment is worth now." },
              { front: "Confirmation bias", back: "Seeking only information that agrees with what you already believe." },
              { front: "Mental accounting", back: "Treating money differently by where it came from, like blowing a bonus while carrying card debt." },
            ],
          },
          {
            sort: {
              prompt: "Which bias is at work?",
              buckets: ["Loss aversion", "Herd behaviour or FOMO", "Overconfidence"],
              items: [
                { text: "“I won't sell this stock until it gets back to what I paid.”", bucket: 0, why: "Refusing to accept a loss, even when the money would do better elsewhere." },
                { text: "“Everyone in my office bought this IPO, I need to get in.”", bucket: 1, why: "Following the crowd." },
                { text: "“I've picked three winners in a row, so I'll trade daily now.”", bucket: 2, why: "A few lucky picks feel like skill." },
                { text: "Selling everything after a 15% fall to stop the pain", bucket: 0, why: "Pain of losses driving decisions." },
                { text: "Buying a coin after it tripled in a month", bucket: 1, why: "Fear of missing out on gains others got." },
                { text: "Putting all your savings in one stock you've researched", bucket: 2, why: "Too much faith in your own judgement." },
              ],
            },
          },
        ],
      },
      {
        title: "Money habits and emotions",
        blocks: [
          "Biases aren't only about investing. **Present bias** makes today's spending feel more important than tomorrow's savings. **Social comparison** pushes spending to keep up with friends' holidays and phones. **The sunk-cost fallacy** keeps us paying for things because we've already paid, like a gym membership or a failing investment.",
          "Your money habits also come from your upbringing. If your family never talked about money, or worried about it constantly, that shapes how you feel about spending, saving and risk. Noticing those patterns is useful, not a judgement.",
          { tip: "Finfluent's money personality quiz shows which habits come naturally to you and which you'll need systems for.", title: "Know your type" },
        ],
      },
      {
        title: "Systems beat willpower",
        blocks: [
          "You can't switch off your emotions, but you can build a set-up where they can't do much damage.",
          {
            steps: [
              "**Automate**: SIPs, retirement contributions and savings transfers happen on payday without a decision.",
              "**Write your rules down**: your target mix, when you rebalance, and what you'll do in a 30% crash (ideally: nothing, or keep buying).",
              "**Add a cooling-off period**: wait 48 hours before any investment decision that wasn't in your plan.",
              "**Check less often**: looking at your portfolio daily makes losses feel constant. Monthly or quarterly is plenty.",
              "**Diversify**, so no single investment can trigger panic.",
              "**Write down why you bought**: if the reason still holds, a price drop alone isn't a reason to sell.",
            ],
          },
          {
            check: {
              q: "The market falls 25% and your long-term SIP portfolio is down. What does a written plan usually say to do?",
              options: ["Sell everything and wait", "Keep investing as planned and rebalance if needed", "Stop all SIPs until prices recover", "Move everything to crypto"],
              answer: 1,
              why: "A plan made in calm times protects you from emotional decisions in a crash.",
            },
          },
        ],
      },
    ],
    takeaways: [
      "Investors often trail their own funds by about a percentage point a year because of badly timed buying and selling.",
      "Loss aversion, herd behaviour, FOMO, overconfidence and recency bias are the costliest traps.",
      "Present bias and social comparison drive overspending.",
      "Automate, write your rules down, add a 48-hour pause, check less often and diversify.",
    ],
    sources: [
      { label: "Mind the Gap study (Morningstar)", url: "https://www.morningstar.com/lp/mind-the-gap" },
      { label: "Behavioural finance (Investopedia)", url: "https://www.investopedia.com/terms/b/behavioralfinance.asp" },
    ],
  },

  33: {
    intro:
      "Moving to the US to study means learning a new money system fast: banks that charge fees, a credit score you don't have yet, taxes you must file even with no income, and strict rules on work. This lesson is the guide many students wish they'd had before landing. Visa and tax rules change, so confirm details with your school's international office.",
    sections: [
      {
        title: "Before you fly",
        blocks: [
          {
            steps: [
              "**Plan your first three months of money**: rent deposit, first month's rent, furniture, phone, food and transport, before any paycheck.",
              "**Choose how to carry money**: a forex card or an international debit card for the first weeks, and a small amount of cash.",
              "**Understand remittance tax from India**: under the Liberalised Remittance Scheme you can send up to $250,000 a year. Tax collected at source (TCS) applies above ₹10 lakh a year: nil if the money is from an education loan, 5% for other education payments. TCS isn't a cost: you can claim it back against tax.",
              "**Tell your Indian bank you're moving**: under India's foreign exchange rules, students who go abroad to study are treated as non-residents, so savings accounts should be converted to NRO accounts.",
              "**Keep documents together**: passport, visa, I-20, admission letter, loan papers and bank statements.",
            ],
          },
        ],
      },
      {
        title: "Banking and building credit",
        blocks: [
          "Open a US checking account in your first week; many banks don't require an SSN for students, just your passport, visa, I-20 and a US address. Look for a student account with no monthly fee and no overdraft fees.",
          {
            list: [
              "**Zelle** and similar apps send money instantly between US bank accounts; treat them like cash, because payments are very hard to reverse.",
              "**Avoid overdraft fees** by turning off overdraft coverage.",
              "**An SSN** is only issued if you have authorised work, such as an on-campus job. If you need a tax ID without one, you may need an ITIN.",
            ],
          },
          "You'll arrive with no US credit history, which makes renting, phone contracts and cards harder. Start building it early:",
          {
            list: [
              "A secured card or a student card designed for international students (some accept a passport instead of an SSN).",
              "Some card issuers can use your Indian credit report through services like Nova Credit.",
              "Put one small bill on the card and set autopay for the full balance. Keep utilisation under 10%.",
            ],
          },
          { widget: "utilization" },
        ],
      },
      {
        title: "Working on an F-1 visa",
        blocks: [
          { warn: "Unauthorised work can cost you your visa status. That includes off-campus gigs, freelancing for US clients, food delivery and ride-share driving without authorisation.", title: "The rule that matters most" },
          {
            table: {
              head: ["Type of work", "When", "Key rules"],
              rows: [
                ["On-campus job", "From your first semester", "Up to 20 hours a week while classes are in session; full-time during official breaks"],
                ["CPT", "During your degree", "Off-campus work that's part of your curriculum, such as internships, authorised by your school"],
                ["[[OPT]]", "Usually after your degree", "12 months of work in your field; STEM graduates can apply for a 24-month extension"],
              ],
            },
          },
          "Passive investing, such as buying and holding shares or ETFs, is generally treated differently from employment. Very frequent trading that looks like running a business is a grey area; ask your international office before day trading.",
        ],
      },
      {
        title: "Taxes: yes, even with no income",
        blocks: [
          "Most F-1 students are “nonresident aliens” for US tax purposes for their first five calendar years. That changes which forms you use and which taxes you pay.",
          {
            table: {
              head: ["Situation", "What to file", "By"],
              rows: [
                ["No US income at all", "Form 8843", "Usually 15 June (or 15 April if filing with a return)"],
                ["Any US income (job, OPT, stipend, scholarship beyond tuition)", "Form 8843 plus Form 1040-NR, and possibly a state return", "Usually 15 April"],
              ],
            },
          },
          {
            list: [
              "**[[FICA]]**: as a nonresident on F-1, you're usually exempt from Social Security and Medicare taxes. If your employer withholds them, ask for a refund.",
              "**Tax treaty**: under the India–US tax treaty, Indian students can claim the standard deduction, which most other nonresidents can't.",
              "**Software**: tools aimed at US residents often produce the wrong forms. Use nonresident software your school provides, such as Sprintax or Glacier Tax Prep.",
            ],
          },
          { warn: "The IRS doesn't call, text or email to demand immediate payment, and never by gift card, crypto or wire transfer. Students are frequent targets of “your visa will be cancelled” scams.", title: "Tax-season scams" },
        ],
      },
      {
        title: "Sending money home and managing costs",
        blocks: [
          "When you send or receive money internationally, there are two costs: the visible fee and the hidden exchange-rate markup. Compare the rate you get with the mid-market rate (the one you see on Google).",
          {
            example: {
              title: "Two ways to send $1,000 to India",
              lines: ["Mid-market rate: ₹88 per dollar, so $1,000 should be ₹88,000.", "Provider A: $0 fee, rate ₹86.2: you receive ₹86,200 (a hidden ₹1,800 cost).", "Provider B: $6 fee, rate ₹87.8: you receive $994 × 87.8 = ₹87,273."],
              result: "The “no fee” option costs about ₹1,070 more.",
            },
          },
          {
            table: {
              head: ["Cost", "Typical range a month", "Ways to save"],
              rows: [
                ["Rent", "Often the biggest cost; varies hugely by city", "Roommates, living slightly further from campus"],
                ["Food", "Varies with cooking versus eating out", "Cook in batches, use student discounts"],
                ["Health insurance", "Usually billed by the university", "Compare the school plan with approved alternatives if allowed"],
                ["Phone", "Prepaid plans are cheaper than contracts", "Family plans with friends"],
              ],
            },
          },
          "Keep an emergency fund that covers a month or two of costs plus a flight home, and always pay your card in full.",
          {
            check: {
              q: "You're an Indian F-1 student with no US income this year. What tax form must you still file?",
              options: ["Nothing at all", "Form 8843", "Form W-4", "Form 16"],
              answer: 1,
              why: "Every F-1 student must file Form 8843 each year, even with no income.",
            },
          },
        ],
      },
    ],
    takeaways: [
      "Plan three months of costs before you fly; remittances from India above ₹10 lakh a year attract TCS (nil if loan-funded).",
      "Open a fee-free student checking account; build credit with a secured or student card paid in full.",
      "Work only within F-1 rules: on-campus up to 20 hours a week in term, plus authorised CPT and OPT.",
      "File Form 8843 every year; with income, file 1040-NR using nonresident software. You're usually exempt from FICA.",
      "Compare exchange rates, not just fees, when sending money.",
    ],
    sources: [
      { label: "Students and exchange visitors (IRS)", url: "https://www.irs.gov/individuals/international-taxpayers/foreign-students-scholars-teachers-researchers-and-exchange-visitors" },
      { label: "Study in the States (US Department of Homeland Security)", url: "https://studyinthestates.dhs.gov/" },
      { label: "Liberalised Remittance Scheme FAQs (RBI)", url: "https://www.rbi.org.in/" },
    ],
  },
};
