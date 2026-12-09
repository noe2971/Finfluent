// Profile: what the user tells us about their money. Every field is optional.

import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { Camera, Check, Save, Trash2 } from "lucide-react";
import { useSession } from "../lib/session";
import { CURRENCIES } from "../lib/format";
import { profileCompleteness } from "../lib/money";
import { cx, Field, PageHeader, Panel, Ring, Segmented, Spinner } from "../ui";

const BIG_EXPENSES = ["Education", "Groceries", "Food Delivery", "Clothes", "Transport", "Other"];
const DEBTS = ["Car Loan", "House Loan", "Education Loan", "Medical Loan", "Other"];
const INVESTMENTS = ["Stocks", "Bonds", "Crypto", "Gold", "Real Estate", "Other"];
const INSURANCE = ["Health Insurance", "Life Insurance"];

const SECTIONS = [
  { id: "about", label: "About you" },
  { id: "income", label: "Income and spending" },
  { id: "safety", label: "Savings and safety net" },
  { id: "debts", label: "Debts" },
  { id: "investing", label: "Investing" },
  { id: "goals", label: "Goals" },
];

const EMPTY = {
  name: "",
  age: "",
  currency: "",
  salary: "",
  costs: "",
  bigExpenses: [],
  liabilities: {},
  currentInvestments: [],
  savings: "",
  savingsAmount: "",
  emergencyFund: "",
  emergencyFundAmount: "",
  desiredInvestments: [],
  insurance: [],
  goals: "",
  mail: "",
  phoneNumber: "",
  profilePhoto: null,
};

const str = (v) => (typeof v === "number" || typeof v === "string" ? String(v) : "");
const cleanArray = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === "string" && x.length > 1) : []);
const cleanDebts = (obj) => {
  if (!obj || typeof obj !== "object") return {};
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== "" && v !== null && !Number.isNaN(Number(v))).map(([k, v]) => [k, str(v)]));
};

function fromProfile(p) {
  return {
    ...EMPTY,
    name: p.name || "",
    age: str(p.age),
    currency: p.currency || "",
    salary: str(p.salary),
    costs: str(p.costs),
    bigExpenses: cleanArray(p.bigExpenses),
    liabilities: p.liabilities && typeof p.liabilities === "object" ? Object.fromEntries(Object.entries(p.liabilities).map(([k, v]) => [k, str(v)])) : {},
    currentInvestments: cleanArray(p.currentInvestments),
    savings: p.savings || "",
    savingsAmount: str(p.savingsAmount),
    emergencyFund: p.emergencyFund || "",
    emergencyFundAmount: str(p.emergencyFundAmount),
    desiredInvestments: cleanArray(p.desiredInvestments),
    insurance: cleanArray(p.insurance),
    goals: p.goals || "",
    mail: p.mail || "",
    phoneNumber: p.phoneNumber || "",
    profilePhoto: p.profilePhoto || null,
  };
}

/** Shrink a photo to a 256px square JPEG so it fits comfortably in the profile. */
function resizePhoto(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const size = 256;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      const side = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("That image couldn't be read."));
    };
    img.src = url;
  });
}

