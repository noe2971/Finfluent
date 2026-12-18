// Lesson pages. /learn lists every lesson for visitors; /learn/:slug is the
// full interactive lesson: explanations with jargon explained on hover,
// worked examples, calculators, practice questions, key takeaways and a
// three-question quiz. Members earn XP; visitors' progress stays in the browser.

import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Check, ExternalLink, MessageCircle, RotateCcw, Trophy, X } from "lucide-react";
import { toast } from "react-toastify";
import { useSession } from "../lib/session";
import { useRewards } from "../lib/rewards";
import { COURSE, LESSONS, LEVELS, LEVEL_INFO, cleanCompleted, lessonBySlug, loadLessonBody, neighbours } from "../lib/lessons";
import { QUIZZES } from "../lib/quizzes";
import { QUIZ_PASS, XP, quizScores as profileQuizScores } from "../lib/progress";
import { usePageMeta } from "../lib/meta";
import { saveVisitorLessons, saveVisitorQuizScore, visitorLessons, visitorQuizScores } from "../lib/visitor";
import { cx, Notice, ProgressBar, Ring, Skeleton } from "../ui";
import { Block } from "./lesson/Blocks";
import { prepareLesson } from "./lesson/prepare";

/** Completed lessons and best quiz scores, from the profile or this browser. */
function useLearning() {
  const { user, profile } = useSession();
  const [local, setLocal] = useState(() => ({ completed: visitorLessons(), scores: visitorQuizScores() }));
  const member = !!user;
  const completed = member ? cleanCompleted(profile?.completedLessonIds) : local.completed;
  const scores = member ? profileQuizScores(profile) : local.scores;
  const refreshLocal = () => setLocal({ completed: visitorLessons(), scores: visitorQuizScores() });
  return { member, completed, scores, refreshLocal };
}

function Frame({ children }) {
  const { user } = useSession();
  return user ? <div>{children}</div> : <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">{children}</div>;
}

/* ------------------------------------------------------------- the hub */

