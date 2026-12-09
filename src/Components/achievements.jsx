// Achievements: level and XP, the streak calendar, ways to earn XP, badges,
// and certificates you can download or add to LinkedIn.

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Award, Check, Copy, Download, Flame, Lock, Trophy } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { toast } from "react-toastify";
import { useSession } from "../lib/session";
import { BADGE_ICONS } from "../lib/rewards";
import {
  BONUS,
  XP,
  badges as badgeList,
  certificateId,
  certificates as certificateList,
  dailyState,
  levelInfo,
  quizScores,
  QUIZ_PASS,
  recentDays,
  streak as streakOf,
  totalXp,
} from "../lib/progress";
import { LESSONS, cleanCompleted } from "../lib/lessons";
import { formatDate, todayISO } from "../lib/format";
import { profileCompleteness } from "../lib/money";
import { SITE_URL } from "../lib/meta";
import { drawMark } from "../lib/mark";
import { GuillocheBand, Medallion, Rosette } from "../ui/Guilloche";
import { cx, Notice, PageHeader, Panel, PanelTitle, ProgressBar, Spinner } from "../ui";

const TAU = Math.PI * 2;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/* ---------- The certificate, drawn on canvas for download ---------- */

function wave(ctx, from, to, at, { amp, length, phase, vertical }) {
  ctx.beginPath();
  for (let t = from; t <= to; t += 3) {
    const off = amp * Math.sin((TAU * t) / length + phase) + amp * 0.35 * Math.sin((TAU * t) / (length * 3.3) - phase);
    if (vertical) t === from ? ctx.moveTo(at + off, t) : ctx.lineTo(at + off, t);
    else t === from ? ctx.moveTo(t, at + off) : ctx.lineTo(t, at + off);
  }
  ctx.stroke();
}

