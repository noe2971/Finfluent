// AI coach: a money tutor that answers in the user's language.

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { ArrowUp, Check, Copy, Mic, MicOff, RotateCcw, Sparkles, Square, Volume2 } from "lucide-react";
import { useSession } from "../lib/session";
import { useRewards } from "../lib/rewards";
import { chat, aiErrorMessage } from "../lib/ai";
import { monthlyCosts, profileForAI, totalDebt } from "../lib/money";
import { toNumber } from "../lib/format";
import { AiText, cx, Notice, TypingDots } from "../ui";

// Speech codes for voice input and read-aloud. Languages without one use the browser default.
const SPEECH_LANG = {
  Hindi: "hi-IN", Bengali: "bn-IN", Marathi: "mr-IN", Telugu: "te-IN", Tamil: "ta-IN", Gujarati: "gu-IN", Urdu: "ur-IN",
  Kannada: "kn-IN", Malayalam: "ml-IN", Odia: "or-IN", Punjabi: "pa-IN", Assamese: "as-IN", Mandarin: "zh-CN",
  Spanish: "es-ES", French: "fr-FR", Portuguese: "pt-BR", Russian: "ru-RU", Indonesian: "id-ID", German: "de-DE",
  Japanese: "ja-JP", Vietnamese: "vi-VN", Turkish: "tr-TR", Swahili: "sw-KE", Tagalog: "fil-PH", Cantonese: "zh-HK",
  Persian: "fa-IR", Korean: "ko-KR", Thai: "th-TH", Italian: "it-IT", Arabic: "ar-SA", Amharic: "am-ET", Polish: "pl-PL",
  Dutch: "nl-NL", Greek: "el-GR", Burmese: "my-MM", Javanese: "jv-ID", Hausa: "ha-NG", Yoruba: "yo-NG",
};
const speechLang = (language, currency) => SPEECH_LANG[language] || (language === "English" ? (currency === "INR" ? "en-IN" : "en-US") : undefined);

const Recognition = typeof window !== "undefined" ? window.SpeechRecognition || window.webkitSpeechRecognition : null;

/** Plain text for the speech engine: no markdown symbols or link targets. */
const speakable = (md) =>
  md
    .replace(/\[(.*?)\]\(.*?\)/g, "$1")
    .replace(/[*_`#>|]/g, "")
    .replace(/^\s*[-•]\s+/gm, "")
    .trim();

const INDIAN_LANGUAGES = [
  "Hindi", "Bengali", "Marathi", "Telugu", "Tamil", "Gujarati", "Urdu", "Kannada", "Malayalam", "Odia",
  "Punjabi", "Assamese", "Bhojpuri", "Maithili", "Konkani", "Sindhi", "Santali", "Dogri", "Manipuri",
  "Bodo", "Kashmiri", "Tulu", "Sanskrit",
];
const WORLD_LANGUAGES = [
  "English", "Mandarin", "Spanish", "French", "Portuguese", "Russian", "Indonesian", "German", "Japanese",
  "Nigerian Pidgin", "Vietnamese", "Hausa", "Turkish", "Swahili", "Tagalog", "Cantonese", "Persian", "Korean",
  "Thai", "Javanese", "Italian", "Arabic", "Amharic", "Yoruba", "Burmese", "Polish", "Lingala", "Dutch", "Greek",
];

const STARTERS = [
  "What's the difference between saving and investing?",
  "How does compound interest work?",
  "What is a SIP, and how is it different from a lump sum?",
  "How big should my emergency fund be?",
  "Explain index funds as if I'm 15.",
  "How much of my income should I save each month?",
];

const STORE_KEY = "finfluent.coach.messages";
const MAX_CONTEXT = 12;

function loadMessages() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter((m) => m && typeof m.content === "string") : [];
  } catch {
    return [];
  }
}

function systemPrompt(language, profile, currency) {
  return [
    "You are Finfluent's money coach: a patient, friendly tutor for people learning personal finance, many of them students and young earners.",
    `Always reply in ${language}, whatever language the question is in.`,
    "Explain ideas in plain words with a short concrete example, and define any jargon you use.",
    "Keep answers under 200 words unless asked for more. Use short paragraphs or bullet lists in markdown.",
    "You teach; you don't give personal investment advice. Don't tell people to buy or sell specific securities. When a decision depends on their situation, explain the trade-offs and what to consider.",
    `What the learner has shared about themselves: ${profileForAI(profile, currency)}. Use it when it's relevant, without repeating it back.`,
  ].join(" ");
}

/** Questions that fit what the learner has told us, then general ones. */
function startersFor(profile) {
  const out = [];
  const costs = monthlyCosts(profile);
  if (costs > 0 && toNumber(profile.emergencyFundAmount) / costs < 3) out.push("How can I build my emergency fund faster?");
  if (totalDebt(profile.liabilities) > 0) out.push(`Should I pay off my ${Object.keys(profile.liabilities)[0]?.toLowerCase() || "loan"} early or start investing?`);
  if ((profile.desiredInvestments || []).includes("Stocks")) out.push("How do I start investing in shares with a small amount?");
  if (profile.personality?.type === "explorer") out.push("How do I take risks without betting too much on one thing?");
  return [...new Set([...out.slice(0, 2), ...STARTERS])].slice(0, 6);
}

