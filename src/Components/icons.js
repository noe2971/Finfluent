// Icons for calculators and personalities, kept out of lib/ so the data
// stays React-free.
import { BadgeIndianRupee, Compass, Hourglass, Landmark, Layers, Percent, PieChart, PiggyBank, ReceiptIndianRupee, ShieldCheck, Sprout, Sun, Target, Telescope, TrendingDown, TrendingUp } from "lucide-react";

export const TOOL_ICONS = {
  "sip-calculator": TrendingUp,
  "compound-interest-calculator": Sprout,
  "goal-planner": Target,
  "emi-calculator": Landmark,
  "emergency-fund-calculator": ShieldCheck,
  "retirement-calculator": Hourglass,
  "inflation-calculator": Percent,
  "budget-planner": PieChart,
  "income-tax-calculator": ReceiptIndianRupee,
  "fd-calculator": PiggyBank,
  "ppf-calculator": BadgeIndianRupee,
  "debt-payoff-calculator": TrendingDown,
};

export const PERSONALITY_ICONS = { guardian: ShieldCheck, builder: Layers, explorer: Compass, freeSpirit: Sun, dreamer: Telescope };
