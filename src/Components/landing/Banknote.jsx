// The hero's "living banknote": a holographic note whose denomination is
// what a monthly investment could grow to by 60. It tilts toward the
// pointer, and the controls underneath reprint it as you change them.

import { MARK_PATHS } from "../../lib/mark";
import { useId, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { sip } from "../../lib/calc";
import { formatMoney, formatMoneyShort } from "../../lib/format";
import { GuillocheBand, Rosette } from "../../ui/Guilloche";
import { cx } from "../../ui";

export const RATE_PRESETS = {
  INR: [
    { key: "savings", label: "Savings account", rate: 3 },
    { key: "fd", label: "Fixed deposit", rate: 7 },
    { key: "index", label: "Index fund", rate: 12 },
  ],
  USD: [
    { key: "savings", label: "Savings account", rate: 4 },
    { key: "bonds", label: "Bond fund", rate: 5 },
    { key: "index", label: "Index fund", rate: 10 },
  ],
};

const MONTHLY = {
  INR: { min: 500, max: 50000, step: 500, initial: 2000 },
  USD: { min: 10, max: 2000, step: 10, initial: 100 },
};

const RETIRE_AT = 60;

// A smaller, brighter rosette for the note itself.
const NOTE_ROSETTE = [
  { radius: 250, amp: 18, freq: 30, amp2: 6, freq2: 60, lines: 10, color: "#B3A9F5", opacity: 0.7, points: 540 },
  { radius: 175, amp: 40, freq: 14, amp2: 10, freq2: 7, lines: 12, color: "#5FD3A8", opacity: 0.75, points: 480 },
  { radius: 92, amp: 46, freq: 9, amp2: 8, freq2: 18, lines: 14, color: "#FFC871", opacity: 0.8, points: 360 },
];

/** The growth curve engraved across the note: value against money paid in. */
function EngravedCurve({ series }) {
  const w = 600;
  const h = 120;
  const max = series[series.length - 1]?.value || 1;
  const pts = series.map((p, i) => [(i / Math.max(series.length - 1, 1)) * w, h - (p.value / max) * (h - 6)]);
  const paid = series.map((p, i) => [(i / Math.max(series.length - 1, 1)) * w, h - (p.invested / max) * (h - 6)]);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
  const paidLine = paid.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="note-curve" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#5FD3A8" stopOpacity="0.45" />
          <stop offset="1" stopColor="#5FD3A8" stopOpacity="0" />
        </linearGradient>
        <pattern id="note-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="5" stroke="#E3F2EC" strokeOpacity="0.28" strokeWidth="1" />
        </pattern>
      </defs>
      <path d={`${line}L${w} ${h}L0 ${h}Z`} fill="url(#note-curve)" />
      <path d={`${line}L${w} ${h}L0 ${h}Z`} fill="url(#note-hatch)" />
      <path d={paidLine} fill="none" stroke="#FFC871" strokeOpacity="0.75" strokeWidth="1.5" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
      <path d={line} fill="none" stroke="#E3F2EC" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** The note. Purely visual: every figure on it is repeated in the controls for screen readers. */
export function Banknote({ value, monthly, startAge, currency, series }) {
  const stage = useRef(null);
  const note = useRef(null);

  const onMove = (e) => {
    if (e.pointerType === "touch" || !note.current) return;
    const r = note.current.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    const s = note.current.style;
    s.setProperty("--ry", `${((px - 0.5) * 18).toFixed(2)}deg`);
    s.setProperty("--rx", `${((0.5 - py) * 14).toFixed(2)}deg`);
    s.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    s.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  };
  const onLeave = () => {
    const s = note.current?.style;
    if (!s) return;
    s.setProperty("--ry", "0deg");
    s.setProperty("--rx", "0deg");
    s.setProperty("--mx", "30%");
    s.setProperty("--my", "20%");
  };

  const short = formatMoneyShort(value, currency, { style: "note" });
  const serial = `${startAge}F ${String(Math.round(monthly)).padStart(6, "0")}`;

  return (
    <div ref={stage} onPointerMove={onMove} onPointerLeave={onLeave} className="[perspective:1600px]" aria-hidden="true">
      <div style={{ animation: "deal 1.25s cubic-bezier(.2,.8,.2,1) .5s both" }}>
        <div
          ref={note}
          className="relative aspect-[1.5/1] w-full overflow-hidden rounded-[18px] shadow-note ring-1 ring-white/15 sm:aspect-[1.85/1]"
          style={{
            containerType: "inline-size",
            transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
            transition: "transform .25s ease-out",
            "--mx": "30%",
            "--my": "20%",
          }}
        >
          {/* Paper */}
          <div className="absolute inset-0" style={{ background: "radial-gradient(120% 150% at 28% 38%, #1F9271 0%, #136B51 42%, #0A4232 100%)" }} />
          <div
            className="absolute inset-0 opacity-[0.16]"
            style={{ backgroundImage: "repeating-linear-gradient(112deg, rgba(255,255,255,.5) 0 1px, transparent 1px 6px)" }}
          />

          {/* Engraving */}
          <div className="absolute left-[-11%] top-1/2 aspect-square w-[41%] -translate-y-1/2 opacity-90">
            <div className="spin-slow h-full w-full">
              <Rosette bands={NOTE_ROSETTE} extent={300} strokeWidth={0.8} center={false} className="h-full w-full" />
            </div>
          </div>
          <div className="absolute inset-x-[4%] bottom-[9%] h-[34%] opacity-90">
            <EngravedCurve series={series} />
          </div>
          <GuillocheBand className="absolute inset-x-0 bottom-0 h-[8%] w-full" color="#B3A9F5" opacity={0.55} lines={7} waves={11} />

          {/* Watermark window and security thread */}
          <div className="absolute right-[4%] top-[16%] grid aspect-square w-[17%] place-items-center rounded-full bg-white/[0.07] ring-1 ring-white/15">
            <svg viewBox="0 0 64 64" className="h-[62%] w-[62%] opacity-40">
              <g fill="none" stroke="#E3F2EC" strokeWidth="2.2" strokeLinejoin="round">
                {MARK_PATHS.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>
            </svg>
          </div>
          {/* A windowed security thread: foil that weaves in and out of the paper. */}
          <div
            className="foil absolute right-[24%] top-0 h-full w-[2.6%] opacity-70 mix-blend-screen"
            style={{
              filter: "hue-rotate(calc(var(--ry, 0deg) * 8)) saturate(1.1)",
              maskImage: "repeating-linear-gradient(to bottom, #000 0 18px, transparent 18px 30px)",
              WebkitMaskImage: "repeating-linear-gradient(to bottom, #000 0 18px, transparent 18px 30px)",
            }}
          />

          {/* Inner frame */}
          <div className="absolute inset-[3%] rounded-[12px] border border-white/20" />

          {/* Print */}
          <div className="absolute left-[6%] right-[6%] top-[7%] flex items-start justify-between">
            <p className="font-display font-semibold text-white/85" style={{ fontSize: "clamp(12px, 2.6cqw, 17px)" }}>
              Finfluent Reserve
            </p>
            <p className="numeral text-marigold-light" style={{ fontSize: "clamp(11px, 2.3cqw, 15px)", letterSpacing: "0.08em" }}>
              {serial}
            </p>
          </div>
          <div className="absolute left-[33%] right-[27%] top-[27%] sm:top-[25%]">
            <p className="font-medium text-white/85" style={{ fontSize: "clamp(12px, 2.5cqw, 16px)" }}>
              Could be worth, at {RETIRE_AT}
            </p>
            <p
              key={short}
              className="numeral mt-[0.3em] whitespace-nowrap text-white [text-shadow:0_2px_18px_rgba(5,40,30,.6)]"
              style={{ fontSize: "clamp(30px, 8.4cqw, 56px)" }}
            >
              {short}
            </p>
          </div>

          {/* Microprint along the bottom edge */}
          <p
            className="absolute inset-x-[4%] bottom-[9.5%] overflow-hidden whitespace-nowrap font-semibold uppercase text-white/45"
            style={{ fontSize: "6px", letterSpacing: "0.18em" }}
          >
            {"Compounding rewards patience ✦ ".repeat(14)}
          </p>

          {/* Glare that follows the pointer */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(55% 75% at var(--mx) var(--my), rgba(255,255,255,.28), transparent 65%)", mixBlendMode: "soft-light" }}
          />
        </div>
      </div>
    </div>
  );
}

function SliderRow({ label, value, display, min, max, step, onChange, valueText }) {
  const id = useId();
  const fill = `${((value - min) / (max - min)) * 100}%`;
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[15px] text-ink-200">
          {label}
        </label>
        <span className="numeral text-[20px] text-paper">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        className="range range-dark"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-valuetext={valueText}
        style={{ "--fill": fill }}
      />
    </div>
  );
}

/** Banknote plus its controls: the interactive centrepiece of the hero. */
export function HeroCalculator({ currency, onCurrency }) {
  const limits = MONTHLY[currency];
  const [monthlyByCurrency, setMonthlyByCurrency] = useState({ INR: MONTHLY.INR.initial, USD: MONTHLY.USD.initial });
  const monthly = monthlyByCurrency[currency];
  const [startAge, setStartAge] = useState(21);
  const [presetKey, setPresetKey] = useState("index");
  const presets = RATE_PRESETS[currency];
  const preset = presets.find((p) => p.key === presetKey) ?? presets[presets.length - 1];

  const result = useMemo(() => sip({ monthly, rate: preset.rate, years: RETIRE_AT - startAge }), [monthly, preset.rate, startAge]);
  const later = useMemo(
    () => sip({ monthly, rate: preset.rate, years: Math.max(0, RETIRE_AT - startAge - 5) }),
    [monthly, preset.rate, startAge]
  );
  const waitCost = result.value - later.value;
  const money = (v) => formatMoney(v, currency);
  const words = (v) => formatMoneyShort(v, currency);

  return (
    <div className="relative">
      <Banknote value={result.value} monthly={monthly} startAge={startAge} currency={currency} series={result.series} />

      <div
        className="relative mt-6 rounded-panel border border-white/10 bg-ink-950/70 p-5 backdrop-blur-md sm:p-6"
        style={{ animation: "fade-up .8s ease-out 1.25s both" }}
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <p className="text-[15px] font-semibold text-paper">What could your money become?</p>
          <div role="radiogroup" aria-label="Currency" className="flex rounded-full border border-white/15 p-0.5">
            {[
              { code: "INR", label: "₹" },
              { code: "USD", label: "$" },
            ].map((c) => (
              <button
                key={c.code}
                type="button"
                role="radio"
                aria-checked={currency === c.code}
                aria-label={c.code === "INR" ? "Rupees" : "Dollars"}
                onClick={() => onCurrency(c.code)}
                className={cx(
                  "h-8 w-9 rounded-full text-[15px] font-semibold transition-colors",
                  currency === c.code ? "bg-paper text-ink" : "text-ink-200 hover:text-white"
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
          <SliderRow
            label="Invest each month"
            value={monthly}
            display={money(monthly)}
            valueText={money(monthly)}
            min={limits.min}
            max={limits.max}
            step={limits.step}
            onChange={(v) => setMonthlyByCurrency((prev) => ({ ...prev, [currency]: v }))}
          />
          <SliderRow
            label="Starting at age"
            value={startAge}
            display={startAge}
            valueText={`${startAge} years old`}
            min={16}
            max={50}
            step={1}
            onChange={setStartAge}
          />
        </div>

        <div className="mt-5">
          <p id="hero-rate" className="mb-2 text-[15px] text-ink-200">
            Put it in
          </p>
          <div role="radiogroup" aria-labelledby="hero-rate" className="flex flex-wrap gap-2">
            {presets.map((p) => (
              <button
                key={p.key}
                type="button"
                role="radio"
                aria-checked={p.key === preset.key}
                onClick={() => setPresetKey(p.key)}
                className={cx(
                  "rounded-full border px-3.5 py-2 text-[14px] font-semibold transition-colors",
                  p.key === preset.key
                    ? "border-note-bright bg-note-bright/15 text-white"
                    : "border-white/15 text-ink-200 hover:border-white/35 hover:text-white"
                )}
              >
                {p.label} <span className="font-normal opacity-80">{p.rate}%</span>
              </button>
            ))}
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 sm:grid-cols-3">
          <div>
            <dt className="text-[14px] text-ink-300">At {RETIRE_AT} you could have</dt>
            <dd className="numeral mt-1.5 text-[22px] text-note-bright" aria-live="polite">
              {words(result.value)}
            </dd>
          </div>
          <div>
            <dt className="text-[14px] text-ink-300">You put in</dt>
            <dd className="numeral mt-1.5 text-[22px] text-paper">{words(result.invested)}</dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className="text-[14px] text-ink-300">Wait 5 years and lose</dt>
            <dd className="numeral mt-1.5 text-[22px] text-marigold-light">{words(waitCost)}</dd>
          </div>
        </dl>
        <p className="mt-4 text-[13.5px] leading-relaxed text-ink-300">
          Illustration only, at a steady {preset.rate}% a year. Real returns go up and down and aren’t guaranteed.{" "}
          <Link to={`/tools/sip-calculator?monthly=${monthly}&rate=${preset.rate}&years=${RETIRE_AT - startAge}`} className="font-semibold text-paper underline decoration-white/30 underline-offset-4 hover:decoration-white">
            Open the full SIP calculator
          </Link>
        </p>
      </div>
    </div>
  );
}
