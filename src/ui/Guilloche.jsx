// Guilloché: the fine, interlaced line patterns engraved on banknotes and
// share certificates. Generated here as SVG so they stay crisp at any size.

import { MARK_PATHS, markColors } from "../lib/mark";
import { useEffect, useMemo, useRef } from "react";

const TAU = Math.PI * 2;

export function ringPath({ radius, amp, freq, amp2 = 0, freq2 = 0, phase, points = 720 }) {
  let d = "";
  for (let i = 0; i <= points; i++) {
    const t = (i / points) * TAU;
    const r = radius + amp * Math.sin(freq * t + phase) + amp2 * Math.sin(freq2 * t - 2 * phase);
    const x = r * Math.cos(t);
    const y = r * Math.sin(t);
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d + "Z";
}

const ROSETTE_BANDS = [
  { radius: 262, amp: 14, freq: 36, amp2: 5, freq2: 72, lines: 9, color: "#8174E0", opacity: 0.55 },
  { radius: 205, amp: 30, freq: 18, amp2: 8, freq2: 6, lines: 12, color: "#2FA47F", opacity: 0.6 },
  { radius: 128, amp: 52, freq: 10, amp2: 10, freq2: 20, lines: 16, color: "#B4B2C5", opacity: 0.45 },
  { radius: 58, amp: 26, freq: 8, amp2: 0, freq2: 0, lines: 12, color: "#F0A230", opacity: 0.85 },
];

/** Build the path list for a set of rosette bands (memoise the result). */
export function rosettePaths(bands, points) {
  return bands.flatMap((band, b) =>
    Array.from({ length: band.lines }, (_, i) => ({
      key: `${b}-${i}`,
      band: b,
      // Spread each band's lines across one full wave so they cross and weave.
      d: ringPath({ ...band, points: band.points ?? points, phase: (i / band.lines) * TAU }),
      color: band.color,
      opacity: band.opacity,
    }))
  );
}

/**
 * A banknote-style rosette. `animated` engraves the lines in once on mount.
 * To turn it, wrap it in an element with the `spin-slow` class.
 */
export function Rosette({
  className = "",
  animated = false,
  bands = ROSETTE_BANDS,
  strokeWidth = 0.7,
  extent = 300,
  points = 720,
  center = true,
  delay = 0.15,
}) {
  const paths = useMemo(() => rosettePaths(bands, points), [bands, points]);
  const last = bands.length - 1;

  return (
    <svg viewBox={`${-extent} ${-extent} ${extent * 2} ${extent * 2}`} className={className} aria-hidden="true" focusable="false">
      {paths.map((p) => (
        <path
          key={p.key}
          d={p.d}
          fill="none"
          stroke={p.color}
          strokeOpacity={p.opacity}
          strokeWidth={strokeWidth}
          vectorEffect="non-scaling-stroke"
          pathLength={animated ? 1 : undefined}
          style={
            animated
              ? {
                  strokeDasharray: 1,
                  strokeDashoffset: 1,
                  animation: `engrave 2.4s cubic-bezier(.6,.05,.25,1) ${delay + (last - p.band) * 0.3}s forwards`,
                }
              : undefined
          }
        />
      ))}
      {center && <circle r={extent / 50} fill="#F0A230" />}
    </svg>
  );
}

/**
 * A horizontal security-print band, for edges of note-like panels.
 */
export function GuillocheBand({ className = "", lines = 10, color = "#8174E0", opacity = 0.35, height = 48, waves = 7 }) {
  const width = 1200;
  const paths = useMemo(
    () =>
      Array.from({ length: lines }, (_, i) => {
        const phase = (i / lines) * TAU;
        let d = "";
        for (let x = 0; x <= width; x += 4) {
          const t = (x / width) * TAU * waves;
          const y = height / 2 + height * 0.32 * Math.sin(t + phase) + height * 0.1 * Math.sin(t * 2.5 - phase);
          d += `${x === 0 ? "M" : "L"}${x} ${y.toFixed(2)}`;
        }
        return d;
      }),
    [lines, height, waves]
  );
  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className={className} aria-hidden="true" focusable="false">
      {paths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={color} strokeOpacity={opacity} strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

// Two dense engravings that turn against each other: where their lines
// cross, moiré patterns ripple across the hero, like a note under a loupe.
// Drawn once to a canvas (cheap to rotate) rather than as thousands of SVG
// path points.
const FIELD_A = [
  { radius: 560, amp: 18, freq: 60, amp2: 6, freq2: 120, lines: 14, color: "#8174E0", opacity: 0.42, points: 1100 },
  { radius: 430, amp: 34, freq: 36, amp2: 9, freq2: 12, lines: 18, color: "#2FA47F", opacity: 0.38, points: 800 },
  { radius: 290, amp: 54, freq: 22, amp2: 12, freq2: 44, lines: 22, color: "#B4B2C5", opacity: 0.18, points: 640 },
];
const FIELD_B = [
  { radius: 540, amp: 22, freq: 54, amp2: 5, freq2: 108, lines: 12, color: "#B3A9F5", opacity: 0.3, points: 1100 },
  { radius: 380, amp: 46, freq: 28, amp2: 10, freq2: 14, lines: 16, color: "#5FD3A8", opacity: 0.16, points: 800 },
];

function drawRings(canvas, bands, extent) {
  const size = canvas.clientWidth;
  if (!size) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  canvas.width = Math.round(size * dpr);
  canvas.height = Math.round(size * dpr);
  const ctx = canvas.getContext("2d");
  const scale = (size * dpr) / (extent * 2);
  ctx.setTransform(scale, 0, 0, scale, (size * dpr) / 2, (size * dpr) / 2);
  ctx.lineWidth = (0.75 * dpr) / scale;
  for (const band of bands) {
    ctx.strokeStyle = band.color;
    ctx.globalAlpha = band.opacity;
    for (let line = 0; line < band.lines; line++) {
      const phase = (line / band.lines) * TAU;
      ctx.beginPath();
      for (let i = 0; i <= band.points; i++) {
        const t = (i / band.points) * TAU;
        const r = band.radius + band.amp * Math.sin(band.freq * t + phase) + band.amp2 * Math.sin(band.freq2 * t - 2 * phase);
        const x = r * Math.cos(t);
        const y = r * Math.sin(t);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }
}

function RingCanvas({ bands, extent = 600 }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    let timer;
    let last = 0;
    const draw = () => {
      if (canvas.clientWidth === last) return;
      last = canvas.clientWidth;
      drawRings(canvas, bands, extent);
    };
    draw();
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(draw, 200);
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [bands, extent]);
  return <canvas ref={ref} className="block h-full w-full" />;
}

/** The hero background: two engravings turning slowly against each other. */
export function MoireField({ className = "", x = "72%", y = "50%" }) {
  const layer = "absolute aspect-square w-[min(1180px,150vw)] -translate-x-1/2 -translate-y-1/2";
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true" style={{ animation: "fade-in 1.8s ease-out both" }}>
      <div className={`${layer} [mask-image:radial-gradient(closest-side,#000_55%,transparent)]`} style={{ left: x, top: y }}>
        <div className="spin-slow h-full w-full">
          <RingCanvas bands={FIELD_A} />
        </div>
      </div>
      <div className={`${layer} [mask-image:radial-gradient(closest-side,#000_45%,transparent)]`} style={{ left: x, top: y }}>
        <div className="spin-slower h-full w-full">
          <RingCanvas bands={FIELD_B} />
        </div>
      </div>
    </div>
  );
}

const MEDAL_COLORS = {
  lavender: ["#8174E0", "#B3A9F5", "#EEECFB"],
  note: ["#16775A", "#5FD3A8", "#E3F2EC"],
  marigold: ["#C47A12", "#FFC871", "#FDF1DC"],
  rose: ["#C0394F", "#F2A7B4", "#FBE8EB"],
  ink: ["#1F1A3D", "#B4B2C5", "#F3F2F7"],
};

/** A badge medallion: an engraved ring around an icon. Locked medals are grey. */
export function Medallion({ icon: Icon, tone = "lavender", locked = false, size = 72, className = "" }) {
  const [deep, light, tint] = locked ? ["#B4B2C5", "#D3D2DE", "#F3F2F7"] : MEDAL_COLORS[tone];
  const ring = useMemo(
    () => Array.from({ length: 10 }, (_, i) => ringPath({ radius: 42, amp: 3.2, freq: 18, amp2: 1.2, freq2: 6, phase: (i / 10) * TAU, points: 240 })),
    []
  );
  return (
    <span className={`relative inline-grid shrink-0 place-items-center ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="-50 -50 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle r="48" fill={tint} />
        {ring.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={i % 2 ? light : deep} strokeOpacity={locked ? 0.7 : 0.85} strokeWidth="0.6" />
        ))}
        <circle r="31" fill={locked ? "#E5E4EC" : deep} />
        <circle r="31" fill="none" stroke={light} strokeOpacity="0.6" strokeWidth="1" />
      </svg>
      {Icon && <Icon className="relative" style={{ width: size * 0.3, height: size * 0.3, color: locked ? "#86839E" : "#FFFFFF" }} aria-hidden="true" />}
    </span>
  );
}

/** The Finfluent mark: a small rosette in a rounded square. */
export function Logo({ className = "", withWordmark = true, tone = "ink" }) {
  const text = tone === "light" ? "text-paper" : "text-ink";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 64 64" className="h-8 w-8 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill={tone === "light" ? "#F2F3EF" : "#1F1A3D"} />
        <g fill="none" strokeWidth="2.4" strokeLinejoin="round">
          {MARK_PATHS.map((d, i) => (
            <path key={i} d={d} stroke={markColors(tone === "light")[i]} />
          ))}
        </g>
        <circle cx="32" cy="32" r="5.5" fill="#F0A230" />
      </svg>
      {withWordmark && (
        <span className={`font-display text-[23px] font-bold leading-none tracking-[-0.02em] ${text}`}>Finfluent</span>
      )}
    </span>
  );
}
