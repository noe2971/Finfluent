// Draws a lesson's prepared text (see prepare.js) as the page: paragraphs with
// jargon underlined, lists, worked examples, tables, callouts, and the
// interactive parts (quick checks, flip cards, sorting games and widgets).
//
// A lesson is { intro, sections: [{ title, blocks }], takeaways, sources }.
// A block is a string (a paragraph) or one of:
//   { h }                         a small subheading
//   { list: [] } / { steps: [] }  bullet or numbered list
//   { tip, title? } / { warn, title? }
//   { example: { title, lines: [], result? } }
//   { table: { head: [], rows: [[]], caption? } }
//   { check: { q, options: [], answer, why } }       a practice question
//   { cards: [{ front, back }] }                      flip cards
//   { sort: { prompt, buckets: [], items: [{ text, bucket, why? }] } }
//   { widget: "name", props? }                        see widgets.jsx
// Text can use **bold**, [[term]] and [[term|shown words]] (see ui/rich.js).

import { lazy, Suspense, useState } from "react";
import { AlertTriangle, Check, Lightbulb, RotateCcw, Shuffle, X } from "lucide-react";
import { cx, Skeleton } from "../../ui";

const Widget = lazy(() => import("./widgets"));

/* ---------------------------------------------------------- static blocks */

const P = "max-w-[68ch] text-[17.5px] leading-[1.75] text-ink-800";

function Callout({ tone, title, children }) {
  const warn = tone === "warn";
  const Icon = warn ? AlertTriangle : Lightbulb;
  return (
    <aside className={cx("my-6 flex max-w-[72ch] gap-3.5 rounded-panel border p-4 sm:p-5", warn ? "border-marigold/40 bg-marigold-tint/60" : "border-note/25 bg-note-tint/60")}>
      <Icon className={cx("mt-0.5 h-5 w-5 shrink-0", warn ? "text-marigold-dark" : "text-note")} aria-hidden="true" />
      <div className="text-[16.5px] leading-relaxed text-ink-800">
        <p className={cx("font-semibold", warn ? "text-marigold-dark" : "text-note-dark")}>{title ?? (warn ? "Watch out" : "Good to know")}</p>
        <p className="mt-0.5">{children}</p>
      </div>
    </aside>
  );
}

function Example({ title, lines, result }) {
  return (
    <div className="my-6 max-w-[72ch] overflow-hidden rounded-panel border border-ink-100 bg-white">
      <p className="border-b border-ink-100 bg-ink-50/60 px-5 py-2.5 text-[14.5px] font-semibold text-ink-600">Example: {title}</p>
      <div className="space-y-1.5 px-5 py-4 text-[16.5px] leading-relaxed text-ink-800">
        {lines.map((l, i) => (
          <p key={i}>{l}</p>
        ))}
        {result && <p className="mt-2 border-t border-dashed border-ink-200 pt-2.5 font-semibold text-ink">{result}</p>}
      </div>
    </div>
  );
}

