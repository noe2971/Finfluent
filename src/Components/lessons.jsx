// Lessons (signed in): where you are, what's next, and every lesson by track.
// Finishing lessons and quizzes happens on each lesson's own page (/learn/:slug).

import { Link } from "react-router-dom";
import { ArrowRight, Award, BookA, GraduationCap, Lock, MessageCircle } from "lucide-react";
import { useSession } from "../lib/session";
import { LESSONS, LEVELS, LEVEL_INFO, cleanCompleted } from "../lib/lessons";
import { certificates, QUIZ_PASS, quizScores } from "../lib/progress";
import { LESSON_CONTENT } from "../lib/lessonContent";
import { LessonCard } from "./learn";
import { Medallion } from "../ui/Guilloche";
import { PageHeader, ProgressBar } from "../ui";

function nextLesson(done, scores) {
  return (
    LESSONS.find((l) => !done.has(l.id)) ??
    LESSONS.find((l) => LESSON_CONTENT[l.id] && (scores[l.id] ?? 0) < QUIZ_PASS) ??
    null
  );
}

export default function Lessons() {
  const { profile } = useSession();
  const completed = cleanCompleted(profile.completedLessonIds);
  const done = new Set(completed);
  const scores = quizScores(profile);
  const certs = certificates(profile);
  const next = nextLesson(done, scores);
  const passed = LESSONS.filter((l) => (scores[l.id] ?? 0) >= QUIZ_PASS).length;

  return (
    <>
      <PageHeader
        title="Lessons"
        description="Eleven short lessons in three tracks. Read the key ideas, pass the quiz, and earn a certificate for each track."
        actions={
          <Link to="/glossary" className="btn btn-secondary">
            <BookA className="h-4 w-4" aria-hidden="true" /> Money glossary
          </Link>
        }
      />

      {next ? (
        <Link
          to={`/learn/${next.slug}`}
          className="grain group relative flex flex-col gap-5 overflow-hidden rounded-panel bg-ink p-6 text-paper sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div className="relative">
            <p className="text-[15px] text-ink-200">{done.has(next.id) ? "Retake the quiz to pass it" : completed.length ? "Up next" : "Start here"}</p>
            <p className="mt-1 font-display text-[30px] font-bold leading-tight text-paper sm:text-[36px]">{next.title}</p>
            <p className="mt-2 max-w-xl text-[15.5px] text-ink-200">{next.description}</p>
          </div>
          <span className="btn btn-glow relative shrink-0 self-start sm:self-auto">
            {done.has(next.id) ? "Retake quiz" : "Start lesson"}{" "}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </Link>
      ) : (
        <div className="grain relative overflow-hidden rounded-panel bg-ink p-6 text-paper sm:p-8">
          <p className="font-display text-[30px] font-bold text-paper">Every lesson finished and every quiz passed.</p>
          <p className="mt-2 text-[15.5px] text-ink-200">Download your certificates and add them to LinkedIn.</p>
          <Link to="/achievements#certificates" className="btn btn-glow mt-5">
            <Award className="h-4 w-4" aria-hidden="true" /> Your certificates
          </Link>
        </div>
      )}

      <section className="mt-6 grid gap-4 md:grid-cols-3" aria-label="Tracks">
        {certs.map((c) => {
          const started = c.finished + c.passed > 0;
          return (
            <a key={c.level} href={`#level-${c.level}`} className="panel flex items-center gap-4 p-5 hover:border-ink-200">
              <Medallion icon={c.earned ? Award : started ? GraduationCap : Lock} tone={c.earned ? "marigold" : "lavender"} locked={!c.earned && !started} size={56} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-semibold">{c.level}</p>
                  <p className="figures text-[14px] text-ink-500">
                    {c.finished}/{c.total}
                  </p>
                </div>
                <ProgressBar value={(c.finished + c.passed) / (c.total * 2)} tone={c.earned ? "note" : "lavender"} label={`${c.level} track progress`} className="mt-2" />
                <p className="mt-1.5 text-[14px] text-ink-500">
                  {c.earned ? "Certificate earned" : `${c.total - c.passed} ${c.total - c.passed === 1 ? "quiz" : "quizzes"} left to pass`}
                </p>
              </div>
            </a>
          );
        })}
      </section>

      <p className="mt-4 text-[14.5px] text-ink-500">
        {completed.length} of {LESSONS.length} lessons finished and {passed} quizzes passed. Each lesson earns 50 XP, plus 10 for every right answer.
      </p>

      <div className="mt-10 space-y-12">
        {LEVELS.map((level) => (
          <section key={level} id={`level-${level}`} aria-labelledby={`level-${level}-title`} className="scroll-mt-24">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
              <h2 id={`level-${level}-title`} className="text-[28px] font-bold">
                {level}
              </h2>
              <p className="text-[15.5px] text-ink-500">{LEVEL_INFO[level]}</p>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {LESSONS.filter((l) => l.level === level).map((lesson) => (
                <LessonCard key={lesson.id} lesson={lesson} done={done.has(lesson.id)} score={scores[lesson.id]} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <Link
        to={`/chatbot?q=${encodeURIComponent("I'm learning about investing. What should I learn first, and why?")}`}
        className="panel mt-12 flex items-center gap-4 p-5 hover:border-ink-200"
      >
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lavender-tint text-lavender-dark">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="flex-1">
          <span className="block font-semibold">Stuck on something?</span>
          <span className="block text-[15px] text-ink-600">Ask the AI coach to explain any idea another way, in your language.</span>
        </span>
        <ArrowRight className="h-5 w-5 text-ink-400" aria-hidden="true" />
      </Link>
    </>
  );
}
