// Scam spotter: ten messages in the style of the scams Indians receive most
// (KYC links, UPI collect requests, task jobs, "digital arrest", fake trading
// clubs, OTP calls, hacked friends) and three genuine messages to tell apart.
//
// In `text`, [[double brackets]] mark the phrases each note in `notes` is
// about, in order. Banks and funds are made up (Kaveri Bank, Sapling Fund).

export const SCAMS = [
  {
    id: "kyc",
    channel: "SMS",
    from: "+91 98XXX XXXXX",
    text: "Dear customer, [[your KYC has expired and your account will be blocked within 24 hours]]. Update your details now: [[kaveri-bank-kyc.help/update]] -Team Kaveri Bank",
    scam: true,
    notes: [
      "A threat with a deadline. Banks give written notice and time; they don't block accounts overnight by text, and they send texts from a named sender, not a mobile number.",
      "That isn't your bank's website. It opens a copy of the bank's login page that sends whatever you type to the scammer.",
    ],
    rule: "Update KYC only in your bank's own app or at a branch, never through a link in a message.",
  },
  {
    id: "collect",
    channel: "UPI app",
    from: "Payment request",
    context: "You're selling an old sofa online. The buyer says they're sending the money now.",
    text: "Rahul K is requesting ₹15,000 from you.\nNote: “Sofa payment, [[enter your UPI PIN to receive the money]]”",
    actions: ["[[Pay ₹15,000]]", "Decline"],
    scam: true,
    notes: [
      "Your UPI PIN is only ever for sending money. You never need it, or anything else, to receive money.",
      "The button says Pay. This is a collect request: approving it takes ₹15,000 out of your account.",
    ],
    rule: "Receiving money needs nothing from you. If anything asks for your PIN, money is leaving.",
  },
  {
    id: "debit-alert",
    channel: "SMS",
    from: "AX-KAVBNK",
    context: "You paid for dinner with UPI a minute ago.",
    text: "[[Rs 1,240.00 debited from A/c XX4821 on 09-12-26 to dosacorner@kvbank]]. Avl bal Rs 18,512.30. [[Not you? Call the number on the back of your card.]] -Kaveri Bank",
    scam: false,
    notes: ["It matches the payment you just made, from your bank's named sender.", "It asks for nothing: no link, no PIN, no stranger's number. It points you to the number on your own card."],
    rule: "Real alerts inform; they don't ask. If a debit isn't yours, call the number on your card or in your bank's app.",
  },
  {
    id: "task-job",
    channel: "WhatsApp",
    from: "+44 7XXX XXXXXX",
    text: "Hi! I'm Neha from a digital marketing agency 😊 Part-time job: [[like YouTube videos and earn ₹150 per like]], [[₹3,000 to ₹8,000 a day]]. No experience needed. [[Message our HR on Telegram to start today.]]",
    scam: true,
    notes: [
      "Being paid to like videos is the hook. They really do pay a few small amounts at first, to win your trust.",
      "Easy money with no skills or interview is never real work.",
      "On Telegram come the 'premium tasks' that need a deposit first. Deposits grow, and none of it comes back.",
    ],
    rule: "A real job never asks you to pay to earn. Ignore and block unknown numbers offering easy income.",
  },
  {
    id: "digital-arrest",
    channel: "Video call",
    from: "“Cyber Crime Branch” (unknown number)",
    context: "A man in a police uniform, in what looks like a police station.",
    text: "A parcel booked with your Aadhaar contains drugs and fake passports. [[You are under digital arrest]]. [[Do not disconnect or tell anyone, even your family.]] To clear your name, [[transfer your savings to an RBI verification account]]. It will be returned in 24 hours.",
    scam: true,
    notes: [
      "There's no such thing as a 'digital arrest' in Indian law. Police, CBI, customs and ED never question or arrest anyone over a video call.",
      "Cutting you off from family is how they stop anyone telling you it's a scam.",
      "No agency, and not RBI, 'verifies' money by holding it. Money sent is gone within minutes.",
    ],
    rule: "Hang up. Call 1930, the national cybercrime helpline, and tell someone you trust.",
  },
  {
    id: "sip-reminder",
    channel: "SMS",
    from: "AD-SAPLNG",
    context: "You started a monthly SIP last year.",
    text: "[[Your SIP of Rs 5,000 in Sapling Flexi Cap Fund will be debited on 10-Dec-2026 through your bank mandate. No action needed.]] [[To view or change it, use the app or website you invested through.]]",
    scam: false,
    notes: ["It tells you something you expect, about a SIP you set up, and asks nothing of you.", "It sends you to the app you already use rather than to a link."],
    rule: "Genuine reminders don't need a reply. When in doubt, check in the app you already use.",
  },
  {
    id: "trading-club",
    channel: "WhatsApp group",
    from: "Bull Run Profit Club 📈 (you were added)",
    text: "Welcome to our [[SEBI-registered]] VIP club! Members are earning [[300% guaranteed returns in 30 days]] with our expert tips. [[Download our private trading app from this link]] and start with just ₹10,000.",
    scam: true,
    notes: [
      "Anyone can claim to be registered. Look the name up on SEBI's website; real advisers don't add strangers to groups.",
      "No real investment guarantees a return, let alone 300% in a month.",
      "Real brokers' apps are on the Play Store and App Store. Fake apps show made-up profits so you deposit more, then block withdrawals.",
    ],
    rule: "Guaranteed returns mean guaranteed scam. Invest only through a SEBI-registered broker's official app.",
  },
  {
    id: "otp-call",
    channel: "Phone call",
    from: "“Kaveri Bank card services” (unknown number)",
    text: "“Ma'am, we've stopped a suspicious ₹48,000 payment on your card. To cancel it, [[I'm sending you an OTP, please read it out to me]], [[quickly, before the payment goes through]].”",
    scam: true,
    notes: [
      "No bank employee ever asks for your OTP. An OTP approves a payment; reading it out is the same as paying.",
      "Hurry is the tool. They don't want you to stop, hang up and call your bank yourself.",
    ],
    rule: "Never share an OTP, PIN or CVV with anyone. Hang up and call the number on your card.",
  },
  {
    id: "login-otp",
    channel: "SMS",
    from: "AX-KAVBNK",
    context: "You're logging in to your bank app right now.",
    text: "[[482913 is your OTP to log in to Kaveri Bank Mobile.]] Valid for 3 minutes. [[Never share it with anyone, including bank staff.]]",
    scam: false,
    notes: ["You asked for it a moment ago, for something you're doing yourself.", "It warns you not to share it. Type it into the app yourself and nowhere else."],
    rule: "An OTP you asked for is fine to use yourself. One you didn't ask for means someone is trying your account.",
  },
  {
    id: "friend",
    channel: "WhatsApp",
    from: "Arjun (saved contact)",
    text: "Hey, are you free? [[I'm stuck at the airport and my UPI isn't working]]. [[Can you send ₹8,000 to this number? 98XXX XXXXX]] I'll return it tonight. [[Can't talk, my battery's about to die]] 🙏",
    scam: true,
    notes: [
      "A sudden emergency from a friend is a classic sign their account has been hacked.",
      "Money to a new number rather than your friend's own account.",
      "Stopping you from calling is the giveaway. A real friend would be glad you checked.",
    ],
    rule: "Call your friend on the number you already have before you send anything.",
  },
];