function MessageActions({ text, speaking, onSpeak }) {
  const [copied, setCopied] = useState(false);
  const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window;
  return (
    <div className="mt-2 flex gap-1">
      {canSpeak && (
        <button
          type="button"
          onClick={onSpeak}
          className="inline-flex items-center gap-1.5 rounded-control px-2 py-1 text-[13.5px] font-medium text-ink-500 hover:bg-ink-50 hover:text-ink"
          aria-pressed={speaking}
        >
          {speaking ? <Square className="h-3.5 w-3.5" aria-hidden="true" /> : <Volume2 className="h-4 w-4" aria-hidden="true" />}
          {speaking ? "Stop" : "Listen"}
        </button>
      )}
      <button
        type="button"
        onClick={() =>
          navigator.clipboard?.writeText(text).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          })
        }
        className="inline-flex items-center gap-1.5 rounded-control px-2 py-1 text-[13.5px] font-medium text-ink-500 hover:bg-ink-50 hover:text-ink"
      >
        {copied ? <Check className="h-4 w-4 text-note" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

export default function Chatbot() {
  const { profile, updateProfile, getProfile } = useSession();
  const { reward } = useRewards();
  const [speaking, setSpeaking] = useState(null);
  const [listening, setListening] = useState(false);
  const recognition = useRef(null);
  const starters = useMemo(() => startersFor(profile), [profile]);
  const currency = profile.currency || "USD";
  const [language, setLanguage] = useState(profile.coachLanguage || "English");
  const [messages, setMessages] = useState(loadMessages);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [params, setParams] = useSearchParams();
  const endRef = useRef(null);
  const inputRef = useRef(null);
  const askedFromLink = useRef(false);

  // Use the saved language once the profile has loaded.
  useEffect(() => {
    if (profile.coachLanguage) setLanguage(profile.coachLanguage);
  }, [profile.coachLanguage]);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify(messages.slice(-40)));
    } catch {
      // Storage unavailable: the chat lasts until the page closes.
    }
    // Follow the conversation, but leave a fresh page at the top.
    if (messages.length || busy) endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, busy]);

  const send = async (text, history = messages) => {
    const question = text.trim();
    if (!question || busy) return;
    setError("");
    setInput("");
    const next = [...history, { role: "user", content: question }];
    setMessages(next);
    setBusy(true);
    try {
      const reply = await chat(
        [{ role: "system", content: systemPrompt(language, profile, currency) }, ...next.slice(-MAX_CONTEXT)],
        { maxTokens: 700 }
      );
      setMessages([...next, { role: "assistant", content: reply || "I don't have an answer for that. Try asking another way." }]);
      const stats = getProfile().stats || {};
      reward("coach", { label: "Asked the coach", extra: { stats: { ...stats, coachQuestions: toNumber(stats.coachQuestions) + 1 } } }).catch(() => {});
    } catch (err) {
      setError(aiErrorMessage(err));
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  };

  // Questions linked from a lesson: /chatbot?q=...
  useEffect(() => {
    const q = params.get("q");
    if (q && !askedFromLink.current) {
      askedFromLink.current = true;
      setParams({}, { replace: true });
      send(q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const retry = () => {
    const lastUser = [...messages].reverse().find((m) => m.role === "user");
    if (!lastUser) return;
    const idx = messages.lastIndexOf(lastUser);
    send(lastUser.content, messages.slice(0, idx));
  };

  const changeLanguage = (value) => {
    setLanguage(value);
    updateProfile({ coachLanguage: value }).catch(() => {});
  };

  // Read an answer aloud, or stop the one that's playing.
  const speak = (i, text) => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    if (speaking === i) {
      setSpeaking(null);
      return;
    }
    const u = new SpeechSynthesisUtterance(speakable(text));
    const code = speechLang(language, currency);
    if (code) u.lang = code;
    u.onend = () => setSpeaking(null);
    u.onerror = () => setSpeaking(null);
    setSpeaking(i);
    synth.speak(u);
  };

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  // Ask by voice: the words appear in the box as you speak.
  const toggleListening = () => {
    if (listening) {
      recognition.current?.stop();
      return;
    }
    const r = new Recognition();
    const code = speechLang(language, currency);
    if (code) r.lang = code;
    r.interimResults = true;
    r.continuous = false;
    const before = input ? `${input.trim()} ` : "";
    r.onresult = (e) => {
      const text = Array.from(e.results)
        .map((x) => x[0].transcript)
        .join("");
      setInput(before + text);
      if (inputRef.current) resize(inputRef.current);
    };
    r.onerror = (e) => {
      setListening(false);
      if (e.error === "not-allowed" || e.error === "service-not-allowed") toast.error("Allow microphone access in your browser to ask by voice.");
      else if (e.error !== "aborted" && e.error !== "no-speech") toast.error("Voice input stopped. Try again, or type your question.");
    };
    r.onend = () => {
      setListening(false);
      inputRef.current?.focus();
    };
    recognition.current = r;
    try {
      r.start();
      setListening(true);
    } catch {
      setListening(false);
    }
  };

  useEffect(() => () => recognition.current?.abort(), []);

  const resize = (el) => {
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  };

  const empty = messages.length === 0;

  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col lg:min-h-[calc(100vh-6rem)]">
      <header className="flex flex-col gap-4 border-b border-ink-100 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[34px] sm:text-[40px]">AI coach</h1>
          <p className="mt-1 text-[15.5px] text-ink-500">Ask about any money idea, in any of 50+ languages.</p>
        </div>
        <div className="flex items-end gap-2">
          <div>
            <label htmlFor="language" className="mb-1 block text-sm font-medium text-ink-500">
              Reply in
            </label>
            <select id="language" value={language} onChange={(e) => changeLanguage(e.target.value)} className="field w-48 py-2">
              <optgroup label="Indian languages">
                {INDIAN_LANGUAGES.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </optgroup>
              <optgroup label="Other languages">
                {WORLD_LANGUAGES.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </optgroup>
            </select>
          </div>
          {!empty && (
            <button type="button" className="btn btn-secondary py-2" onClick={() => { setMessages([]); setError(""); }}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> New chat
            </button>
          )}
        </div>
      </header>

      <div className="flex-1 py-8" aria-live="polite">
        {empty ? (
          <div className="mx-auto max-w-2xl pt-4 text-center sm:pt-10">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-lavender-tint text-lavender-dark">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-5 font-display text-[30px] leading-tight sm:text-[36px]">What would you like to understand?</p>
            <p className="mt-2 text-ink-500">Pick a question to start, or ask your own below.</p>
            <div className="mt-8 grid gap-2.5 text-left sm:grid-cols-2">
              {starters.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="rounded-control border border-ink-200 bg-white px-4 py-3 text-[15px] text-ink-800 transition-colors hover:border-lavender hover:bg-lavender-tint/40"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <ol className="mx-auto max-w-3xl space-y-6">
            {messages.map((m, i) =>
              m.role === "user" ? (
                <li key={i} className="flex justify-end">
                  <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-[15.5px] text-paper">{m.content}</p>
                </li>
              ) : (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lavender-tint text-lavender-dark" aria-hidden="true">
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <AiText>{m.content}</AiText>
                    <MessageActions text={m.content} speaking={speaking === i} onSpeak={() => speak(i, m.content)} />
                  </div>
                </li>
              )
            )}
            {busy && (
              <li className="flex items-center gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lavender-tint text-lavender-dark" aria-hidden="true">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <TypingDots />
              </li>
            )}
            {error && (
              <li>
                <Notice tone="error" action={<button type="button" className="btn btn-secondary btn-sm" onClick={retry}>Try again</button>}>
                  {error}
                </Notice>
              </li>
            )}
          </ol>
        )}
        <div ref={endRef} />
      </div>

      <div className="sticky bottom-[calc(4rem+env(safe-area-inset-bottom))] -mx-4 bg-gradient-to-t lg:bottom-0 from-paper via-paper to-paper/0 px-4 pb-4 pt-6 sm:-mx-8 sm:px-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="mx-auto flex max-w-3xl items-end gap-2 rounded-panel border border-ink-200 bg-white p-2 shadow-lift focus-within:border-lavender-dark"
        >
          <label htmlFor="coach-input" className="sr-only">
            Your question
          </label>
          <textarea
            id="coach-input"
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              resize(e.target);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send(input);
              }
            }}
            placeholder={listening ? "Listening…" : `Ask anything about money${language !== "English" ? ` (replies in ${language})` : ""}`}
            className="max-h-[200px] flex-1 resize-none bg-transparent px-3 py-2.5 text-[15.5px] placeholder:text-ink-400 focus:outline-none"
          />
          {Recognition && (
            <button
              type="button"
              onClick={toggleListening}
              className={cx(
                "grid h-10 w-10 shrink-0 place-items-center rounded-control transition-colors",
                listening ? "bg-rose text-white" : "text-ink-500 hover:bg-ink-50 hover:text-ink"
              )}
              aria-label={listening ? "Stop listening" : "Ask by voice"}
              aria-pressed={listening}
              title={listening ? "Stop listening" : `Ask by voice${language !== "English" ? ` in ${language}` : ""}`}
            >
              {listening ? <MicOff className="h-5 w-5" style={{ animation: "pulse-dot 1.2s ease-in-out infinite" }} /> : <Mic className="h-5 w-5" />}
            </button>
          )}
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className={cx("grid h-10 w-10 shrink-0 place-items-center rounded-control transition-colors", input.trim() ? "bg-ink text-paper hover:bg-ink-800" : "bg-ink-100 text-ink-400")}
            aria-label="Send"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        </form>
        <p className="mx-auto mt-2 max-w-3xl text-center text-[13.5px] text-ink-500">
          The coach explains and teaches. It doesn&rsquo;t give personal financial advice. Double-check anything important.
        </p>
      </div>
    </div>
  );
}
