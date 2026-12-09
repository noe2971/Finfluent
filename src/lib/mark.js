// The Finfluent mark: two interlaced six-lobed guilloche curves, like the
// rosette on a banknote, around a gold centre. Drawn in a 64-unit box and
// shared by the logo, favicon, certificates and share images.

const TAU = Math.PI * 2;

function curve(phase) {
  let d = "";
  for (let i = 0; i <= 120; i++) {
    const a = (i / 120) * TAU;
    const r = 18 + 4.6 * Math.sin(6 * a + phase);
    d += `${i ? "L" : "M"}${(32 + r * Math.cos(a)).toFixed(1)} ${(32 + r * Math.sin(a)).toFixed(1)}`;
  }
  return `${d}Z`;
}

export const MARK_PATHS = [curve(0), curve(Math.PI)];

/** Stroke colours for a dark tile (default) or a light one. */
export const markColors = (onLight = false) => (onLight ? ["#16775A", "#5446C2"] : ["#2FA47F", "#B3A9F5"]);

/** Draw the mark on a canvas, top-left at (x, y). */
export function drawMark(ctx, x, y, size, { tile = true, colors = markColors(), centre = "#F0A230" } = {}) {
  const s = size / 64;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  if (tile) {
    ctx.fillStyle = "#1F1A3D";
    ctx.beginPath();
    ctx.roundRect(0, 0, 64, 64, 14);
    ctx.fill();
  }
  ctx.lineWidth = 2.4;
  ctx.lineJoin = "round";
  MARK_PATHS.forEach((d, i) => {
    ctx.strokeStyle = colors[i];
    ctx.stroke(new Path2D(d));
  });
  ctx.fillStyle = centre;
  ctx.beginPath();
  ctx.arc(32, 32, 5.5, 0, TAU);
  ctx.fill();
  ctx.restore();
}