/** Split a message into plain text and numbered flagged phrases. */
export function splitFlags(text, start = 0) {
  const parts = [];
  let n = start;
  text.split(/(\[\[[^\]]+\]\])/).forEach((chunk) => {
    if (!chunk) return;
    const m = chunk.match(/^\[\[(.+)\]\]$/);
    parts.push(m ? { flag: ++n, text: m[1] } : { text: chunk });
  });
  return parts;
}

/** Kinds of scam covered, for the intro. */
export const SCAM_KINDS = ["Fake KYC links", "UPI collect requests", "Paid-task jobs", "“Digital arrest” calls", "Fake trading clubs", "OTP calls", "Hacked friends"];

export function scamRating(score, total = SCAMS.length) {
  if (score === total) return { title: "Scam-proof", line: "You caught every scam and trusted every genuine message." };
  if (score >= total - 2) return { title: "Sharp eye", line: "You'd catch nearly everything. Look at the ones you missed." };
  if (score >= total / 2) return { title: "Getting there", line: "Scammers would get you now and then. The five rules below stop most of them." };
  return { title: "Worth another go", line: "These scams fool thousands of careful people. Read the rules below, then try again." };
}

export const SCAM_RULES = [
  "Never share an OTP, PIN or CVV, with anyone.",
  "You never need a PIN to receive money.",
  "Police and agencies never arrest or fine anyone over a video call.",
  "Don't tap links in messages. Open the official app yourself.",
  "Urgent, secret or guaranteed? Stop and check with someone.",
];
