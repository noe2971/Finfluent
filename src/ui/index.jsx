// Small shared building blocks for every page.

import ReactMarkdown from "react-markdown";
import { AlertCircle, CheckCircle2, Info, TriangleAlert } from "lucide-react";

export const cx = (...classes) => classes.filter(Boolean).join(" ");

const TONE_BG = {
  note: "bg-note",
  lavender: "bg-lavender",
  marigold: "bg-marigold",
  rose: "bg-rose",
  ink: "bg-ink",
};
const TONE_STROKE = {
  note: "#16775A",
  lavender: "#8174E0",
  marigold: "#F0A230",
  rose: "#C0394F",
  ink: "#1F1A3D",
};

/** The title block at the top of every signed-in page. */
export function PageHeader({ title, description, actions, className }) {
  return (
    <header className={cx("mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="min-w-0">
        <h1 className="text-[34px] sm:text-[40px]">{title}</h1>
        {description && <p className="mt-2 max-w-prose text-[15.5px] text-ink-500">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

/** A bordered white surface for a self-contained tool. */
export function Panel({ as: Tag = "section", className, children, ...props }) {
  return (
    <Tag className={cx("panel", className)} {...props}>
      {children}
    </Tag>
  );
}

export function PanelTitle({ title, description, action, className }) {
  return (
    <div className={cx("flex items-start justify-between gap-4", className)}>
      <div className="min-w-0">
        <h2 className="font-sans text-[17px] font-semibold tracking-normal">{title}</h2>
        {description && <p className="mt-0.5 text-sm text-ink-500">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/** Horizontal progress, value from 0 to 1. */
export function ProgressBar({ value, tone = "note", className, label }) {
  const pct = Math.max(0, Math.min(1, value || 0)) * 100;
  return (
    <div
      className={cx("h-2 w-full overflow-hidden rounded-full bg-ink-100", className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      aria-label={label}
    >
      <div className={cx("h-full rounded-full transition-[width] duration-500", TONE_BG[tone])} style={{ width: `${pct}%` }} />
    </div>
  );
}

/** Circular progress, value from 0 to 1, with optional centre content. */
export function Ring({ value, size = 64, stroke = 6, tone = "note", track = "#E5E4EC", children, label }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(1, value || 0));
  return (
    <div className="relative inline-grid shrink-0 place-items-center" style={{ width: size, height: size }} role="img" aria-label={label}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={TONE_STROKE[tone]}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          style={{ transition: "stroke-dashoffset .6s ease" }}
        />
      </svg>
      {children && <div className="absolute inset-0 grid place-items-center">{children}</div>}
    </div>
  );
}

/** A two-to-four option switch, e.g. Yes / No. */
export function Segmented({ value, onChange, options, label, className }) {
  return (
    <div role="radiogroup" aria-label={label} className={cx("inline-flex rounded-control border border-ink-200 bg-white p-1", className)}>
      {options.map((opt) => {
        const selected = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(opt.value)}
            className={cx(
              "rounded-[7px] px-4 py-1.5 text-sm font-semibold transition-colors",
              selected ? "bg-ink text-paper" : "text-ink-500 hover:text-ink"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

const NOTICE = {
  info: { Icon: Info, cls: "border-lavender/30 bg-lavender-tint text-ink-800", icon: "text-lavender-dark" },
  success: { Icon: CheckCircle2, cls: "border-note/25 bg-note-tint text-ink-800", icon: "text-note" },
  warning: { Icon: TriangleAlert, cls: "border-marigold/40 bg-marigold-tint text-ink-800", icon: "text-marigold-dark" },
  error: { Icon: AlertCircle, cls: "border-rose/30 bg-rose-tint text-ink-800", icon: "text-rose" },
};

/** An inline message: what happened and what to do next. */
export function Notice({ tone = "info", children, action, className }) {
  const { Icon, cls, icon } = NOTICE[tone];
  return (
    <div role={tone === "error" ? "alert" : "status"} className={cx("flex items-start gap-3 rounded-control border px-4 py-3 text-sm", cls, className)}>
      <Icon className={cx("mt-0.5 h-4 w-4 shrink-0", icon)} aria-hidden="true" />
      <div className="min-w-0 flex-1 leading-relaxed">{children}</div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/** What to show when a list or tool has nothing in it yet. */
export function EmptyState({ icon: Icon, title, children, action, className }) {
  return (
    <div className={cx("flex flex-col items-center px-6 py-10 text-center", className)}>
      {Icon && (
        <div className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-ink-50 text-ink-500">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      )}
      <p className="font-semibold text-ink">{title}</p>
      {children && <p className="mt-1 max-w-sm text-sm text-ink-500">{children}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Skeleton({ className }) {
  return <div className={cx("animate-pulse rounded-md bg-ink-100", className)} aria-hidden="true" />;
}

export function TypingDots({ className }) {
  return (
    <span className={cx("inline-flex items-center gap-1", className)} aria-label="Thinking">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-lavender-dark"
          style={{ animation: `pulse-dot 1.2s ${i * 0.15}s infinite ease-in-out` }}
        />
      ))}
    </span>
  );
}

export function Spinner({ className }) {
  return (
    <svg className={cx("h-4 w-4 animate-spin", className)} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Markdown written by the AI, styled for reading. Links open in a new tab. */
export function AiText({ children, className }) {
  return (
    <div className={cx("ai-prose", className)}>
      <ReactMarkdown
        components={{
          a: ({ node: _node, ...props }) => <a {...props} target="_blank" rel="noopener noreferrer" />,
        }}
      >
        {children || ""}
      </ReactMarkdown>
    </div>
  );
}

/** A signed change, coloured green for up and rose for down. */
export function Change({ value, suffix = "%", decimals = 2, className }) {
  if (value === null || value === undefined || Number.isNaN(value)) return null;
  const up = value >= 0;
  return (
    <span className={cx("figures font-semibold", up ? "text-note" : "text-rose", className)}>
      {up ? "+" : "−"}
      {Math.abs(value).toFixed(decimals)}
      {suffix}
    </span>
  );
}

/** Field wrapper with a label and optional hint. */
export function Field({ label, hint, htmlFor, children, className }) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={htmlFor} className="field-label">
          {label}
        </label>
      )}
      {children}
      {hint && <p className="field-hint">{hint}</p>}
    </div>
  );
}

/** The standing note shown beside AI-generated money information. */
export function EducationalNote({ className }) {
  return (
    <p className={cx("text-[13.5px] leading-relaxed text-ink-500", className)}>
      Written by AI for learning, not personal financial advice. Check the facts and consider a qualified adviser before making decisions.
    </p>
  );
}
