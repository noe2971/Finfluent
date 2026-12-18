// Lesson text from src/lessons/*.js, turned into React nodes ready to draw
// with <Block>. Jargon is underlined the first time it appears, in reading
// order, so run this once per lesson (in a useMemo), not per block.

import { plain, rich } from "../../ui/rich";

const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** A lesson body as React nodes, sections with ids for the table of contents. */
export function prepareLesson(body) {
  const seen = new Set();
  let k = 0;
  const r = (t) => (t == null ? t : rich(t, seen, `k${k++}`));
  const prep = (b) => {
    if (typeof b === "string") return { type: "p", text: r(b) };
    if (b.h) return { type: "h", text: plain(b.h) };
    if (b.list) return { type: "list", items: b.list.map(r) };
    if (b.steps) return { type: "steps", items: b.steps.map(r) };
    if (b.tip) return { type: "tip", title: b.title, text: r(b.tip) };
    if (b.warn) return { type: "warn", title: b.title, text: r(b.warn) };
    if (b.example) return { type: "example", title: plain(b.example.title), lines: (b.example.lines ?? []).map(r), result: r(b.example.result) };
    if (b.table) return { type: "table", head: b.table.head.map(plain), rows: b.table.rows.map((row) => row.map(r)), caption: r(b.table.caption) };
    if (b.check) return { type: "check", q: r(b.check.q), options: b.check.options.map(plain), answer: b.check.answer, why: r(b.check.why) };
    if (b.cards) return { type: "cards", cards: b.cards.map((c) => ({ front: plain(c.front), back: plain(c.back) })) };
    if (b.sort) return { type: "sort", prompt: r(b.sort.prompt), buckets: b.sort.buckets.map(plain), items: b.sort.items.map((i) => ({ text: plain(i.text), bucket: i.bucket, why: plain(i.why) })) };
    if (b.widget) return { type: "widget", name: b.widget, props: b.props ?? {} };
    return null;
  };
  return {
    intro: r(body.intro),
    sections: body.sections.map((s, i) => ({ id: `${i + 1}-${slug(s.title)}`, title: s.title, blocks: s.blocks.map(prep).filter(Boolean) })),
    takeaways: (body.takeaways ?? []).map(r),
    sources: body.sources ?? [],
  };
}
