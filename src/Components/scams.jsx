// Scam spotter: ten messages, decide which are scams. Each answer stamps the
// message and marks the phrases that give it away (or show it's genuine).

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { ArrowRight, Check, Copy, MessageSquareText, Phone, RotateCcw, ShieldAlert, ShieldCheck, Smartphone, Users, Video, X } from "lucide-react";
import { useSession } from "../lib/session";
import { useRewards } from "../lib/rewards";
import { usePageMeta, SITE_URL } from "../lib/meta";
import { SCAMS, SCAM_KINDS, SCAM_RULES, scamRating, splitFlags } from "../lib/scams";
import { saveVisitorScams, visitorScams } from "../lib/visitor";
import { cx } from "../ui";

const CHANNEL_ICONS = {
  SMS: MessageSquareText,
  WhatsApp: MessageSquareText,
  "WhatsApp group": Users,
  "UPI app": Smartphone,
  "Phone call": Phone,
  "Video call": Video,
};

function Frame({ children }) {
  const { user } = useSession();
  return user ? <div className="mx-auto max-w-5xl">{children}</div> : <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 lg:py-14">{children}</div>;
}

/** The message as it would arrive, with flagged phrases marked once answered. */
function Flagged({ part, revealed, tone }) {
  if (!part.flag || !revealed) return <span>{part.text}</span>;
  return (
    <mark className={cx("rounded px-1 py-0.5 text-ink box-decoration-clone", tone === "rose" ? "bg-rose-tint" : "bg-note-tint")}>
      {part.text}
      <sup className={cx("ml-0.5 font-semibold", tone === "rose" ? "text-rose" : "text-note")}>{part.flag}</sup>
    </mark>
  );
}

function Message({ item, revealed, showContext = true }) {
  const Icon = CHANNEL_ICONS[item.channel] ?? MessageSquareText;
  const parts = splitFlags(item.text);
  const flagsInText = parts.filter((p) => p.flag).length;
  const tone = item.scam ? "rose" : "note";
  let offset = flagsInText;
  const actions = (item.actions ?? []).map((a) => {
    const [part] = splitFlags(a, offset);
    if (part.flag) offset = part.flag;
    return part;
  });
  return (
    <figure className="relative">
      {showContext && item.context && <p className="mb-3 text-[15.5px] italic leading-relaxed text-ink-600">{item.context}</p>}
      <div className="relative overflow-hidden rounded-[22px] border border-ink-100 bg-white shadow-lift">
        <div className="flex items-center gap-3 border-b border-ink-100 bg-ink-50/60 px-5 py-3.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-paper">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 pr-28">
            <p className="truncate text-[15px] font-semibold text-ink">{item.from}</p>
            <p className="text-[13px] text-ink-500">{item.channel}</p>
          </div>
        </div>
        <blockquote className="whitespace-pre-line px-5 py-6 text-[17px] leading-[1.7] text-ink-800 sm:px-7 sm:text-[18px]">
          {parts.map((p, i) => (
            <Flagged key={i} part={p} revealed={revealed} tone={tone} />
          ))}
        </blockquote>
        {actions.length > 0 && (
          <div className="grid grid-cols-2 gap-3 border-t border-ink-100 px-5 py-4 sm:px-7" aria-label="Buttons in the app">
            {actions.map((a, i) => (
              <span
                key={i}
                className={cx(
                  "rounded-control py-2.5 text-center text-[16px] font-semibold",
                  i === 0 ? "bg-ink text-paper" : "border border-ink-200 text-ink-600",
                  revealed && a.flag && "ring-4 ring-rose/40",
                )}
              >
                {a.text}
                {revealed && a.flag && <sup className="ml-1 font-semibold text-rose-light">{a.flag}</sup>}
              </span>
            ))}
          </div>
        )}
        {revealed && (
          <span
            aria-hidden="true"
            className={cx(
              "pointer-events-none absolute right-4 top-3.5 rounded-md border-[3px] bg-white/80 px-2.5 py-0.5 font-display text-[20px] font-bold uppercase tracking-[0.08em] sm:right-5 sm:text-[22px]",
              item.scam ? "border-rose/80 text-rose" : "border-note/80 text-note",
            )}
            style={{
              "--tilt": item.scam ? "-7deg" : "6deg",
              animation: "stamp .35s cubic-bezier(.2,.9,.3,1.2) both",
            }}
          >
            {item.scam ? "Scam" : "Genuine"}
          </span>
        )}
      </div>
    </figure>
  );
}