function rosette(ctx, x, y, radius, { lines = 12, amp = 7, freq = 16, colors = ["#16775A", "#8174E0"], width = 1.3 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.lineWidth = width;
  for (let l = 0; l < lines; l++) {
    const phase = (l / lines) * TAU;
    ctx.strokeStyle = colors[l % colors.length];
    ctx.beginPath();
    for (let i = 0; i <= 720; i++) {
      const a = (i / 720) * TAU;
      const r = radius + amp * Math.sin(freq * a + phase);
      i === 0 ? ctx.moveTo(r * Math.cos(a), r * Math.sin(a)) : ctx.lineTo(r * Math.cos(a), r * Math.sin(a));
    }
    ctx.stroke();
  }
  ctx.restore();
}

function logoMark(ctx, x, y, size, { light = false } = {}) {
  drawMark(ctx, x, y, size, light ? { tile: false, colors: ["#FFFFFF", "#E3F2EC"], centre: "#F0A230" } : {});
}

async function drawCertificate({ name, level, date, id, total, avg }) {
  const W = 2000;
  const H = 1414;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  try {
    await Promise.all([
      document.fonts.load("700 120px Eczar"),
      document.fonts.load("600 40px 'Instrument Sans'"),
      document.fonts.load("400 34px 'Instrument Sans'"),
    ]);
  } catch {
    // Fall back to system fonts.
  }

  // Security paper with a faint engraved field.
  ctx.fillStyle = "#FBFBF7";
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.globalAlpha = 0.06;
  rosette(ctx, W / 2, H / 2 + 40, 520, { lines: 28, amp: 26, freq: 22, colors: ["#8174E0", "#16775A"], width: 1 });
  rosette(ctx, W / 2, H / 2 + 40, 300, { lines: 20, amp: 18, freq: 14, colors: ["#16775A", "#8174E0"], width: 1 });
  ctx.restore();

  // Engraved border bands.
  const m = 64;
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 9; i++) {
    const opts = { amp: 9, length: 96, phase: (i / 9) * TAU };
    ctx.strokeStyle = i % 2 ? "rgba(22,119,90,.75)" : "rgba(129,116,224,.75)";
    wave(ctx, m, W - m, m + 22, opts);
    wave(ctx, m, W - m, H - m - 22, opts);
    wave(ctx, m, H - m, m + 22, { ...opts, vertical: true });
    wave(ctx, m, H - m, W - m - 22, { ...opts, vertical: true });
  }
  ctx.strokeStyle = "#1F1A3D";
  ctx.lineWidth = 2;
  ctx.strokeRect(m + 52, m + 52, W - 2 * (m + 52), H - 2 * (m + 52));
  ctx.lineWidth = 0.8;
  ctx.strokeRect(m + 60, m + 60, W - 2 * (m + 60), H - 2 * (m + 60));
  for (const [cx, cy] of [
    [m + 22, m + 22],
    [W - m - 22, m + 22],
    [m + 22, H - m - 22],
    [W - m - 22, H - m - 22],
  ]) {
    ctx.fillStyle = "#FBFBF7";
    ctx.beginPath();
    ctx.arc(cx, cy, 40, 0, TAU);
    ctx.fill();
    rosette(ctx, cx, cy, 24, { lines: 10, amp: 10, freq: 7, width: 1.1 });
  }

  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  // Wordmark.
  ctx.font = "700 60px Eczar, Georgia, serif";
  const word = "Finfluent";
  const wordW = ctx.measureText(word).width;
  const markSize = 62;
  const startX = W / 2 - (wordW + markSize + 18) / 2;
  logoMark(ctx, startX, 196, markSize);
  ctx.fillStyle = "#1F1A3D";
  ctx.textAlign = "left";
  ctx.fillText(word, startX + markSize + 18, 246);
  ctx.textAlign = "center";

  ctx.fillStyle = "#5446C2";
  ctx.font = "600 38px 'Instrument Sans', system-ui, sans-serif";
  ctx.fillText("Certificate of completion", W / 2, 350);

  ctx.fillStyle = "#1F1A3D";
  ctx.font = "700 100px Eczar, Georgia, serif";
  ctx.fillText(`${level} money track`, W / 2, 478);

  ctx.fillStyle = "#5A5679";
  ctx.font = "400 34px 'Instrument Sans', system-ui, sans-serif";
  ctx.fillText("This certifies that", W / 2, 580);

  let size = 118;
  ctx.font = `700 ${size}px Eczar, Georgia, serif`;
  while (ctx.measureText(name).width > 1380 && size > 60) {
    size -= 4;
    ctx.font = `700 ${size}px Eczar, Georgia, serif`;
  }
  ctx.fillStyle = "#120E28";
  ctx.fillText(name, W / 2, 712);
  const nameW = Math.max(520, ctx.measureText(name).width + 120);
  ctx.strokeStyle = "rgba(22,119,90,.85)";
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 3; i++) wave(ctx, W / 2 - nameW / 2, W / 2 + nameW / 2, 752, { amp: 4, length: 60, phase: (i / 3) * TAU });

  ctx.fillStyle = "#3A3560";
  ctx.font = "400 36px 'Instrument Sans', system-ui, sans-serif";
  ctx.fillText(`completed all ${total} ${level.toLowerCase()} lessons on Finfluent and passed every quiz,`, W / 2, 846);
  ctx.fillText(`with an average quiz score of ${avg}%.`, W / 2, 900);

  // Seal.
  const sx = W / 2;
  const sy = 1110;
  rosette(ctx, sx, sy, 104, { lines: 14, amp: 9, freq: 18, colors: ["#F0A230", "#16775A"], width: 1.4 });
  ctx.fillStyle = "#16775A";
  ctx.beginPath();
  ctx.arc(sx, sy, 76, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = "rgba(95,211,168,.8)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(sx, sy, 66, 0, TAU);
  ctx.stroke();
  logoMark(ctx, sx - 44, sy - 44, 88, { light: true });

  // Date and ID.
  ctx.textAlign = "left";
  ctx.fillStyle = "#6E6A8A";
  ctx.font = "400 28px 'Instrument Sans', system-ui, sans-serif";
  ctx.fillText("Issued", 300, 1086);
  ctx.fillStyle = "#1F1A3D";
  ctx.font = "600 36px 'Instrument Sans', system-ui, sans-serif";
  ctx.fillText(formatDate(date, { day: "numeric", month: "long", year: "numeric" }), 300, 1134);

  ctx.textAlign = "right";
  ctx.fillStyle = "#6E6A8A";
  ctx.font = "400 28px 'Instrument Sans', system-ui, sans-serif";
  ctx.fillText("Certificate ID", W - 300, 1086);
  ctx.fillStyle = "#1F1A3D";
  ctx.font = "600 36px 'Instrument Sans', system-ui, sans-serif";
  ctx.fillText(id, W - 300, 1134);

  ctx.textAlign = "center";
  ctx.fillStyle = "#6E6A8A";
  ctx.font = "400 26px 'Instrument Sans', system-ui, sans-serif";
  ctx.fillText("finfluent.tech", W / 2, 1268);
  return canvas;
}