function Table({ head, rows, caption }) {
  return (
    <figure className="my-6 max-w-[78ch]">
      <div className="overflow-x-auto rounded-panel border border-ink-100 bg-white">
        <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
          <thead>
            <tr className="bg-ink-50/70">
              {head.map((h) => (
                <th key={h} scope="col" className="px-4 py-3 font-semibold text-ink-700">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-t border-ink-100 align-top">
                {row.map((cell, j) =>
                  j === 0 ? (
                    <th key={j} scope="row" className="px-4 py-3 font-semibold text-ink">
                      {cell}
                    </th>
                  ) : (
                    <td key={j} className="px-4 py-3 leading-relaxed text-ink-700">
                      {cell}
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && <figcaption className="mt-2 text-[13.5px] leading-relaxed text-ink-500">{caption}</figcaption>}
    </figure>
  );
}

/* ---------------------------------------------------------- interactive */

function CheckQ({ q, options, answer, why }) {
  const [picked, setPicked] = useState(null);
  const done = picked !== null;
  return (
    <div className="my-7 max-w-[72ch] rounded-panel border border-lavender/30 bg-lavender-tint/40 p-5 sm:p-6">
      <p className="text-[14px] font-semibold text-lavender-dark">Quick check</p>
      <p className="mt-1.5 text-[18px] font-semibold leading-snug text-ink">{q}</p>
      <div className="mt-4 grid gap-2" role="group" aria-label="Answers">
        {options.map((o, i) => {
          const right = i === answer;
          const mine = i === picked;
          return (
            <button
              key={o}
              type="button"
              disabled={done}
              onClick={() => setPicked(i)}
              className={cx(
                "flex items-center gap-3 rounded-control border-2 bg-white px-4 py-2.5 text-left text-[15.5px] font-medium transition",
                !done && "border-ink-100 hover:border-lavender-dark",
                done && right && "border-note bg-note-tint",
                done && mine && !right && "border-rose bg-rose-tint",
                done && !right && !mine && "border-ink-100 text-ink-400"
              )}
            >
              <span className={cx("grid h-6 w-6 shrink-0 place-items-center rounded-full border text-[12px] font-bold", done && right ? "border-note bg-note text-white" : done && mine ? "border-rose bg-rose text-white" : "border-ink-200 text-ink-500")} aria-hidden="true">
                {done && right ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : done && mine ? <X className="h-3.5 w-3.5" strokeWidth={3} /> : String.fromCharCode(65 + i)}
              </span>
              {o}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {done && (
          <p className="mt-4 text-[16px] leading-relaxed text-ink-800" style={{ animation: "fade-up .3s ease-out both" }}>
            <span className={cx("font-semibold", picked === answer ? "text-note" : "text-rose")}>{picked === answer ? "Right. " : "Not quite. "}</span>
            {why}
          </p>
        )}
      </div>
      {done && (
        <button type="button" onClick={() => setPicked(null)} className="mt-3 text-[14px] font-semibold text-lavender-dark hover:underline">
          Try again
        </button>
      )}
    </div>
  );
}

function FlipCard({ front, back }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button type="button" onClick={() => setFlipped((f) => !f)} aria-pressed={flipped} className="group relative h-[176px] w-full text-left [perspective:900px]">
      <span className={cx("absolute inset-0 transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none", flipped && "[transform:rotateY(180deg)]")}>
        <span className="absolute inset-0 flex flex-col justify-between rounded-panel border border-ink-100 bg-white p-5 [backface-visibility:hidden] group-hover:border-lavender/50">
          <span className="font-display text-[21px] font-semibold leading-tight text-ink">{front}</span>
          <span className="flex items-center gap-1.5 text-[13px] font-semibold text-lavender-dark">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Tap to see the meaning
          </span>
        </span>
        <span className="absolute inset-0 overflow-auto rounded-panel bg-ink p-5 text-[15px] leading-relaxed text-paper [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span className="sr-only">{front}: </span>
          {back}
        </span>
      </span>
    </button>
  );
}

function Cards({ cards }) {
  return (
    <div className="my-7">
      <p className="mb-3 text-[14px] font-semibold text-ink-500">Flip the cards to test yourself</p>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((c) => (
          <FlipCard key={c.front} {...c} />
        ))}
      </div>
    </div>
  );
}

function shuffle(items) {
  const a = items.map((item, i) => ({ ...item, i }));
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function Sort({ prompt, buckets, items }) {
  const [order, setOrder] = useState(() => shuffle(items));
  const [answers, setAnswers] = useState([]);
  const [shown, setShown] = useState(null);
  const at = answers.length;
  const current = order[at];
  const finished = at === order.length && shown === null;
  const score = answers.filter((a, i) => a === order[i].bucket).length;

  const choose = (b) => {
    if (shown !== null) return;
    setShown(b);
  };
  const next = () => {
    setAnswers((a) => [...a, shown]);
    setShown(null);
  };
  const reset = () => {
    setOrder(shuffle(items));
    setAnswers([]);
    setShown(null);
  };

  return (
    <div className="my-7 max-w-[72ch] rounded-panel border border-ink-100 bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-[14px] font-semibold text-lavender-dark">
          <Shuffle className="h-4 w-4" aria-hidden="true" /> Sort it out
        </p>
        <p className="figures text-[13.5px] text-ink-500">{finished ? `${score}/${order.length}` : `${Math.min(at + 1, order.length)} of ${order.length}`}</p>
      </div>
      <p className="mt-1.5 text-[17px] font-semibold leading-snug">{prompt}</p>

      {!finished ? (
        <div className="mt-4">
          <p key={at} className="rounded-control border-2 border-dashed border-lavender/40 bg-lavender-tint/30 px-4 py-4 text-center text-[17px] font-semibold" style={{ animation: "fade-up .25s ease-out both" }}>
            {current.text}
          </p>
          <div className={cx("mt-3 grid gap-2", buckets.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
            {buckets.map((b, i) => {
              const right = shown !== null && i === current.bucket;
              const wrong = shown === i && i !== current.bucket;
              return (
                <button
                  key={b}
                  type="button"
                  onClick={() => choose(i)}
                  disabled={shown !== null}
                  className={cx("rounded-control border-2 px-3 py-3 text-[15px] font-semibold transition", shown === null && "border-ink-100 hover:border-lavender-dark", right && "border-note bg-note-tint", wrong && "border-rose bg-rose-tint", shown !== null && !right && !wrong && "border-ink-100 text-ink-400")}
                >
                  {b}
                </button>
              );
            })}
          </div>
          <div aria-live="polite">
            {shown !== null && (
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between" style={{ animation: "fade-up .25s ease-out both" }}>
                <p className="text-[15.5px] leading-relaxed">
                  <span className={cx("font-semibold", shown === current.bucket ? "text-note" : "text-rose")}>{shown === current.bucket ? "Right. " : `It's “${buckets[current.bucket]}”. `}</span>
                  {current.why}
                </p>
                <button type="button" onClick={next} className="btn btn-primary btn-sm shrink-0">
                  {at === order.length - 1 ? "See results" : "Next"}
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-4" aria-live="polite">
          <p className="text-[16px] font-semibold">{score === order.length ? "All sorted correctly." : `${score} of ${order.length} right.`}</p>
          <div className={cx("mt-3 grid gap-3", buckets.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
            {buckets.map((b, bi) => (
              <div key={b} className="rounded-control bg-ink-50/70 p-3">
                <p className="text-[14px] font-semibold text-ink-600">{b}</p>
                <ul className="mt-1.5 space-y-1 text-[14.5px]">
                  {order
                    .map((it, i) => ({ it, ok: answers[i] === it.bucket }))
                    .filter(({ it }) => it.bucket === bi)
                    .map(({ it, ok }) => (
                      <li key={it.i} className="flex items-start gap-1.5">
                        {ok ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-note" aria-label="You got this" /> : <X className="mt-0.5 h-4 w-4 shrink-0 text-rose" aria-label="You missed this" />}
                        {it.text}
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
          <button type="button" onClick={reset} className="btn btn-secondary btn-sm mt-4">
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Try again
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------- the switch */

export function Block({ b, currency }) {
  switch (b.type) {
    case "p":
      return <p className={cx(P, "mt-4 first:mt-0")}>{b.text}</p>;
    case "h":
      return <h3 className="mt-8 font-sans text-[19px] font-semibold tracking-normal text-ink">{b.text}</h3>;
    case "list":
      return (
        <ul className={cx(P, "mt-4 space-y-2")}>
          {b.items.map((t, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rotate-45 bg-lavender" aria-hidden="true" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className={cx(P, "mt-4 space-y-3")}>
          {b.items.map((t, i) => (
            <li key={i} className="flex gap-3.5">
              <span className="figures mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink text-[13.5px] font-semibold text-paper" aria-hidden="true">
                {i + 1}
              </span>
              <span>{t}</span>
            </li>
          ))}
        </ol>
      );
    case "tip":
    case "warn":
      return (
        <Callout tone={b.type} title={b.title}>
          {b.text}
        </Callout>
      );
    case "example":
      return <Example {...b} />;
    case "table":
      return <Table {...b} />;
    case "check":
      return <CheckQ {...b} />;
    case "cards":
      return <Cards cards={b.cards} />;
    case "sort":
      return <Sort {...b} />;
    case "widget":
      return (
        <Suspense fallback={<Skeleton className="my-7 h-[260px] w-full rounded-panel" />}>
          <Widget name={b.name} currency={currency} {...b.props} />
        </Suspense>
      );
    default:
      return null;
  }
}