export function LearnHub() {
  const { completed, scores } = useLearning();
  const done = new Set(completed);
  usePageMeta({
    title: "Free money lessons",
    description: `${LESSONS.length} free interactive lessons on money: budgeting, credit, investing, tax, funds, valuing companies and more, each with a quiz.`,
    path: "/learn",
  });
  return (
    <Frame>
      <header className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[40px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[52px]">Lessons</h1>
          <p className="mt-3 max-w-prose text-[18px] leading-relaxed text-ink-600">
            {LESSONS.length} free lessons, from your first budget to valuing a company. Each one has worked examples, hands-on calculators, practice questions and a short quiz.
          </p>
        </div>
        <div className="flex items-center gap-4 rounded-panel border border-ink-100 bg-white p-4 pr-6">
          <Ring value={completed.length / LESSONS.length} size={56} tone="lavender" label={`${completed.length} of ${LESSONS.length} lessons done`}>
            <span className="figures text-[14px] font-semibold">
              {completed.length}/{LESSONS.length}
            </span>
          </Ring>
          <div>
            <p className="font-semibold">Lessons finished</p>
            <p className="text-[14px] text-ink-500">Saved in this browser</p>
          </div>
        </div>
      </header>
      <div className="mt-10 space-y-12">
        {LEVELS.map((level) => (
          <section key={level} id={`level-${level}`} aria-labelledby={`level-${level}-title`} className="scroll-mt-8">
            <h2 id={`level-${level}-title`} className="text-[28px]">
              {level}
            </h2>
            <p className="mt-1 text-[16px] text-ink-500">{LEVEL_INFO[level]}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {COURSE.filter((l) => l.level === level).map((lesson) => (
                <LessonCard key={lesson.id} lesson={lesson} done={done.has(lesson.id)} score={scores[lesson.id]} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </Frame>
  );
}

export function LessonCard({ lesson, done, score }) {
  return (
    <Link
      to={`/learn/${lesson.slug}`}
      className="group flex items-start gap-4 rounded-panel border border-ink-100 bg-white p-5 transition hover:-translate-y-0.5 hover:border-ink-200 hover:shadow-lift"
    >
      <span
        className={cx(
          "mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition-colors",
          done ? "border-note bg-note text-white" : "border-ink-200 group-hover:border-lavender-dark"
        )}
      >
        {done && <Check className="h-4 w-4" strokeWidth={3} aria-label="Done" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[17px] font-semibold text-ink group-hover:text-lavender-dark">{lesson.title}</span>
        <span className="mt-1 block text-[15px] leading-relaxed text-ink-600">{lesson.description}</span>
        <span className="mt-3 flex flex-wrap items-center gap-2 text-[14px] text-ink-500">
          <span className="figures">{lesson.minutes}</span>
          {score !== undefined && (
            <span className={cx("tag", score >= QUIZ_PASS ? "bg-note-tint text-note-dark" : "bg-marigold-tint text-marigold-dark")}>Quiz {score}/3</span>
          )}
        </span>
      </span>
    </Link>
  );
}

/* --------------------------------------------------------------- quiz */

function Quiz({ lesson, best, onFinish, member }) {
  const questions = QUIZZES[lesson.id];
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);
  const panel = useRef(null);
  const q = questions[index];
  const score = answers.filter(Boolean).length;

  const pick = (i) => {
    if (picked !== null) return;
    setPicked(i);
    setAnswers((prev) => [...prev, i === q.answer]);
  };

  const next = async () => {
    if (index < questions.length - 1) {
      setIndex(index + 1);
      setPicked(null);
      panel.current?.focus();
      return;
    }
    setFinished(true);
    setSaving(true);
    try {
      await onFinish(answers.filter(Boolean).length);
    } finally {
      setSaving(false);
    }
  };

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setAnswers([]);
    setFinished(false);
  };

  if (finished) {
    const passed = score >= QUIZ_PASS;
    return (
      <div className="p-6 text-center sm:p-10" aria-live="polite">
        <span
          className={cx("mx-auto grid h-16 w-16 place-items-center rounded-full", passed ? "bg-note text-white" : "bg-marigold-tint text-marigold-dark")}
          style={{ animation: "pop .5s ease-out" }}
        >
          {passed ? <Trophy className="h-7 w-7" aria-hidden="true" /> : <RotateCcw className="h-7 w-7" aria-hidden="true" />}
        </span>
        <p className="numeral mt-5 text-[48px]">{score}/3</p>
        <p className="mt-2 text-[18px] font-semibold">
          {score === 3 ? "Perfect score." : passed ? "Passed. Nicely done." : "Almost. Have another go."}
        </p>
        <p className="mx-auto mt-2 max-w-md text-[15.5px] leading-relaxed text-ink-600">
          {passed
            ? member
              ? `This lesson counts as finished. Your best score is ${Math.max(best ?? 0, score)}/3.`
              : "This lesson is marked as finished in this browser."
            : `Get ${QUIZ_PASS} of 3 right to finish the lesson. Skim the key takeaways above, then try again.`}
        </p>
        {!member && (
          <div className="mx-auto mt-6 max-w-md rounded-panel bg-lavender-tint p-5 text-left">
            <p className="font-semibold">Keep your progress and earn XP</p>
            <p className="mt-1 text-[15px] text-ink-600">
              With a free account you earn {XP.lesson} XP for each lesson, keep a streak and collect certificates. What you’ve done here comes with you.
            </p>
            <Link to="/login" state={{ mode: "signup" }} className="btn btn-money btn-sm mt-4">
              Create a free account
            </Link>
          </div>
        )}
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={restart} className="btn btn-secondary" disabled={saving}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Retake the quiz
          </button>
        </div>
      </div>
    );
  }

  const answered = picked !== null;
  return (
    <div ref={panel} tabIndex={-1} className="p-6 outline-none sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[15px] font-semibold text-ink-500">
          Question {index + 1} of {questions.length}
        </p>
        <div className="flex gap-1.5" aria-hidden="true">
          {questions.map((_, i) => (
            <span
              key={i}
              className={cx(
                "h-2 w-8 rounded-full",
                i < answers.length ? (answers[i] ? "bg-note" : "bg-rose") : i === index ? "bg-lavender" : "bg-ink-100"
              )}
            />
          ))}
        </div>
      </div>
      <p key={index} className="mt-5 font-display text-[24px] font-semibold leading-snug" style={{ animation: "fade-up .35s ease-out both" }}>
        {q.q}
      </p>
      <div className="mt-6 grid gap-2.5" role="group" aria-label="Answers">
        {q.options.map((option, i) => {
          const isAnswer = i === q.answer;
          const isPicked = i === picked;
          return (
            <button
              key={option}
              type="button"
              onClick={() => pick(i)}
              disabled={answered}
              className={cx(
                "flex items-center gap-3 rounded-control border-2 px-4 py-3.5 text-left text-[16px] font-medium transition",
                !answered && "border-ink-100 bg-white hover:-translate-y-px hover:border-lavender-dark hover:shadow-lift",
                answered && isAnswer && "border-note bg-note-tint",
                answered && isPicked && !isAnswer && "border-rose bg-rose-tint",
                answered && !isAnswer && !isPicked && "border-ink-100 bg-white text-ink-400"
              )}
            >
              <span
                className={cx(
                  "grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[14px] font-bold",
                  answered && isAnswer ? "border-note bg-note text-white" : answered && isPicked ? "border-rose bg-rose text-white" : "border-ink-200 text-ink-500"
                )}
                aria-hidden="true"
              >
                {answered && isAnswer ? <Check className="h-4 w-4" strokeWidth={3} /> : answered && isPicked ? <X className="h-4 w-4" strokeWidth={3} /> : String.fromCharCode(65 + i)}
              </span>
              {option}
            </button>
          );
        })}
      </div>
      <div aria-live="polite" className="min-h-[1rem]">
        {answered && (
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between" style={{ animation: "fade-up .3s ease-out both" }}>
            <p className="max-w-prose text-[16px] leading-relaxed text-ink-800">
              <span className={cx("font-semibold", picked === q.answer ? "text-note" : "text-rose")}>{picked === q.answer ? "Correct. " : "Not quite. "}</span>
              {q.why}
            </p>
            <button type="button" onClick={next} className="btn btn-primary shrink-0">
              {index < questions.length - 1 ? "Next question" : "See my score"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* --------------------------------------------------------- lesson page */

/** The reader's currency for examples: their profile's, or a guess from the browser. */
function useLessonCurrency() {
  const { profile } = useSession();
  if (profile?.currency) return profile.currency;
  const lang = typeof navigator !== "undefined" ? navigator.language || "" : "";
  return /-IN$/i.test(lang) ? "INR" : "USD";
}

/** How far through the article the reader has scrolled, from 0 to 1. */
function useReadingProgress(ref, ready) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (!ready) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      setProgress(Math.min(1, Math.max(0, -rect.top / Math.max(1, total))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref, ready]);
  return progress;
}

/** The section currently on screen, for the table of contents. */
function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!ids.length) return undefined;
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function LessonPage() {
  const { slug } = useParams();
  const lesson = lessonBySlug(slug);
  const { user, getProfile } = useSession();
  const { reward } = useRewards();
  const { member, completed, scores, refreshLocal } = useLearning();
  const currency = useLessonCurrency();
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState({ id: null, body: null, failed: false });
  const article = useRef(null);

  usePageMeta({
    title: lesson ? `${lesson.title}: a free lesson` : "Lesson",
    description: lesson ? `${lesson.description} An interactive lesson with examples, calculators and a quiz.` : undefined,
    path: `/learn/${slug}`,
  });

  useEffect(() => {
    if (!lesson) return undefined;
    let live = true;
    loadLessonBody(lesson)
      .then((body) => live && setLoaded({ id: lesson.id, body, failed: !body }))
      .catch(() => live && setLoaded({ id: lesson.id, body: null, failed: true }));
    return () => {
      live = false;
    };
  }, [lesson]);

  const body = loaded.id === lesson?.id ? loaded.body : null;
  const failed = loaded.id === lesson?.id && loaded.failed;
  const prepared = useMemo(() => (body ? prepareLesson(body) : null), [body]);
  const quiz = lesson ? QUIZZES[lesson.id] : null;
  const ids = useMemo(() => (prepared ? [...prepared.sections.map((s) => s.id), "takeaways", ...(quiz ? ["quiz"] : [])] : []), [prepared, quiz]);
  const active = useActiveSection(ids);
  const progress = useReadingProgress(article, !!prepared);
  const { prev, next } = useMemo(() => (lesson ? neighbours(lesson) : {}), [lesson]);

  if (!lesson) return <Navigate to={user ? "/lessons" : "/learn"} replace />;

  const done = completed.includes(lesson.id);
  const best = scores[lesson.id];
  const position = COURSE.findIndex((l) => l.id === lesson.id) + 1;

  const finishQuiz = async (score) => {
    if (!member) {
      saveVisitorQuizScore(lesson.id, score);
      if (score >= QUIZ_PASS && !visitorLessons().includes(lesson.id)) saveVisitorLessons([...visitorLessons(), lesson.id]);
      refreshLocal();
      return;
    }
    const profile = getProfile();
    const current = profileQuizScores(profile);
    const prevBest = current[lesson.id] ?? 0;
    const bestNow = Math.max(prevBest, score);
    const doneIds = cleanCompleted(profile.completedLessonIds);
    const completes = score >= QUIZ_PASS && !doneIds.includes(lesson.id);
    const extra = {};
    if (bestNow > prevBest || current[lesson.id] === undefined) extra.quizScores = { ...current, [lesson.id]: bestNow };
    if (completes) extra.completedLessonIds = [...doneIds, lesson.id];
    try {
      await reward("lesson", {
        points: (bestNow - prevBest) * XP.quizAnswer + (completes ? XP.lesson : 0),
        label: completes ? "Lesson finished" : bestNow > prevBest ? "New best quiz score" : "Practice makes perfect",
        extra: Object.keys(extra).length ? extra : undefined,
      });
    } catch {
      toast.error("Your score couldn't be saved. Check your connection and try again.");
    }
  };

  const toggleDone = async () => {
    if (!member) {
      const list = visitorLessons();
      saveVisitorLessons(done ? list.filter((x) => x !== lesson.id) : [...list, lesson.id]);
      refreshLocal();
      return;
    }
    setBusy(true);
    try {
      const doneIds = cleanCompleted(getProfile().completedLessonIds);
      if (done) {
        await reward("lesson-undo", { label: false, extra: { completedLessonIds: doneIds.filter((x) => x !== lesson.id) } });
      } else {
        await reward("lesson", { points: XP.lesson, label: "Lesson finished", extra: { completedLessonIds: [...doneIds, lesson.id] } });
      }
    } catch {
      toast.error("That change couldn't be saved. Try again.");
    } finally {
      setBusy(false);
    }
  };

  const coachQ = `Explain ${lesson.title.toLowerCase()} simply, with an example.`;
  const levelLessons = COURSE.filter((l) => l.level === lesson.level);
  const levelDone = levelLessons.filter((l) => completed.includes(l.id)).length;
  const toc = prepared
    ? [...prepared.sections.map((s) => ({ id: s.id, title: s.title })), { id: "takeaways", title: "Key takeaways" }, ...(quiz ? [{ id: "quiz", title: "Quiz" }] : [])]
    : [];

  return (
    <Frame>
      <div className="fixed inset-x-0 top-0 z-50 h-[3px]" aria-hidden="true">
        <div className="h-full origin-left bg-lavender transition-transform duration-150" style={{ transform: `scaleX(${progress})` }} />
      </div>

      <nav aria-label="Breadcrumb" className="mb-6 text-[15px] text-ink-500">
        <Link to={member ? "/lessons" : "/learn"} className="font-medium hover:text-ink">
          Lessons
        </Link>
        <span aria-hidden="true"> / </span>
        <Link to={`${member ? "/lessons" : "/learn"}#level-${lesson.level}`} className="hover:text-ink">
          {lesson.level}
        </Link>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px]">
        <article ref={article} className="min-w-0">
          <header>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-ink-500">
              <span className="tag bg-lavender-tint text-lavender-dark">{lesson.level}</span>
              <span className="figures">
                Lesson {position} of {COURSE.length}
              </span>
              <span className="figures">{lesson.minutes} read</span>
              {done && (
                <span className="tag bg-note-tint text-note-dark">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" /> Finished
                </span>
              )}
            </div>
            <h1 className="mt-4 max-w-[20ch] text-[38px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[52px]">{lesson.title}</h1>
            <p className="mt-4 max-w-[60ch] text-[19px] leading-relaxed text-ink-600">{lesson.description}</p>
          </header>

          {failed ? (
            <Notice tone="error" className="mt-10">
              This lesson didn’t load. Check your connection and refresh the page.
            </Notice>
          ) : !prepared ? (
            <div className="mt-10 space-y-4" aria-busy="true" aria-label="Loading the lesson">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-11/12" />
              <Skeleton className="mt-8 h-8 w-1/2" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-40 w-full rounded-panel" />
            </div>
          ) : (
            <>
              <p className="mt-10 max-w-[64ch] border-l-[3px] border-lavender pl-5 text-[20px] leading-[1.65] text-ink-800">{prepared.intro}</p>

              {prepared.sections.map((section, i) => (
                <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="mt-14 scroll-mt-8">
                  <h2 id={`${section.id}-title`} className="flex items-baseline gap-3 text-[28px] leading-tight sm:text-[32px]">
                    <span className="figures text-[18px] font-semibold text-lavender-dark">{i + 1}</span>
                    {section.title}
                  </h2>
                  <div className="mt-5">
                    {section.blocks.map((b, j) => (
                      <Block key={j} b={b} currency={currency} />
                    ))}
                  </div>
                </section>
              ))}

              <section id="takeaways" aria-labelledby="takeaways-title" className="mt-14 scroll-mt-8 rounded-panel bg-ink p-6 text-paper sm:p-8">
                <h2 id="takeaways-title" className="text-[26px] text-paper">
                  Key takeaways
                </h2>
                <ul className="mt-5 space-y-3">
                  {prepared.takeaways.map((t, i) => (
                    <li key={i} className="flex gap-3 text-[16.5px] leading-relaxed text-ink-100 [&_.jargon]:text-paper [&_strong]:text-paper">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-lavender-light" strokeWidth={3} aria-hidden="true" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </>
          )}

          {quiz && (
            <section id="quiz" aria-labelledby="quiz-title" className="mt-14 scroll-mt-8">
              <div className="flex items-end justify-between gap-4">
                <h2 id="quiz-title" className="text-[28px]">
                  Check what you learned
                </h2>
                {best !== undefined && <span className="text-[15px] text-ink-500">Best score: {best}/3</span>}
              </div>
              <p className="mt-1 text-[15.5px] text-ink-600">
                Get {QUIZ_PASS} of 3 right to finish the lesson{member ? ` and earn ${XP.lesson} XP` : ""}.
              </p>
              <div className="panel mt-5 overflow-hidden border-lavender/25">
                <Quiz key={lesson.id} lesson={lesson} best={best} onFinish={finishQuiz} member={member} />
              </div>
            </section>
          )}

          {prepared?.sources.length > 0 && (
            <section aria-labelledby="reading-title" className="mt-12">
              <h2 id="reading-title" className="font-sans text-[18px] font-semibold tracking-normal">
                Further reading
              </h2>
              <ul className="mt-3 divide-y divide-ink-100 rounded-panel border border-ink-100 bg-white">
                {prepared.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 px-5 py-3.5 hover:bg-ink-50/60">
                      <BookOpen className="h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium text-ink group-hover:text-lavender-dark">{s.label}</span>
                        <span className="block text-[13.5px] text-ink-500">{hostOf(s.url)}</span>
                      </span>
                      <ExternalLink className="h-4 w-4 shrink-0 text-ink-400" aria-label="Opens in a new tab" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <nav aria-label="More lessons" className="mt-12 grid gap-3 sm:grid-cols-2">
            {prev ? (
              <Link to={`/learn/${prev.slug}`} className="panel group flex items-center gap-3 p-5 hover:border-ink-200">
                <ArrowLeft className="h-5 w-5 shrink-0 text-ink-400 group-hover:text-ink" aria-hidden="true" />
                <span>
                  <span className="block text-[14px] text-ink-500">Previous</span>
                  <span className="block font-semibold">{prev.title}</span>
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link to={`/learn/${next.slug}`} className="panel group flex items-center justify-end gap-3 border-lavender/30 bg-lavender-tint/40 p-5 text-right hover:border-lavender">
                <span>
                  <span className="block text-[14px] text-ink-500">Next lesson</span>
                  <span className="block font-semibold">{next.title}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-lavender-dark transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            )}
          </nav>
        </article>

        <aside className="space-y-4 lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:self-start lg:overflow-y-auto">
          {toc.length > 0 && (
            <nav aria-label="In this lesson" className="hidden rounded-panel border border-ink-100 bg-white p-5 lg:block">
              <div className="flex items-center justify-between">
                <p className="font-semibold">In this lesson</p>
                <span className="figures text-[13px] text-ink-500">{Math.round(progress * 100)}%</span>
              </div>
              <ol className="mt-3 space-y-0.5 border-l border-ink-100">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      aria-current={active === t.id ? "location" : undefined}
                      className={cx(
                        "-ml-px block border-l-2 py-1.5 pl-3 text-[14.5px] leading-snug transition-colors",
                        active === t.id ? "border-lavender-dark font-semibold text-ink" : "border-transparent text-ink-500 hover:text-ink"
                      )}
                    >
                      {t.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="panel p-5">
            <p className="font-semibold">{lesson.level} track</p>
            <div className="mt-3 flex items-center gap-3">
              <ProgressBar value={levelDone / levelLessons.length} tone="lavender" label={`${lesson.level} progress`} />
              <span className="figures shrink-0 text-[14px] text-ink-500">
                {levelDone}/{levelLessons.length}
              </span>
            </div>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink-600">Pass every {lesson.level.toLowerCase()} quiz to earn the certificate.</p>
            <button type="button" onClick={toggleDone} disabled={busy} className={cx("btn btn-sm mt-4 w-full", done ? "btn-ghost" : "btn-secondary")}>
              {done ? "Mark as not finished" : "Mark as finished"}
            </button>
          </div>
          <Link
            to={member ? `/chatbot?q=${encodeURIComponent(coachQ)}` : "/login"}
            state={member ? undefined : { mode: "signup", from: `/chatbot?q=${encodeURIComponent(coachQ)}` }}
            className="flex items-start gap-3 rounded-panel bg-ink p-5 text-paper transition hover:bg-ink-800"
          >
            <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-lavender-light" aria-hidden="true" />
            <span>
              <span className="block font-semibold">Still unsure?</span>
              <span className="mt-0.5 block text-[15px] text-ink-200">Ask the AI coach to explain it another way.</span>
            </span>
          </Link>
        </aside>
      </div>
    </Frame>
  );
}
