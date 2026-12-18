// Lesson prose with jargon underlined: the first time each glossary word
// appears in a lesson it becomes a <Term> showing its meaning on hover.

import { Fragment, createElement } from "react";
import { glossaryEntry, TERM_PATTERN } from "../lib/glossary";
import { Term } from "./Term";

// [[term]] or [[glossary term|shown words]] always underlines; **bold** is bold.
const MARKUP = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]|\*\*([^*]+)\*\*/g;

function autoTerms(text, seen, keyBase) {
  const out = [];
  let last = 0;
  let n = 0;
  for (const m of text.matchAll(TERM_PATTERN)) {
    const entry = glossaryEntry(m[1]);
    if (!entry || seen.has(entry.slug)) continue;
    seen.add(entry.slug);
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(createElement(Term, { key: `${keyBase}-t${n++}`, term: entry.slug }, m[0]));
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/**
 * Lesson prose as React nodes. The first time each glossary word appears in
 * a lesson (tracked by `seen`), it is underlined with its meaning on hover.
 * Call it while preparing a lesson, not inside child components, so the
 * "first time" is decided once, in reading order.
 */
export function rich(text, seen = new Set(), key = "r") {
  if (typeof text !== "string") return text;
  const out = [];
  let last = 0;
  let n = 0;
  for (const m of text.matchAll(MARKUP)) {
    if (m.index > last) out.push(...autoTerms(text.slice(last, m.index), seen, `${key}-${n++}`));
    if (m[3]) {
      // Bold can hold [[terms]] too, so run the inner text through rich().
      out.push(createElement("strong", { key: `${key}-b${n++}`, className: "font-semibold text-ink" }, rich(m[3], seen, `${key}-${n++}`)));
    } else {
      const shown = m[2] ?? m[1];
      const entry = glossaryEntry(m[1]);
      if (entry) seen.add(entry.slug);
      out.push(entry ? createElement(Term, { key: `${key}-m${n++}`, term: entry.slug }, shown) : shown);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(...autoTerms(text.slice(last), seen, `${key}-${n++}`));
  return createElement(Fragment, null, ...out);
}

/** Text with markup removed, for places that can't hold links (buttons, titles). */
export const plain = (text) => (typeof text === "string" ? text.replace(MARKUP, (_, term, shown, bold) => (bold !== undefined ? plain(bold) : (shown ?? term))) : text);