function Chips({ options, selected, onToggle, label }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {options.map((opt) => {
        const on = selected.includes(opt);
        return (
          <button key={opt} type="button" aria-pressed={on} onClick={() => onToggle(opt)} className={cx("chip", on ? "chip-on" : "chip-off")}>
            {on && <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />}
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function Section({ id, title, description, children }) {
  return (
    <Panel id={id} className="scroll-mt-24 p-6 sm:p-8">
      <h2 className="font-sans text-lg font-semibold tracking-normal">{title}</h2>
      {description && <p className="mt-1 text-[15px] text-ink-500">{description}</p>}
      <div className="mt-6 space-y-6">{children}</div>
    </Panel>
  );
}

export default function Profile() {
  const { user, profile, profileLoading, updateProfile } = useSession();
  const initial = useMemo(() => fromProfile(profile), [profile]);
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);

  // Load the saved profile once it arrives.
  useEffect(() => {
    if (!profileLoading) setForm(fromProfile(profile));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profileLoading]);

  const dirty = JSON.stringify(form) !== JSON.stringify(initial);
  const completeness = profileCompleteness(form);
  const money = form.currency || "USD";

  const set = (field, value) => setForm((f) => ({ ...f, [field]: value }));
  const onInput = (e) => set(e.target.name, e.target.value);
  const toggle = (field, option) =>
    setForm((f) => ({ ...f, [field]: f[field].includes(option) ? f[field].filter((x) => x !== option) : [...f[field], option] }));
  const toggleDebt = (option) =>
    setForm((f) => {
      const next = { ...f.liabilities };
      if (option in next) delete next[option];
      else next[option] = "";
      return { ...f, liabilities: next };
    });

  const onPhoto = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!/^image\/(jpeg|png|gif|webp)$/.test(file.type)) {
      toast.error("Use a JPEG, PNG, GIF or WebP image.");
      return;
    }
    try {
      set("profilePhoto", await resizePhoto(file));
    } catch (err) {
      toast.error(err.message);
    }
  };

  const save = async (e) => {
    e?.preventDefault();
    setSaving(true);
    try {
      const patch = {
        ...form,
        bigExpenses: cleanArray(form.bigExpenses),
        currentInvestments: cleanArray(form.currentInvestments),
        desiredInvestments: cleanArray(form.desiredInvestments),
        insurance: cleanArray(form.insurance),
        liabilities: cleanDebts(form.liabilities),
        savingsAmount: form.savings === "Yes" ? form.savingsAmount : "",
        emergencyFundAmount: form.emergencyFund === "Yes" ? form.emergencyFundAmount : "",
        currency: form.currency || "USD",
      };
      await updateProfile(patch);
      setForm(fromProfile(patch));
      toast.success("Profile saved");
    } catch (err) {
      toast.error(err.message || "Your profile couldn't be saved. Try again.");
    } finally {
      setSaving(false);
    }
  };

  if (profileLoading) {
    return (
      <div className="flex items-center gap-3 text-ink-500">
        <Spinner /> Loading your profile
      </div>
    );
  }

  const displayName = form.name || user?.displayName || "Your profile";
  const initials = displayName.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const amountLabel = (text) => `${text} (${money})`;

  return (
    <>
      <PageHeader
        title="Profile"
        description="Everything here is optional, and only used to tailor your action plan and the coach's answers. Share only what you're comfortable with."
      />

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* Summary */}
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <div className="flex items-center gap-4 lg:flex-col lg:items-start">
            <div className="relative">
              {form.profilePhoto ? (
                <img src={form.profilePhoto} alt="" className="h-24 w-24 rounded-full object-cover" />
              ) : (
                <span className="grid h-24 w-24 place-items-center rounded-full bg-lavender font-display text-3xl text-white">{initials}</span>
              )}
              <label className="absolute -bottom-1 -right-1 grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-ink-100 bg-white text-ink-700 shadow-lift hover:text-ink">
                <Camera className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">Upload a photo</span>
                <input type="file" accept="image/jpeg,image/png,image/gif,image/webp" className="sr-only" onChange={onPhoto} />
              </label>
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-2xl">{displayName}</p>
              <p className="truncate text-sm text-ink-500">{user?.email}</p>
              {form.profilePhoto && (
                <button type="button" onClick={() => set("profilePhoto", null)} className="mt-1 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-rose">
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Remove photo
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3 rounded-panel border border-ink-100 bg-white p-4">
            <Ring value={completeness / 100} size={48} stroke={5} tone={completeness === 100 ? "note" : "lavender"} label={`Profile ${completeness}% complete`}>
              <span className="figures text-[13px] font-semibold">{completeness}%</span>
            </Ring>
            <p className="text-sm text-ink-700">
              {completeness === 100 ? "Complete. Your plan uses all of it." : "The more you add, the more specific your plan gets."}
            </p>
          </div>

          <nav className="mt-6 hidden lg:block" aria-label="Profile sections">
            <ul className="space-y-1 text-[15px]">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="block rounded-control px-3 py-1.5 text-ink-500 hover:bg-white hover:text-ink">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Form */}
        <form onSubmit={save} className="space-y-6 pb-28">
          <Section id="about" title="About you">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" htmlFor="name">
                <input id="name" name="name" className="field" value={form.name} onChange={onInput} autoComplete="name" />
              </Field>
              <Field label="Age" htmlFor="age">
                <input id="age" name="age" inputMode="numeric" className="field figures" value={form.age} onChange={onInput} />
              </Field>
              <Field label="Currency" htmlFor="currency" hint="Used for every amount in Finfluent.">
                <select id="currency" name="currency" className="field" value={form.currency || "USD"} onChange={onInput}>
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <details className="group rounded-control border border-ink-100 px-4 py-3">
              <summary className="cursor-pointer text-[15px] font-semibold text-ink-700">Contact details</summary>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <Field label="Contact email" htmlFor="mail">
                  <input id="mail" name="mail" type="email" className="field" value={form.mail} onChange={onInput} autoComplete="email" />
                </Field>
                <Field label="Phone" htmlFor="phoneNumber">
                  <input id="phoneNumber" name="phoneNumber" type="tel" className="field" value={form.phoneNumber} onChange={onInput} autoComplete="tel" />
                </Field>
              </div>
              <p className="field-hint">Never sent to the AI coach.</p>
            </details>
          </Section>

          <Section id="income" title="Income and spending">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={amountLabel("Yearly income")} htmlFor="salary" hint="Before tax, from all jobs.">
                <input id="salary" name="salary" inputMode="decimal" className="field figures" value={form.salary} onChange={onInput} />
              </Field>
              <Field label={amountLabel("Typical monthly costs")} htmlFor="costs" hint="Rent, food, bills and other regular spending.">
                <input id="costs" name="costs" inputMode="decimal" className="field figures" value={form.costs} onChange={onInput} />
              </Field>
            </div>
            <Field label="Where does most of your money go?">
              <Chips label="Biggest expenses" options={BIG_EXPENSES} selected={form.bigExpenses} onToggle={(o) => toggle("bigExpenses", o)} />
            </Field>
          </Section>

          <Section id="safety" title="Savings and safety net">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="field-label">Do you have savings?</p>
                <Segmented label="Do you have savings?" value={form.savings} onChange={(v) => set("savings", v)} options={[{ value: "Yes", label: "Yes" }, { value: "No", label: "No" }]} />
                {form.savings === "Yes" && (
                  <Field label={amountLabel("Amount saved")} htmlFor="savingsAmount" className="mt-4">
                    <input id="savingsAmount" name="savingsAmount" inputMode="decimal" className="field figures" value={form.savingsAmount} onChange={onInput} />
                  </Field>
                )}
              </div>
              <div>
                <p className="field-label">Do you have an emergency fund?</p>
                <Segmented label="Do you have an emergency fund?" value={form.emergencyFund} onChange={(v) => set("emergencyFund", v)} options={[{ value: "Yes", label: "Yes" }, { value: "No", label: "No" }]} />
                {form.emergencyFund === "Yes" && (
                  <Field label={amountLabel("Emergency fund")} htmlFor="emergencyFundAmount" className="mt-4" hint="Money kept aside only for surprises.">
                    <input id="emergencyFundAmount" name="emergencyFundAmount" inputMode="decimal" className="field figures" value={form.emergencyFundAmount} onChange={onInput} />
                  </Field>
                )}
              </div>
            </div>
            <Field label="Insurance you have">
              <Chips label="Insurance" options={INSURANCE} selected={form.insurance} onToggle={(o) => toggle("insurance", o)} />
            </Field>
          </Section>

          <Section id="debts" title="Debts" description="Pick any loans you're repaying and how much is left on each.">
            <Chips label="Debts" options={DEBTS} selected={Object.keys(form.liabilities)} onToggle={toggleDebt} />
            {Object.keys(form.liabilities).length > 0 && (
              <div className="grid gap-5 sm:grid-cols-2">
                {Object.keys(form.liabilities).map((debt) => (
                  <Field key={debt} label={amountLabel(`${debt} left to repay`)} htmlFor={`debt-${debt}`} hint={form.liabilities[debt] === "" ? "Add an amount to save this debt." : undefined}>
                    <input
                      id={`debt-${debt}`}
                      inputMode="decimal"
                      className="field figures"
                      value={form.liabilities[debt]}
                      onChange={(e) => setForm((f) => ({ ...f, liabilities: { ...f.liabilities, [debt]: e.target.value } }))}
                    />
                  </Field>
                ))}
              </div>
            )}
          </Section>

          <Section id="investing" title="Investing">
            <Field label="What do you invest in now?">
              <Chips label="Current investments" options={INVESTMENTS} selected={form.currentInvestments} onToggle={(o) => toggle("currentInvestments", o)} />
            </Field>
            <Field label="What would you like to learn about?">
              <Chips label="Investments to learn about" options={INVESTMENTS} selected={form.desiredInvestments} onToggle={(o) => toggle("desiredInvestments", o)} />
            </Field>
          </Section>

          <Section id="goals" title="Goals">
            <Field label="What are you saving or planning for?" htmlFor="goals" hint="For example: a laptop by June, a deposit for a flat, or retiring at 55.">
              <textarea id="goals" name="goals" rows={3} className="field resize-y" value={form.goals} onChange={onInput} maxLength={600} />
            </Field>
          </Section>

          {/* Save bar */}
          <div className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-20 border-t border-ink-100 bg-white/95 backdrop-blur lg:bottom-0 lg:left-64">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-8 lg:px-10">
              <p className="text-sm text-ink-500" aria-live="polite">
                {dirty ? "You have unsaved changes." : "All changes saved."}
              </p>
              <button type="submit" disabled={saving || !dirty} className="btn btn-primary">
                {saving ? <Spinner /> : <Save className="h-4 w-4" aria-hidden="true" />} Save profile
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
