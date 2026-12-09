// Icons for calculators and personalities, kept out of lib/ so the data
// stays React-free.
import { Compass, Hourglass, Landmark, Layers, Percent, PieChart, ShieldCheck, Sprout, Sun, Target, Telescope, TrendingUp } from "lucide-react";

export const TOOL_ICONS = {
  "sip-calculator": TrendingUp,
  "compound-interest-calculator": Sprout,
  "goal-planner": Target,
  "emi-calculator": Landmark,
  "emergency-fund-calculator": ShieldCheck,
  "retirement-calculator": Hourglass,
  "inflation-calculator": Percent,
  "budget-planner": PieChart,
};

export const PERSONALITY_ICONS = { guardian: ShieldCheck, builder: Layers, explorer: Compass, freeSpirit: Sun, dreamer: Telescope };