function linkedInUrl({ level, date, id }) {
  const d = new Date(date);
  const q = new URLSearchParams({
    startTask: "CERTIFICATION_NAME",
    name: `${level} Money Track`,
    organizationName: "Finfluent",
    issueYear: String(d.getFullYear()),
    issueMonth: String(d.getMonth() + 1),
    certUrl: `${SITE_URL}/learn`,
    certId: id,
  });
  return `https://www.linkedin.com/profile/add?${q}`;
}

/* ---------- Page pieces ---------- */

function ActivityCalendar({ profile }) {
  const today = todayISO();
  const weekday = (new Date().getDay() + 6) % 7; // Monday first
  const days = recentDays(profile, 15 * 7 + weekday + 1, today);
  const cells = [...days, ...Array(6 - weekday).fill(null)];
  const weeks = Array.from({ length: 16 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
  const active = days.filter((d) => d.points > 0).length;
  const shade = (p) =>
    p <= 0 ? "bg-white/[0.07]" : p < 20 ? "bg-note-bright/30" : p < 60 ? "bg-note-bright/55" : p < 120 ? "bg-note-bright/80" : "bg-note-bright";

  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[15px] font-semibold text-paper">Activity</p>
        <p className="text-[14px] text-ink-200">
          {active} active {active === 1 ? "day" : "days"} in 16 weeks
        </p>
      </div>
      <div className="mt-3 overflow-x-auto pb-1">
        <div className="inline-grid grid-flow-col gap-[5px]" role="img" aria-label={`Activity calendar: ${active} active days in the last 16 weeks`}>
          {weeks.map((week, w) => {
            const first = week.find(Boolean);
            const month = first ? new Date(first.date).getMonth() : null;
            const prev = w > 0 ? weeks[w - 1].find(Boolean) : null;
            const label = first && (!prev || new Date(prev.date).getMonth() !== month) ? MONTHS[month] : "";
            return (
              <div key={w} className="grid gap-[5px]">
                <span className="h-4 text-[12px] leading-4 text-ink-300">{label}</span>
                {week.map((d, i) =>
                  d ? (
                    <span
                      key={i}
                      title={`${formatDate(d.date)}: ${d.points ? `${d.points} XP` : "no activity"}`}
                      className={cx("h-[15px] w-[15px] rounded-[4px]", shade(d.points), d.date === today && "ring-1 ring-paper/70")}
                    />
                  ) : (
                    <span key={i} className="h-[15px] w-[15px]" />
                  )
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-2 flex items-center gap-1.5 text-[13px] text-ink-300" aria-hidden="true">
        Less
        {[0, 10, 40, 90, 150].map((p) => (
          <span key={p} className={cx("h-[12px] w-[12px] rounded-[3px]", shade(p))} />
        ))}
        More
      </div>
    </div>
  );
}

const EARN = [
  { label: "Finish a lesson", xp: XP.lesson, to: "/lessons" },
  { label: "Each correct quiz answer", xp: XP.quizAnswer, to: "/lessons" },
  { label: "Earn a certificate", xp: XP.certificate, to: "#certificates" },
  { label: "Answer the daily question", xp: BONUS["daily-correct"].xp, kind: "daily-correct", group: "daily", note: "5 XP for trying", to: "/dashboard" },
  { label: "Log an expense", xp: BONUS.expense.xp, kind: "expense", to: "/finances" },
  { label: "Make a practice trade", xp: BONUS.trade.xp, kind: "trade", to: "/practice" },
  { label: "Add money to a goal", xp: BONUS["goal-deposit"].xp, kind: "goal-deposit", to: "/goals" },
  { label: "Ask the AI coach", xp: BONUS.coach.xp, kind: "coach", to: "/chatbot" },
  { label: "Create a savings goal", xp: XP.goal, to: "/goals", note: "up to 5 goals" },
  { label: "Take the personality quiz", xp: XP.personality, to: "/personality", once: "personality" },
  { label: "Complete your profile", xp: XP.profile, to: "/profile", once: "profile" },
];

function WaysToEarn({ profile }) {
  const daily = dailyState(profile);
  return (
    <Panel className="p-6">
      <PanelTitle title="Ways to earn XP" description="Daily actions reset at midnight." />
      <ul className="mt-4 divide-y divide-ink-100">
        {EARN.map((e) => {
          const rule = e.kind ? BONUS[e.kind] : null;
          const used = rule ? daily.counts[rule.group ?? e.kind] ?? 0 : 0;
          const maxed = rule && used >= rule.cap;
          const doneOnce = (e.once === "personality" && !!profile.personality?.type) || (e.once === "profile" && profileCompleteness(profile) === 100);
          const Row = e.to.startsWith("#") ? "a" : Link;
          const linkProps = e.to.startsWith("#") ? { href: e.to } : { to: e.to };
          return (
            <li key={e.label}>
              <Row {...linkProps} className="flex items-center justify-between gap-3 py-3 text-[15px] hover:text-lavender-dark">
                <span className="min-w-0">
                  <span className="font-medium">{e.label}</span>
                  {(rule || e.note) && (
                    <span className="block text-[14px] text-ink-500">
                      {rule ? `${rule.cap === 1 ? "Once a day" : `Up to ${rule.cap} a day`}${e.note ? `, ${e.note}` : ""}` : e.note}
                    </span>
                  )}
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  {rule && (
                    <span className={cx("figures text-[14px]", maxed ? "text-note-dark" : "text-ink-500")}>
                      {maxed ? <Check className="inline h-4 w-4" aria-label="Done today" /> : `${used}/${rule.cap} today`}
                    </span>
                  )}
                  {doneOnce && <Check className="h-4 w-4 text-note-dark" aria-label="Done" />}
                  <span className="tag bg-marigold-tint text-marigold-dark">+{e.xp}</span>
                </span>
              </Row>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

function CertificatePreview({ level, name, locked }) {
  return (
    <div className={cx("relative overflow-hidden rounded-control border border-ink-100 bg-[#FBFBF7]", locked && "grayscale")} style={{ aspectRatio: "1.414" }} aria-hidden="true">
      <GuillocheBand className="absolute inset-x-0 top-0 h-5 w-full" color="#8174E0" opacity={0.5} lines={6} />
      <GuillocheBand className="absolute inset-x-0 bottom-0 h-5 w-full" color="#16775A" opacity={0.5} lines={6} />
      <div className="absolute inset-0 grid place-items-center opacity-[0.08]">
        <Rosette className="h-[150%] w-[150%]" />
      </div>
      <div className="relative flex h-full flex-col items-center justify-center px-4 text-center">
        <p className="text-[12px] font-semibold text-lavender-dark">Certificate of completion</p>
        <p className="mt-1 font-display text-[19px] font-bold leading-tight text-ink">{level} money track</p>
        <p className="mt-2 text-[12px] text-ink-500">This certifies that</p>
        <p className="mt-0.5 max-w-full truncate font-display text-[17px] font-bold text-ink-950">{name || "Your name"}</p>
        <span className="mt-2 grid h-8 w-8 place-items-center rounded-full bg-note text-white ring-4 ring-marigold/40">
          <Award className="h-4 w-4" />
        </span>
      </div>
      {locked && (
        <div className="absolute inset-0 grid place-items-center bg-paper/55">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-lift">
            <Lock className="h-5 w-5 text-ink-500" />
          </span>
        </div>
      )}
    </div>
  );
}

function CertificateCard({ cert, name, uid, date, scores, done }) {
  const [busy, setBusy] = useState(false);
  const id = certificateId(uid || "guest", cert.level);
  const lessons = LESSONS.filter((l) => l.level === cert.level);
  const next = lessons.find((l) => !done.has(l.id) || (scores[l.id] ?? 0) < QUIZ_PASS);
  const ready = cert.earned && name;

  const download = async () => {
    setBusy(true);
    try {
      const canvas = await drawCertificate({ name, level: cert.level, date: date || todayISO(), id, total: cert.total, avg: cert.avg });
      const blob = await new Promise((r) => canvas.toBlob(r, "image/png"));
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `finfluent-${cert.level.toLowerCase()}-certificate.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    } catch {
      toast.error("The certificate couldn't be created. Try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Panel className="flex flex-col p-5">
      <CertificatePreview level={cert.level} name={name} locked={!cert.earned} />
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-sans text-[17px] font-semibold tracking-normal">{cert.level} track</h3>
          <p className="mt-0.5 text-[14.5px] text-ink-500">
            {cert.earned
              ? `Earned ${formatDate(date || todayISO())}. Average quiz score ${cert.avg}%.`
              : `${cert.finished} of ${cert.total} lessons finished, ${cert.passed} of ${cert.total} quizzes passed`}
          </p>
        </div>
        {cert.earned && <span className="tag shrink-0 bg-note-tint text-note-dark">+{XP.certificate} XP</span>}
      </div>
      {cert.earned ? (
        <div className="mt-4 space-y-2">
          <div className="grid gap-2">
            <button type="button" className="btn btn-primary btn-sm" onClick={download} disabled={!ready || busy}>
              {busy ? <Spinner /> : <Download className="h-4 w-4" aria-hidden="true" />} Download certificate
            </button>
            <a
              href={ready ? linkedInUrl({ level: cert.level, date: date || todayISO(), id }) : undefined}
              target="_blank"
              rel="noreferrer"
              aria-disabled={!ready}
              className={cx("btn btn-secondary btn-sm", !ready && "pointer-events-none opacity-50")}
            >
              <FaLinkedin className="h-4 w-4 text-[#0A66C2]" aria-hidden="true" /> Add to LinkedIn
            </a>
          </div>
          <button
            type="button"
            className="flex w-full items-center justify-center gap-1.5 rounded-control py-1.5 text-[13.5px] text-ink-500 hover:bg-ink-50"
            onClick={() => navigator.clipboard?.writeText(id).then(() => toast.success("Certificate ID copied."))}
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" /> ID {id}
          </button>
        </div>
      ) : (
        <div className="mt-4">
          <ProgressBar value={(cert.finished + cert.passed) / (cert.total * 2)} tone="lavender" label={`${cert.level} certificate progress`} />
          {next && (
            <Link to={`/learn/${next.slug}`} className="btn btn-secondary btn-sm mt-4 w-full">
              {done.has(next.id) ? `Retake the “${next.title}” quiz` : `Continue with ${next.title}`}
            </Link>
          )}
        </div>
      )}
    </Panel>
  );
}

function BadgeCard({ badge }) {
  const Icon = BADGE_ICONS[badge.id] ?? Award;
  const amount = badge.need === 100 ? `${Math.round(badge.have)}%` : `${Math.min(badge.have, badge.need)} of ${badge.need}`;
  return (
    <li className={cx("flex items-start gap-4 rounded-panel border p-4", badge.earned ? "border-ink-100 bg-white" : "border-dashed border-ink-200 bg-paper")}>
      <Medallion icon={Icon} tone={badge.tone} locked={!badge.earned} size={60} />
      <div className="min-w-0 flex-1">
        <p className={cx("font-semibold", !badge.earned && "text-ink-600")}>{badge.title}</p>
        <p className="mt-0.5 text-[14.5px] text-ink-500">{badge.body}</p>
        {!badge.earned && (
          <div className="mt-2.5 flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-100">
              <div className="h-full rounded-full bg-ink-300" style={{ width: `${badge.progress * 100}%` }} />
            </div>
            <span className="figures shrink-0 text-[13px] text-ink-500">{amount}</span>
          </div>
        )}
      </div>
    </li>
  );
}

export default function Achievements() {
  const { user, profile, updateProfile } = useSession();
  const xp = totalXp(profile);
  const info = levelInfo(xp);
  const s = streakOf(profile);
  const allBadges = useMemo(() => badgeList(profile), [profile]);
  const certs = useMemo(() => certificateList(profile), [profile]);
  const scores = quizScores(profile);
  const done = new Set(cleanCompleted(profile.completedLessonIds));
  const name = (profile.name || user?.displayName || "").trim();
  const earnedCount = allBadges.filter((b) => b.earned).length;

  // Certificates earned before dates were recorded get today's date, once.
  useEffect(() => {
    const missing = certs.filter((c) => c.earned && !profile.certificateDates?.[c.level]);
    if (!missing.length) return;
    const dates = { ...(profile.certificateDates || {}) };
    missing.forEach((c) => (dates[c.level] = todayISO()));
    updateProfile({ certificateDates: dates }).catch(() => {});
  }, [certs, profile.certificateDates, updateProfile]);

  const groups = ["Learning", "Habits", "Money", "Investing", "You"];

  return (
    <div>
      <PageHeader title="Achievements" description="Your level, streak, badges and certificates. Everything you do here counts." />

      <section className="grain relative overflow-hidden rounded-panel bg-ink-950 text-paper" aria-label="Level and streak">
        <div className="pointer-events-none absolute -bottom-64 -left-48 w-[560px] opacity-[0.14]" aria-hidden="true">
          <Rosette />
        </div>
        <div className="relative grid gap-8 p-6 sm:p-8 xl:grid-cols-[1fr_auto] xl:items-center">
          <div>
            <div className="flex items-center gap-5">
              <span className="relative inline-grid place-items-center">
                <Medallion tone="marigold" size={92} />
                <span className="numeral absolute text-[30px] text-white">{info.level}</span>
              </span>
              <div>
                <p className="text-[15px] text-ink-200">Level {info.level} of 10</p>
                <h2 className="text-[34px] font-bold leading-tight text-paper sm:text-[44px]">{info.title}</h2>
              </div>
            </div>
            <div className="mt-7 max-w-lg">
              <div className="flex items-baseline justify-between gap-3 text-[15px]">
                <span className="numeral text-[22px] text-paper">{xp.toLocaleString()} XP</span>
                <span className="text-ink-200">{info.next ? `${info.toNext.toLocaleString()} XP to ${info.next.title}` : "Top level reached"}</span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-marigold to-marigold-light transition-[width] duration-700" style={{ width: `${info.progress * 100}%` }} />
              </div>
            </div>
            <dl className="mt-7 grid max-w-lg grid-cols-3 gap-4">
              <div>
                <dt className="text-[14px] text-ink-300">Streak</dt>
                <dd className="mt-1 flex items-center gap-1.5">
                  <Flame className={cx("h-5 w-5", s.current ? "text-marigold" : "text-ink-400")} style={s.current ? { animation: "flame 1.6s ease-in-out infinite" } : undefined} aria-hidden="true" />
                  <span className="numeral text-[22px]">{s.current}</span>
                  <span className="text-[14px] text-ink-200">{s.current === 1 ? "day" : "days"}</span>
                </dd>
              </div>
              <div>
                <dt className="text-[14px] text-ink-300">Best streak</dt>
                <dd className="mt-1">
                  <span className="numeral text-[22px]">{s.best}</span> <span className="text-[14px] text-ink-200">{s.best === 1 ? "day" : "days"}</span>
                </dd>
              </div>
              <div>
                <dt className="text-[14px] text-ink-300">Badges</dt>
                <dd className="mt-1">
                  <span className="numeral text-[22px]">{earnedCount}</span> <span className="text-[14px] text-ink-200">of {allBadges.length}</span>
                </dd>
              </div>
            </dl>
            {!s.activeToday && (
              <p className="mt-5 text-[15px] text-ink-200">
                {s.current ? "Do one thing today to keep your streak going." : "Learn, log or save something today to start a streak."}
              </p>
            )}
          </div>
          <ActivityCalendar profile={profile} />
        </div>
      </section>

      <section id="certificates" aria-labelledby="certs-title" className="mt-10 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
          <h2 id="certs-title" className="text-[26px] font-bold">
            Certificates
          </h2>
          <p className="text-[15px] text-ink-500">Finish every lesson in a track and pass its quizzes to earn one.</p>
        </div>
        {!name && certs.some((c) => c.earned) && (
          <Notice tone="info" className="mt-4">
            Add your name to your{" "}
            <Link to="/profile" className="font-semibold underline underline-offset-4">
              profile
            </Link>{" "}
            so it appears on your certificates.
          </Notice>
        )}
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {certs.map((c) => (
            <CertificateCard key={c.level} cert={c} name={name} uid={user?.uid} date={profile.certificateDates?.[c.level]} scores={scores} done={done} />
          ))}
        </div>
      </section>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <section aria-labelledby="badges-title" className="min-w-0">
          <div className="flex items-end justify-between gap-3">
            <h2 id="badges-title" className="text-[26px] font-bold">
              Badges
            </h2>
            <p className="flex items-center gap-1.5 text-[15px] text-ink-500">
              <Trophy className="h-4 w-4 text-marigold" aria-hidden="true" /> {earnedCount} of {allBadges.length} earned
            </p>
          </div>
          <div className="mt-4 space-y-8">
            {groups.map((g) => {
              const list = allBadges.filter((b) => b.group === g).sort((a, b) => Number(b.earned) - Number(a.earned) || b.progress - a.progress);
              return (
                <div key={g}>
                  <h3 className="font-sans text-[15px] font-semibold tracking-normal text-ink-600">{g}</h3>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                    {list.map((b) => (
                      <BadgeCard key={b.id} badge={b} />
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
        <div className="lg:sticky lg:top-8">
          <WaysToEarn profile={profile} />
        </div>
      </div>
    </div>
  );
}
