// A half-circle gauge for the money health score.

const TONE = { note: "#16775A", marigold: "#F0A230", rose: "#C0394F" };

export function ScoreDial({ score, band, size = 220, dark = false }) {
  const r = 80;
  const cx = 100;
  const cy = 96;
  const point = (pct) => {
    const a = Math.PI * (1 - pct / 100);
    return [cx + r * Math.cos(a), cy - r * Math.sin(a)];
  };
  const arc = (from, to) => {
    const [x0, y0] = point(from);
    const [x1, y1] = point(to);
    return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
  };
  const clamped = Math.max(0, Math.min(100, score));
  const [nx, ny] = point(clamped);
  return (
    <div className="relative" style={{ width: size }} role="img" aria-label={`Money health score ${score} out of 100: ${band.label}`}>
      <svg viewBox="0 0 200 110" className="w-full" aria-hidden="true">
        {/* Band markers: 0–39, 40–79, 80–100 */}
        <path d={arc(0, 39)} fill="none" stroke={dark ? "rgba(242,167,180,.25)" : "#FBE8EB"} strokeWidth="14" />
        <path d={arc(40, 79)} fill="none" stroke={dark ? "rgba(255,200,113,.22)" : "#FDF1DC"} strokeWidth="14" />
        <path d={arc(80, 100)} fill="none" stroke={dark ? "rgba(95,211,168,.22)" : "#E3F2EC"} strokeWidth="14" />
        {clamped > 0 && (
          <path d={arc(0, clamped)} fill="none" stroke={TONE[band.tone]} strokeWidth="14" strokeLinecap="round" style={{ transition: "all .8s ease" }} />
        )}
        <circle cx={nx} cy={ny} r="9" fill={dark ? "#120E28" : "#fff"} stroke={TONE[band.tone]} strokeWidth="4" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center">
        <p className={`numeral text-[44px] ${dark ? "text-paper" : "text-ink"}`}>{score}</p>
        <p className="mt-1 text-[14px] font-semibold" style={{ color: dark ? undefined : TONE[band.tone] }}>
          <span className={dark ? "text-paper/90" : ""}>{band.label}</span>
        </p>
      </div>
    </div>
  );
}
