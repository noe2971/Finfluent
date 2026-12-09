// Charts shared by the calculators, goals and practice portfolio.

import { Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatMoney, formatMoneyShort } from "../lib/format";

const TICK = { fontSize: 13, fill: "#6E6A8A" };

function MoneyTooltip({ active, payload, label, currency, labelFormat }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-control border border-ink-100 bg-white px-3.5 py-2.5 text-[14px] shadow-lift">
      <p className="mb-1 font-semibold text-ink">{labelFormat ? labelFormat(label) : label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="figures flex items-center gap-2 text-ink-700">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} aria-hidden="true" />
          {p.name}: <span className="font-semibold text-ink">{formatMoney(p.value, currency)}</span>
        </p>
      ))}
    </div>
  );
}

const shortTick = (currency) => (v) => formatMoneyShort(v, currency, { style: "note" }).replace(/\.\d+(?= ?(Cr|L))/, (m) => m.slice(0, 2));

/**
 * Two areas over time: what you put in, and what it's worth.
 * `data` rows need `year` plus the keys named in `series`.
 */
export function GrowthChart({
  data,
  currency,
  height = 300,
  series = [
    { key: "invested", name: "Paid in", color: "#F0A230" },
    { key: "value", name: "Worth", color: "#16775A" },
  ],
  xLabel = (y) => `Year ${y}`,
  // Axis ticks: years read "Now, 5y, 10y"; anything else (dates) is shown as is.
  xTick = (y) => (typeof y === "number" ? (y === 0 ? "Now" : `${y}y`) : y),
  fitToData = false,
}) {
  // fitToData zooms the y-axis onto the values (for balances that move a few
  // percent). Both ends are rounded to a step that suits the range, so the
  // gridlines land on even amounts.
  let domain = [0, "auto"];
  if (fitToData) {
    const values = data.flatMap((row) => series.map((s) => Number(row[s.key]))).filter(Number.isFinite);
    if (values.length) {
      const lo = Math.min(...values) * 0.985;
      const hi = Math.max(...values) * 1.015;
      const step = Math.max(1, 10 ** Math.floor(Math.log10(Math.max(hi - lo, 1))));
      domain = [Math.floor(lo / step) * step, Math.ceil(hi / step) * step];
    }
  }
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 6, bottom: 0, left: 0 }}>
          <defs>
            {series.map((s) => (
              <linearGradient key={s.key} id={`g-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={s.color} stopOpacity={0.28} />
                <stop offset="100%" stopColor={s.color} stopOpacity={0.02} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid vertical={false} stroke="#E5E4EC" />
          <XAxis dataKey="year" tick={TICK} axisLine={false} tickLine={false} minTickGap={24} tickFormatter={xTick} />
          <YAxis
            tick={TICK}
            axisLine={false}
            tickLine={false}
            // Zoomed in, ticks sit close together: show them in full so no two read the same.
            width={fitToData ? 84 : 64}
            tickFormatter={fitToData ? (v) => formatMoney(v, currency) : shortTick(currency)}
            domain={domain}
          />
          <Tooltip content={<MoneyTooltip currency={currency} labelFormat={xLabel} />} cursor={{ stroke: "#B4B2C5", strokeDasharray: "3 3" }} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 14, paddingTop: 8 }} />
          {series.map((s) => (
            <Area
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.name}
              stroke={s.color}
              strokeWidth={2.2}
              strokeDasharray={s.dashed ? "6 5" : undefined}
              fill={`url(#g-${s.key})`}
              dot={false}
              activeDot={{ r: 4 }}
              animationDuration={600}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

/** Stacked yearly bars, e.g. a loan's interest and principal. */
export function StackedBars({ data, currency, keys, height = 280, xLabel = (y) => `Year ${y}` }) {
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 6, bottom: 0, left: 0 }}>
          <CartesianGrid vertical={false} stroke="#E5E4EC" />
          <XAxis dataKey="year" tick={TICK} axisLine={false} tickLine={false} />
          <YAxis tick={TICK} axisLine={false} tickLine={false} width={64} tickFormatter={shortTick(currency)} />
          <Tooltip content={<MoneyTooltip currency={currency} labelFormat={xLabel} />} cursor={{ fill: "rgba(31,26,61,0.04)" }} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 14, paddingTop: 8 }} />
          {keys.map((k, i) => (
            <Bar key={k.key} dataKey={k.key} name={k.name} stackId="a" fill={k.color} radius={i === keys.length - 1 ? [4, 4, 0, 0] : 0} animationDuration={600} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
