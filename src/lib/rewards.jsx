// Rewarding actions: saves the action and its XP together, then announces
// new XP, levels and badges with a toast (and confetti for the big moments).

import { useCallback } from "react";
import { toast } from "react-toastify";
import {
  ArrowLeftRight,
  Award,
  CalendarCheck,
  Fingerprint,
  Flag,
  Flame,
  Footprints,
  GraduationCap,
  MessageCircleQuestion,
  PartyPopper,
  PieChart,
  Receipt,
  ShieldAlert,
  ShieldCheck,
  Target,
  Trophy,
  UserRoundCheck,
  Wallet,
} from "lucide-react";
import { useSession } from "./session";
import { badges, certificates, levelInfo, rewardPatch, totalXp } from "./progress";
import { todayISO } from "./format";
import { Medallion } from "../ui/Guilloche";

export const BADGE_ICONS = {
  "first-lesson": Footprints,
  "quiz-ace": Target,
  scholar: GraduationCap,
  curious: MessageCircleQuestion,
  "cert-beginner": Award,
  "cert-intermediate": Award,
  "cert-advanced": Award,
  "streak-3": Flame,
  "streak-7": Flame,
  "streak-30": CalendarCheck,
  "budget-set": Wallet,
  bookkeeper: Receipt,
  "goal-setter": Flag,
  "goal-reached": PartyPopper,
  "safety-net": ShieldCheck,
  "first-trade": ArrowLeftRight,
  diversified: PieChart,
  "scam-spotter": ShieldAlert,
  "self-aware": Fingerprint,
  "all-about-you": UserRoundCheck,
};

/** A burst of confetti in the brand colours. Skipped when motion is reduced. */
export function celebrate() {
  if (typeof window === "undefined" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#8174E0", "#5FD3A8", "#F0A230", "#F2A7B4", "#B3A9F5", "#16775A"];
  const root = document.createElement("div");
  root.setAttribute("aria-hidden", "true");
  root.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden";
  for (let i = 0; i < 90; i++) {
    const piece = document.createElement("span");
    const size = 6 + Math.random() * 7;
    piece.style.cssText = [
      "position:absolute",
      `left:${Math.random() * 100}%`,
      "top:0",
      `width:${size}px`,
      `height:${size * 0.45}px`,
      `background:${colors[i % colors.length]}`,
      "border-radius:1px",
      `--drift:${(Math.random() - 0.5) * 280}px`,
      `--spin:${(Math.random() * 2 - 1) * 760}deg`,
      `animation:confetti-fall ${1.8 + Math.random() * 1.5}s cubic-bezier(.2,.6,.35,1) ${Math.random() * 0.35}s forwards`,
    ].join(";");
    root.appendChild(piece);
  }
  document.body.appendChild(root);
  setTimeout(() => root.remove(), 4000);
}

function XpToast({ xp, label }) {
  return (
    <div className="flex items-center gap-3">
      <span className="tag bg-marigold-tint text-marigold-dark">+{xp} XP</span>
      <span className="font-medium">{label}</span>
    </div>
  );
}

function LevelToast({ info }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-marigold text-white" style={{ animation: "pop .5s ease-out" }}>
        <Trophy className="h-5 w-5" aria-hidden="true" />
      </span>
      <div>
        <p className="font-semibold">Level {info.level} reached</p>
        <p className="text-sm text-ink-500">You’re now a {info.title.toLowerCase()}.</p>
      </div>
    </div>
  );
}

function BadgeToast({ badge }) {
  return (
    <div className="flex items-center gap-3">
      <Medallion icon={BADGE_ICONS[badge.id] ?? Award} tone={badge.tone} size={44} />
      <div>
        <p className="font-semibold">Badge earned: {badge.title}</p>
        <p className="text-sm text-ink-500">{badge.body}</p>
      </div>
    </div>
  );
}

/**
 * reward(kind, { points, label, extra, question })
 *   kind    a BONUS key ("expense", "coach", "daily-correct"…) or any label for derived XP
 *   points  derived XP the action adds (so the day counts towards the streak)
 *   extra   the action's own profile changes, saved in the same write
 * Throws if the save fails, so the caller can undo its optimistic update.
 */
export function useRewards() {
  const { user, getProfile, updateProfile } = useSession();

  const reward = useCallback(
    async (kind, { points = 0, label, extra, question } = {}) => {
      if (!user) return { gained: 0 };
      const before = getProfile();
      const result = rewardPatch(before, kind, { points, question });
      const patch = { ...(result?.patch ?? {}), ...(extra ?? {}) };
      if (Object.keys(patch).length === 0) return { gained: 0 };

      // Date-stamp any certificate this action completes.
      const hadCert = new Set(certificates(before).filter((c) => c.earned).map((c) => c.level));
      const newCerts = certificates({ ...before, ...patch }).filter((c) => c.earned && !hadCert.has(c.level) && !before.certificateDates?.[c.level]);
      if (newCerts.length) {
        patch.certificateDates = { ...(before.certificateDates || {}) };
        newCerts.forEach((c) => (patch.certificateDates[c.level] = todayISO()));
      }

      const xpBefore = totalXp(before);
      const earnedBefore = new Set(badges(before).filter((b) => b.earned).map((b) => b.id));
      await updateProfile(patch);

      const after = getProfile();
      const xpAfter = totalXp(after);
      const gained = xpAfter - xpBefore;
      if (gained > 0 && label !== false) toast(<XpToast xp={gained} label={label || "Nice work"} />, { autoClose: 2600 });

      const levelBefore = levelInfo(xpBefore).level;
      const levelAfter = levelInfo(xpAfter);
      const fresh = badges(after).filter((b) => b.earned && !earnedBefore.has(b.id));
      fresh.forEach((b) => toast(<BadgeToast badge={b} />, { autoClose: 5000 }));
      if (levelAfter.level > levelBefore) toast(<LevelToast info={levelAfter} />, { autoClose: 5000 });
      if (levelAfter.level > levelBefore || fresh.length) celebrate();
      return { gained };
    },
    [user, getProfile, updateProfile]
  );

  return { reward };
}
