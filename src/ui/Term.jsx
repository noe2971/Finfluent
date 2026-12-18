// Jargon with its meaning one hover, tap or Tab key away. <Term> underlines a
// word and shows the glossary definition in a small card. See ui/rich.js for
// turning whole paragraphs of lesson prose into underlined text.

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { glossaryEntry } from "../lib/glossary";

const GAP = 8;

function useCardPosition(open, anchor, card) {
  const [pos, setPos] = useState(null);
  const place = useCallback(() => {
    const a = anchor.current?.getBoundingClientRect();
    const c = card.current;
    if (!a || !c) return;
    const width = c.offsetWidth;
    const height = c.offsetHeight;
    const left = Math.min(Math.max(GAP, a.left + a.width / 2 - width / 2), window.innerWidth - width - GAP);
    const below = a.bottom + GAP + height <= window.innerHeight || a.top - GAP - height < 0;
    setPos({ left, top: below ? a.bottom + 6 : a.top - height - 6, below });
  }, [anchor, card]);

  useLayoutEffect(() => {
    if (!open) return setPos(null);
    place();
  }, [open, place]);

  useEffect(() => {
    if (!open) return;
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
    };
  }, [open, place]);

  return pos;
}

/**
 * A glossary word. `term` names the entry (defaults to the text shown);
 * `definition` overrides the glossary, for one-off explanations.
 */
export function Term({ term, definition, children, className }) {
  const label = children ?? term;
  const entry = definition ? { term: term ?? String(label), definition } : glossaryEntry(term ?? (typeof label === "string" ? label : ""));
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const anchor = useRef(null);
  const card = useRef(null);
  const timer = useRef(0);
  const id = useId();
  const pos = useCardPosition(open, anchor, card);

  const show = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), 60);
  };
  const hide = () => {
    clearTimeout(timer.current);
    if (pinned) return;
    timer.current = setTimeout(() => setOpen(false), 140);
  };
  const close = useCallback(() => {
    clearTimeout(timer.current);
    setOpen(false);
    setPinned(false);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    const onDown = (e) => {
      if (!anchor.current?.contains(e.target) && !card.current?.contains(e.target)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, close]);

  if (!entry) return label;

  return (
    <>
      <button
        ref={anchor}
        type="button"
        className={`jargon ${className || ""}`}
        aria-describedby={open ? id : undefined}
        aria-expanded={open}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={(e) => !card.current?.contains(e.relatedTarget) && hide()}
        onClick={() => {
          if (open && pinned) return close();
          clearTimeout(timer.current);
          setOpen(true);
          setPinned(true);
        }}
      >
        {label}
      </button>
      {open &&
        createPortal(
          <span
            ref={card}
            id={id}
            role="tooltip"
            onMouseEnter={() => clearTimeout(timer.current)}
            onMouseLeave={hide}
            className="jargon-card"
            style={pos ? { left: pos.left, top: pos.top } : { left: -9999, top: 0 }}
            data-side={pos?.below === false ? "top" : "bottom"}
          >
            <span className="block font-semibold text-ink">{entry.term.replace(/ \(.*\)$/, "")}</span>
            <span className="mt-1 block text-[14.5px] leading-relaxed text-ink-700">{entry.definition}</span>
            {entry.slug && (
              <Link to={`/glossary#${entry.slug}`} onClick={close} className="mt-2 inline-block text-[13.5px] font-semibold text-lavender-dark hover:text-ink">
                Open in the glossary
              </Link>
            )}
          </span>,
          document.body
        )}
    </>
  );
}
