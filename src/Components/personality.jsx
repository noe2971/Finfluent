// The money personality quiz at /personality. Eight questions, a result
// with strengths, watch-outs and next steps, and a shareable image card.
// A shared link (?result=builder) opens straight onto that result.

import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, Check, Download, Link2, Share2, TriangleAlert } from "lucide-react";
import { toast } from "react-toastify";
import { useSession } from "../lib/session";
import { useRewards } from "../lib/rewards";
import { QUESTIONS, TYPES, TYPE_ORDER, scorePersonality } from "../lib/personality";
import { usePageMeta, SITE_URL } from "../lib/meta";
import { saveVisitorPersonality, visitorPersonality } from "../lib/visitor";
import { MoireField, Medallion } from "../ui/Guilloche";
import { cx } from "../ui";
import { PERSONALITY_ICONS } from "./icons";

const TONE_HEX = { note: "#5FD3A8", lavender: "#B3A9F5", rose: "#F2A7B4", marigold: "#FFC871", ink: "#D3D2DE" };
const TONE_DEEP = { note: "#16775A", lavender: "#5446C2", rose: "#C0394F", marigold: "#C47A12", ink: "#3A3560" };

/** Draw a 1080×1080 share card for a result. */
async function drawCard(type) {
  const t = TYPES[type];
  const size = 1080;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  try {
    await Promise.all([document.fonts.load("700 120px Eczar"), document.fonts.load("600 40px 'Instrument Sans'"), document.fonts.load("400 34px 'Instrument Sans'")]);
  } catch {
    // Fall back to system fonts.
  }

  ctx.fillStyle = "#120E28";
  ctx.fillRect(0, 0, size, size);

  // Engraved rings, bottom right.
  const rings = [
    { radius: 420, amp: 16, freq: 48, lines: 12, color: "#8174E0", alpha: 0.35 },
    { radius: 320, amp: 30, freq: 28, lines: 14, color: "#2FA47F", alpha: 0.32 },
    { radius: 200, amp: 46, freq: 16, lines: 16, color: TONE_HEX[t.tone], alpha: 0.3 },
  ];
  ctx.save();
  ctx.translate(size * 0.82, size * 0.78);
  ctx.lineWidth = 1.1;
  for (const ring of rings) {
    ctx.strokeStyle = ring.color;
    ctx.globalAlpha = ring.alpha;
    for (let l = 0; l < ring.lines; l++) {
      const phase = (l / ring.lines) * Math.PI * 2;
      ctx.beginPath();
      for (let i = 0; i <= 720; i++) {
        const a = (i / 720) * Math.PI * 2;
        const r = ring.radius + ring.amp * Math.sin(ring.freq * a + phase);
        const x = r * Math.cos(a);
        const y = r * Math.sin(a);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }
  ctx.restore();
  ctx.globalAlpha = 1;

  // Wordmark.
  ctx.fillStyle = "#F2F3EF";
  ctx.font = "700 48px Eczar, Georgia, serif";
  ctx.fillText("Finfluent", 88, 130);

  // Medallion: an engraved ring around a solid disc.
  ctx.save();
  ctx.translate(160, 330);
  ctx.lineWidth = 1.4;
  for (let l = 0; l < 10; l++) {
    const phase = (l / 10) * Math.PI * 2;
    ctx.strokeStyle = l % 2 ? TONE_HEX[t.tone] : TONE_DEEP[t.tone];
    ctx.beginPath();
    for (let i = 0; i <= 360; i++) {
      const a = (i / 360) * Math.PI * 2;
      const r = 70 + 5 * Math.sin(18 * a + phase);
      if (i === 0) ctx.moveTo(r * Math.cos(a), r * Math.sin(a));
      else ctx.lineTo(r * Math.cos(a), r * Math.sin(a));
    }
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 50, 0, Math.PI * 2);
  ctx.fillStyle = TONE_DEEP[t.tone];
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, 16, 0, Math.PI * 2);
  ctx.fillStyle = TONE_HEX[t.tone];
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = "#B4B2C5";
  ctx.font = "600 40px 'Instrument Sans', system-ui, sans-serif";
  ctx.fillText("My money personality is", 88, 500);

  ctx.fillStyle = "#F2F3EF";
  ctx.font = "700 124px Eczar, Georgia, serif";
  const words = t.name.split(" ");
  // "The Free Spirit" may need two lines.
  const line1 = ctx.measureText(t.name).width > 900 ? words.slice(0, 2).join(" ") : t.name;
  const line2 = line1 === t.name ? null : words.slice(2).join(" ");
  ctx.fillText(line1, 82, 640);
  if (line2) ctx.fillText(line2, 82, 770);

  ctx.fillStyle = TONE_HEX[t.tone];
  ctx.font = "600 46px 'Instrument Sans', system-ui, sans-serif";
  ctx.fillText(t.tagline, 88, line2 ? 860 : 735);

  ctx.fillStyle = "#D3D2DE";
  ctx.font = "400 34px 'Instrument Sans', system-ui, sans-serif";
  ctx.fillText("Find yours: finfluent.tech/personality", 88, 990);

  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}

function Result({ type, mix, shared, onRetake }) {
  const t = TYPES[type];
  const { user } = useSession();
  const [copied, setCopied] = useState(false);
  const link = `${SITE_URL}/personality?result=${type}`;

  const shareImage = async () => {
    const blob = await drawCard(type);
    if (!blob) return;
    const file = new File([blob], `finfluent-${type}.png`, { type: "image/png" });
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: `I'm ${t.name}`, text: `My money personality: ${t.name}. Find yours: ${link}` });
        return;
      }
    } catch (error) {
      if (error?.name === "AbortError") return;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Couldn't copy the link.");
    }
  };

  return (
    <div style={{ animation: "fade-up .6s ease-out both" }}>
      <div className="grain relative overflow-hidden rounded-panel bg-ink-950 px-6 py-10 text-paper sm:px-10 sm:py-14">
        <MoireField x="85%" y="70%" />
        <div className="relative flex flex-col gap-8 sm:flex-row sm:items-center">
          <div style={{ animation: "pop .7s ease-out .15s both" }}>
            <Medallion icon={PERSONALITY_ICONS[type]} tone={t.tone} size={132} />
          </div>
          <div>
            <p className="text-[17px] text-ink-200">{shared ? "Their money personality is" : "Your money personality is"}</p>
            <h1 className="mt-1 text-[48px] font-bold leading-none tracking-[-0.025em] text-paper sm:text-[68px]">{t.name}</h1>
            <p className="mt-3 text-[20px] font-semibold" style={{ color: TONE_HEX[t.tone] }}>
              {t.tagline}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="panel p-6 sm:p-8">
          <p className="max-w-prose text-[17px] leading-relaxed text-ink-800">{t.summary}</p>
          <div className="mt-7 grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="font-sans text-[16px] font-semibold tracking-normal">Your strengths</h2>
              <ul className="mt-3 space-y-2.5">
                {t.strengths.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-[15.5px] text-ink-700">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-note" strokeWidth={3} aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-sans text-[16px] font-semibold tracking-normal">Watch out for</h2>
              <ul className="mt-3 space-y-2.5">
                {t.watchOuts.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-[15.5px] text-ink-700">
                    <TriangleAlert className="mt-1 h-4 w-4 shrink-0 text-marigold-dark" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {mix && (
            <div className="mt-8 border-t border-ink-100 pt-6">
              <h2 className="font-sans text-[16px] font-semibold tracking-normal">Your mix</h2>
              <ul className="mt-4 space-y-3">
                {mix.map((m) => (
                  <li key={m.type} className="grid grid-cols-[120px_1fr_44px] items-center gap-3 text-[15px]">
                    <span className="text-ink-700">{TYPES[m.type].name.replace("The ", "")}</span>
                    <span className="h-2.5 overflow-hidden rounded-full bg-ink-100">
                      <span className="block h-full rounded-full" style={{ width: `${m.share}%`, background: TONE_DEEP[TYPES[m.type].tone] }} />
                    </span>
                    <span className="figures text-right font-semibold">{m.share}%</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="panel p-6">
            <h2 className="font-sans text-[16px] font-semibold tracking-normal">Your next steps</h2>
            <ul className="mt-3 divide-y divide-ink-100">
              {t.next.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="flex items-center justify-between gap-3 py-3 text-[15.5px] font-medium text-ink hover:text-lavender-dark">
                    {n.label}
                    <span aria-hidden="true" className="text-ink-300">
                      ›
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {!shared && (
            <div className="panel p-6">
              <h2 className="font-sans text-[16px] font-semibold tracking-normal">Share your result</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={shareImage} className="btn btn-primary btn-sm">
                  {typeof navigator !== "undefined" && navigator.canShare ? <Share2 className="h-4 w-4" aria-hidden="true" /> : <Download className="h-4 w-4" aria-hidden="true" />}
                  Share image
                </button>
                <button type="button" onClick={copyLink} className="btn btn-secondary btn-sm">
                  {copied ? <Check className="h-4 w-4 text-note" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
                  {copied ? "Copied" : "Copy link"}
                </button>
              </div>
            </div>
          )}
          {!user && (
            <div className="rounded-panel bg-lavender-tint p-6">
              <p className="font-semibold">{shared ? "What's yours?" : "Save your result"}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-700">
                {shared ? "Take the 2-minute quiz and find out." : "Create a free account to keep your result, earn XP and get a plan that fits your personality."}
              </p>
              {shared ? (
                <button type="button" onClick={onRetake} className="btn btn-money btn-sm mt-4">
                  Take the quiz
                </button>
              ) : (
                <Link to="/login" state={{ mode: "signup" }} className="btn btn-money btn-sm mt-4">
                  Create a free account
                </Link>
              )}
            </div>
          )}
          {!shared && (
            <button type="button" onClick={onRetake} className="btn btn-ghost w-full">
              Retake the quiz
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Personality() {
  const { user, profile } = useSession();
  const { reward } = useRewards();
  const [params, setParams] = useSearchParams();
  const sharedType = params.get("result");
  const saved = user ? profile?.personality : visitorPersonality();
  const [stage, setStage] = useState(() => (sharedType && TYPES[sharedType] ? "shared" : saved?.type && TYPES[saved.type] ? "saved" : "intro"));
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState([]);
  const [result, setResult] = useState(null);

  usePageMeta({
    title: "What's your money personality?",
    description: "Eight quick questions to find your money personality: Guardian, Builder, Explorer, Free Spirit or Dreamer, and what to do next.",
    path: "/personality",
  });

  useEffect(() => {
    if (stage === "questions" || stage === "result") window.scrollTo({ top: 0, behavior: "smooth" });
  }, [stage]);

  const start = () => {
    setParams({}, { replace: true });
    setChosen([]);
    setIndex(0);
    setStage("questions");
  };

  const answer = async (type) => {
    const next = [...chosen.slice(0, index), type];
    setChosen(next);
    if (index < QUESTIONS.length - 1) {
      setIndex(index + 1);
      return;
    }
    const outcome = scorePersonality(next);
    const record = { type: outcome.type, mix: outcome.mix, takenAt: new Date().toISOString() };
    setResult(outcome);
    setStage("result");
    if (user) {
      try {
        await reward("personality", { label: "Personality quiz", extra: { personality: record } });
      } catch {
        toast.error("Your result couldn't be saved, but you can still see it here.");
      }
    } else {
      saveVisitorPersonality(record);
    }
  };

  const q = QUESTIONS[index];
  const frame = user ? "" : "mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14";

  const view = useMemo(() => {
    if (stage === "shared") return { type: sharedType, mix: null, shared: true };
    if (stage === "saved") return { type: saved.type, mix: saved.mix ?? null, shared: false };
    if (stage === "result" && result) return { type: result.type, mix: result.mix, shared: false };
    return null;
  }, [stage, sharedType, saved, result]);

  if (view) {
    return (
      <div className={frame}>
        <Result type={view.type} mix={view.mix} shared={view.shared} onRetake={start} />
      </div>
    );
  }

  if (stage === "questions") {
    return (
      <div className={frame}>
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => (index === 0 ? setStage("intro") : setIndex(index - 1))}
              className="btn btn-ghost btn-sm -ml-3"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
            </button>
            <p className="figures text-[15px] font-semibold text-ink-500">
              {index + 1} of {QUESTIONS.length}
            </p>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-ink-100" role="progressbar" aria-valuemin={0} aria-valuemax={QUESTIONS.length} aria-valuenow={index} aria-label="Quiz progress">
            <div className="h-full rounded-full bg-lavender transition-[width] duration-500" style={{ width: `${(index / QUESTIONS.length) * 100}%` }} />
          </div>
          <h1 key={index} className="mt-10 text-[32px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[40px]" style={{ animation: "fade-up .4s ease-out both" }}>
            {q.q}
          </h1>
          <div key={`o-${index}`} className="mt-8 grid gap-3" style={{ animation: "fade-up .4s ease-out .05s both" }}>
            {q.options.map((o) => (
              <button
                key={o.type}
                type="button"
                onClick={() => answer(o.type)}
                className={cx(
                  "rounded-panel border-2 bg-white px-5 py-4 text-left text-[17px] font-medium transition hover:-translate-y-px hover:border-lavender-dark hover:shadow-lift",
                  chosen[index] === o.type ? "border-lavender-dark" : "border-ink-100"
                )}
              >
                {o.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={frame}>
      <div className="grain relative overflow-hidden rounded-panel bg-ink-950 px-6 py-14 text-paper sm:px-12 sm:py-20">
        <MoireField x="80%" y="50%" />
        <div className="relative max-w-xl">
          <h1 className="text-[44px] font-bold leading-[1.02] tracking-[-0.025em] text-paper sm:text-[64px]">What’s your money personality?</h1>
          <p className="mt-5 text-[18px] leading-relaxed text-ink-200">
            Eight quick questions about how you really think about money. Get your type, your strengths, what to watch out for and
            what to do next.
          </p>
          <button type="button" onClick={start} className="btn btn-glow btn-lg mt-9">
            Start the quiz
          </button>
          <p className="mt-4 text-[15px] text-ink-300">Takes about 2 minutes. No sign-up needed.</p>
        </div>
      </div>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {TYPE_ORDER.map((key) => (
          <li key={key} className="panel flex flex-col items-start p-5">
            <Medallion icon={PERSONALITY_ICONS[key]} tone={TYPES[key].tone} size={56} />
            <p className="mt-4 font-display text-[19px] font-semibold">{TYPES[key].name}</p>
            <p className="mt-1 text-[15px] text-ink-600">{TYPES[key].tagline}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