function Progress({ answers, index }) {
  return (
    <ol className="flex gap-1.5" aria-label={`Message ${index + 1} of ${SCAMS.length}`}>
      {SCAMS.map((s, i) => {
        const a = answers[i];
        return (
          <li
            key={s.id}
            className={cx(
              "h-1.5 flex-1 rounded-full transition-colors",
              a == null ? (i === index ? "bg-ink" : "bg-ink-100") : a.correct ? "bg-note" : "bg-rose",
            )}
          />
        );
      })}
    </ol>
  );
}

function Intro({ onStart, best }) {
  const sample = SCAMS[1];
  return (
    <div className="grid min-h-[56vh] items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
      <div>
        <h1 className="text-[44px] font-bold leading-[1.02] tracking-[-0.02em] sm:text-[60px]">Spot the scam</h1>
        <p className="mt-4 max-w-prose text-[18px] leading-relaxed text-ink-600">
          Ten messages like the ones people get every day: texts, WhatsApps, calls and payment requests. Some are scams and some are genuine. Can you tell
          which?
        </p>
        <p className="mt-3 text-[16px] text-ink-500">About three minutes. Each answer shows the giveaways.</p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button type="button" onClick={onStart} className="btn btn-primary btn-lg">
            Start <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          {best != null && (
            <span className="text-[15px] text-ink-500">
              Your best so far:{" "}
              <span className="figures font-semibold text-ink">
                {best} of {SCAMS.length}
              </span>
            </span>
          )}
        </div>
        <div className="mt-10 border-t border-ink-100 pt-6">
          <p className="text-[15px] font-semibold text-ink-700">Scams you’ll meet</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {SCAM_KINDS.map((k) => (
              <li key={k} className="rounded-full border border-ink-200 bg-white px-3 py-1 text-[14px] text-ink-600">
                {k}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
        <div className="absolute inset-x-6 -bottom-3 top-6 rotate-[3deg] rounded-[22px] border border-ink-100 bg-white/70" />
        <div className="relative">
          <Message item={sample} revealed={false} showContext={false} />
          <span className="absolute -right-1 -top-5 grid h-16 w-16 rotate-12 sm:-right-3 place-items-center rounded-full bg-marigold font-display text-[30px] font-bold text-ink shadow-lift">
            ?
          </span>
        </div>
      </div>
    </div>
  );
}

function Results({ answers, onRestart }) {
  const { user } = useSession();
  const score = answers.filter((a) => a?.correct).length;
  const rating = scamRating(score);
  const missed = SCAMS.map((s, i) => ({ s, a: answers[i] })).filter(({ a }) => a && !a.correct);
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = `${SITE_URL}/scams`;
    const text = `I spotted ${score} of ${SCAMS.length} scams on Finfluent. Can you beat that?`;
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ title: "Spot the scam", text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (error) {
      if (error?.name !== "AbortError") toast.error("Couldn't copy the link. Copy it from the address bar instead.");
    }
  };

  return (
    <div className="space-y-8">
      <section className="grain relative grid gap-8 overflow-hidden rounded-panel bg-ink px-6 py-9 text-paper sm:px-10 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="text-[15px] text-ink-200">You got</p>
          <p className={cx("numeral mt-1 text-[72px] leading-none sm:text-[96px]", score >= SCAMS.length - 2 ? "text-note-bright" : score >= SCAMS.length / 2 ? "text-marigold-light" : "text-rose-light")}>
            {score}
            <span className="text-[40px] text-ink-300 sm:text-[52px]"> of {SCAMS.length}</span>
          </p>
          <p className="mt-4 font-display text-[28px] font-bold">{rating.title}</p>
          <p className="mt-1 max-w-prose text-[16.5px] leading-relaxed text-ink-200">{rating.line}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <button type="button" onClick={share} className="btn btn-glow">
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              {copied ? "Copied" : "Challenge a friend"}
            </button>
            <button type="button" onClick={onRestart} className="btn text-paper hover:bg-white/10">
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Try again
            </button>
          </div>
        </div>
        <ol className="grid grid-cols-5 gap-2.5" aria-label="Your answers">
          {SCAMS.map((s, i) => {
            const Icon = CHANNEL_ICONS[s.channel] ?? MessageSquareText;
            const ok = answers[i]?.correct;
            return (
              <li
                key={s.id}
                title={`${i + 1}. ${s.channel}: ${s.scam ? "scam" : "genuine"}, ${ok ? "you were right" : "you missed it"}`}
                className={cx(
                  "relative grid h-16 w-16 place-items-center rounded-control border sm:h-[72px] sm:w-[72px]",
                  ok ? "border-note-bright/30 bg-note-bright/10" : "border-rose-light/40 bg-rose/20",
                )}
              >
                <Icon className="h-5 w-5 text-ink-200" aria-hidden="true" />
                <span
                  className={cx(
                    "absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full",
                    ok ? "bg-note-bright text-ink" : "bg-rose text-white",
                  )}
                >
                  {ok ? <Check className="h-3 w-3" aria-hidden="true" /> : <X className="h-3 w-3" aria-hidden="true" />}
                </span>
                <span className="sr-only">{`Message ${i + 1}, ${s.channel}: ${ok ? "right" : "missed"}`}</span>
              </li>
            );
          })}
        </ol>
      </section>

      {missed.length > 0 && (
        <section>
          <h2 className="text-[26px]">The ones that caught you</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {missed.map(({ s }) => (
              <li key={s.id} className="panel p-5">
                <p className="text-[14px] font-semibold text-ink-500">
                  {s.channel}, {s.scam ? "a scam" : "genuine"}
                </p>
                <p className="mt-1.5 text-[16px] leading-relaxed text-ink-800">{s.rule}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="panel p-6 sm:p-8">
          <h2 className="text-[24px]">Five rules that stop most scams</h2>
          <ol className="mt-5 space-y-3.5">
            {SCAM_RULES.map((rule, i) => (
              <li key={rule} className="flex gap-3.5 text-[16.5px] leading-relaxed">
                <span className="numeral grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink text-[14px] text-paper">{i + 1}</span>
                {rule}
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-panel border-2 border-rose/30 bg-rose-tint/50 p-6 sm:p-8">
          <h2 className="flex items-center gap-2.5 text-[24px]">
            <ShieldAlert className="h-6 w-6 text-rose" aria-hidden="true" /> If it happens to you
          </h2>
          <ol className="mt-5 space-y-4 text-[16px] leading-relaxed text-ink-800">
            <li>
              <a href="tel:1930" className="numeral text-[30px] leading-none text-rose underline-offset-4 hover:underline">
                Call 1930
              </a>
              <p className="mt-1">
                India’s national cybercrime helpline. Call straight away: the sooner you report, the better the chance your money can be frozen.
              </p>
            </li>
            <li>
              Report it at{" "}
              <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
                cybercrime.gov.in
              </a>
              , and call your bank to block your cards and UPI.
            </li>
            <li>
              Report scam calls and texts on{" "}
              <a href="https://sancharsaathi.gov.in" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
                Sanchar Saathi
              </a>{" "}
              (Chakshu), even if you didn’t lose money.
            </li>
            <li className="text-ink-600">
              Outside India? In the US, report at{" "}
              <a href="https://reportfraud.ftc.gov" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
                reportfraud.ftc.gov
              </a>
              .
            </li>
          </ol>
        </div>
      </section>

      {!user && (
        <section className="panel flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="text-[22px]">Keep your score and earn XP</h2>
            <p className="mt-1 text-[16px] text-ink-600">A free account saves this result, plus lessons, calculators and an AI coach.</p>
          </div>
          <Link to="/login" state={{ mode: "signup", from: "/scams" }} className="btn btn-money shrink-0">
            Create a free account
          </Link>
        </section>
      )}
    </div>
  );
}

export default function ScamSpotter() {
  const { user, profile } = useSession();
  const { reward } = useRewards();
  const [stage, setStage] = useState("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const top = useRef(null);
  const nextRef = useRef(null);
  const best = user ? (Number.isFinite(Number(profile?.scamSpotter?.best)) ? Number(profile.scamSpotter.best) : null) : (visitorScams()?.best ?? null);

  usePageMeta({
    title: "Spot the scam: a 3-minute quiz",
    description:
      "Ten real-style texts, WhatsApps, calls and UPI requests. Can you tell the scams from the genuine ones? Learn the giveaways and what to do if it happens to you.",
    path: "/scams",
  });

  useEffect(() => {
    if (stage !== "intro") top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [stage, index]);

  const item = SCAMS[index];
  const answer = answers[index];

  const choose = (saysScam) => {
    if (answer) return;
    const next = [...answers];
    next[index] = { saysScam, correct: saysScam === item.scam };
    setAnswers(next);
    // Ready for Enter, without scrolling the stamped message out of view.
    requestAnimationFrame(() => nextRef.current?.focus({ preventScroll: true }));
  };

  const finish = async () => {
    const score = answers.filter((a) => a?.correct).length;
    setStage("result");
    const record = {
      best: Math.max(score, best ?? 0),
      last: score,
      takenAt: new Date().toISOString(),
    };
    if (user) {
      try {
        await reward("scams", {
          label: "Scam spotter",
          extra: { scamSpotter: record },
        });
      } catch {
        toast.error("Your score couldn't be saved, but you can still see it here.");
      }
    } else {
      saveVisitorScams(record);
    }
  };

  const restart = () => {
    setAnswers([]);
    setIndex(0);
    setStage("questions");
  };

  // Keyboard: S for scam, G for genuine, Enter for next.
  useEffect(() => {
    if (stage !== "questions") return undefined;
    const onKey = (e) => {
      if (e.target.closest?.("input, textarea") || e.metaKey || e.ctrlKey) return;
      const k = e.key.toLowerCase();
      if (!answer && k === "s") choose(true);
      if (!answer && k === "g") choose(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <Frame>
      <div ref={top} className="scroll-mt-24" />
      {stage === "intro" && <Intro onStart={restart} best={best} />}

      {stage === "questions" && (
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 flex items-center justify-between gap-4">
            <p className="figures text-[15px] font-semibold text-ink-600">
              Message {index + 1} of {SCAMS.length}
            </p>
            <p className="figures text-[15px] text-ink-500">{answers.filter((a) => a?.correct).length} right</p>
          </div>
          <Progress answers={answers} index={index} />

          <div className="mt-8">
            <Message item={item} revealed={!!answer} />
          </div>

          {!answer ? (
            <div className="mt-7 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => choose(true)}
                className="btn btn-lg justify-center border-2 border-rose/40 bg-white text-rose hover:border-rose hover:bg-rose-tint"
              >
                <ShieldAlert className="h-5 w-5" aria-hidden="true" /> It’s a scam
              </button>
              <button
                type="button"
                onClick={() => choose(false)}
                className="btn btn-lg justify-center border-2 border-note/40 bg-white text-note-dark hover:border-note hover:bg-note-tint"
              >
                <ShieldCheck className="h-5 w-5" aria-hidden="true" /> Looks genuine
              </button>
            </div>
          ) : (
            <section className="mt-7" aria-live="polite" style={{ animation: "fade-up .3s ease-out both" }}>
              <p className={cx("flex items-center gap-2.5 text-[22px] font-bold", answer.correct ? "text-note-dark" : "text-rose")}>
                <span className={cx("grid h-8 w-8 place-items-center rounded-full text-white", answer.correct ? "bg-note" : "bg-rose")}>
                  {answer.correct ? <Check className="h-5 w-5" aria-hidden="true" /> : <X className="h-5 w-5" aria-hidden="true" />}
                </span>
                {answer.correct ? (item.scam ? "Right, it's a scam." : "Right, it's genuine.") : item.scam ? "This one is a scam." : "This one is genuine."}
              </p>
              <ol className="mt-5 space-y-3">
                {item.notes.map((note, i) => (
                  <li key={note} className="flex gap-3 text-[16.5px] leading-relaxed text-ink-800">
                    <span
                      className={cx("numeral grid h-6 w-6 shrink-0 place-items-center rounded-full text-[13px] text-white", item.scam ? "bg-rose" : "bg-note")}
                    >
                      {i + 1}
                    </span>
                    {note}
                  </li>
                ))}
              </ol>
              <p className="mt-5 rounded-control bg-ink-50 px-4 py-3 text-[16px] font-semibold leading-relaxed text-ink">{item.rule}</p>
              <div className="mt-6 flex justify-end">
                {index < SCAMS.length - 1 ? (
                  <button type="button" onClick={() => setIndex(index + 1)} className="btn btn-primary btn-lg" ref={nextRef}>
                    Next message <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button type="button" onClick={finish} className="btn btn-money btn-lg" ref={nextRef}>
                    See my score <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </section>
          )}
          {!answer && <p className="mt-4 hidden text-center text-[14px] text-ink-400 sm:block">Keyboard: S for scam, G for genuine.</p>}
        </div>
      )}

      {stage === "result" && <Results answers={answers} onRestart={restart} />}
    </Frame>
  );
}
