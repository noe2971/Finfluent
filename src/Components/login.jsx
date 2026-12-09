// Sign in, create an account, or reset a password.

import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { ArrowLeft } from "lucide-react";
import { auth, googleProvider } from "../config/firebase";
import { GuillocheBand, Logo, Rosette } from "../ui/Guilloche";
import { Field, Notice, Spinner } from "../ui";

const MESSAGES = {
  "auth/invalid-credential": "That email and password don't match an account. Check them, or create an account.",
  "auth/user-not-found": "There's no account with that email. Create one instead.",
  "auth/wrong-password": "That password isn't right. Try again or reset it.",
  "auth/invalid-email": "That doesn't look like an email address.",
  "auth/email-already-in-use": "An account with this email already exists. Sign in instead.",
  "auth/weak-password": "Use a password of at least 6 characters.",
  "auth/too-many-requests": "Too many attempts. Wait a few minutes, or reset your password.",
  "auth/network-request-failed": "You seem to be offline. Check your connection and try again.",
  "auth/popup-closed-by-user": "The Google window was closed before signing in.",
  "auth/popup-blocked": "Your browser blocked the Google window. Allow pop-ups for this site and try again.",
};
const messageFor = (err) => MESSAGES[err?.code] ?? "Something went wrong. Please try again.";

const COPY = {
  signin: { title: "Welcome back", lead: "Sign in to pick up where you left off.", submit: "Sign in" },
  signup: { title: "Create your account", lead: "Free forever. Your lessons, budget and coach in one place.", submit: "Create account" },
  reset: { title: "Reset your password", lead: "We'll email you a link to choose a new one.", submit: "Send reset link" },
};

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mode, setMode] = useState(location.state?.mode === "signup" ? "signup" : "signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const destination = location.state?.from || "/dashboard";

  const switchMode = (next) => {
    setMode(next);
    setError("");
    setNotice("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");
    setBusy(true);
    try {
      if (mode === "signup") {
        const { user } = await createUserWithEmailAndPassword(auth, email, password);
        await sendEmailVerification(user);
        await signOut(auth);
        setMode("signin");
        setPassword("");
        setNotice(`Account created. We've sent a verification link to ${email}. Open it, then sign in here.`);
      } else if (mode === "reset") {
        await sendPasswordResetEmail(auth, email);
        setMode("signin");
        setNotice(`If an account exists for ${email}, a reset link is on its way. Check your inbox.`);
      } else {
        const { user } = await signInWithEmailAndPassword(auth, email, password);
        if (!user.emailVerified) {
          await sendEmailVerification(user).catch(() => {});
          await signOut(auth);
          setNotice(`Verify your email first. We've sent a new link to ${email}.`);
          return;
        }
        navigate(destination, { replace: true });
      }
    } catch (err) {
      setError(messageFor(err));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setError("");
    setNotice("");
    try {
      await signInWithPopup(auth, googleProvider);
      navigate(destination, { replace: true });
    } catch (err) {
      setError(messageFor(err));
    }
  };

  const copy = COPY[mode];

  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      {/* Left: the note */}
      <aside className="relative hidden overflow-hidden bg-ink text-paper lg:flex lg:flex-col lg:justify-between">
        <div className="relative z-10 p-10">
          <Link to="/" aria-label="Finfluent home">
            <Logo tone="light" />
          </Link>
        </div>
        <Rosette className="absolute -right-40 top-1/2 h-[640px] w-[640px] -translate-y-1/2 opacity-70" strokeWidth={0.8} />
        <div className="relative z-10 max-w-md p-10">
          <p className="font-display text-[34px] leading-tight">
            Small habits, learned early, compound for a lifetime.
          </p>
          <p className="mt-4 text-ink-200">Lessons, a budget tracker and an AI money coach, free for everyone.</p>
        </div>
        <GuillocheBand className="relative h-10 w-full" color="#2FA47F" opacity={0.35} />
      </aside>

      {/* Right: the form */}
      <main className="flex flex-col px-5 py-8 sm:px-10">
        <div className="flex items-center justify-between lg:justify-end">
          <Link to="/" className="lg:hidden" aria-label="Finfluent home">
            <Logo />
          </Link>
          <Link to="/" className="btn btn-ghost btn-sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Home
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <h1 className="text-[38px]">{copy.title}</h1>
          <p className="mt-2 text-ink-500">{copy.lead}</p>

          <div className="mt-8 space-y-4" aria-live="polite">
            {notice && <Notice tone="success">{notice}</Notice>}
            {error && <Notice tone="error">{error}</Notice>}
          </div>

          {mode !== "reset" && (
            <>
              <button type="button" onClick={handleGoogle} className="btn btn-secondary mt-6 w-full py-3">
                <svg className="h-[18px] w-[18px]" viewBox="0 0 48 48" aria-hidden="true">
                  <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
                  <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
                  <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
                  <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
                </svg>
                Continue with Google
              </button>
              <div className="my-6 flex items-center gap-3 text-sm text-ink-400">
                <span className="h-px flex-1 bg-ink-100" />
                or with email
                <span className="h-px flex-1 bg-ink-100" />
              </div>
            </>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate={false}>
            <Field label="Email" htmlFor="email">
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="field"
                placeholder="you@example.com"
              />
            </Field>

            {mode !== "reset" && (
              <Field
                label="Password"
                htmlFor="password"
                hint={mode === "signup" ? "At least 6 characters." : undefined}
              >
                <input
                  id="password"
                  type="password"
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="field"
                />
              </Field>
            )}

            {mode === "signin" && (
              <div className="-mt-1 text-right">
                <button type="button" onClick={() => switchMode("reset")} className="text-sm font-medium text-lavender-dark hover:underline">
                  Forgot password?
                </button>
              </div>
            )}

            <button type="submit" disabled={busy} className="btn btn-primary w-full py-3">
              {busy && <Spinner />}
              {copy.submit}
            </button>
          </form>

          <p className="mt-8 text-center text-[15px] text-ink-500">
            {mode === "signin" && (
              <>
                New to Finfluent?{" "}
                <button type="button" onClick={() => switchMode("signup")} className="font-semibold text-ink hover:underline">
                  Create an account
                </button>
              </>
            )}
            {mode === "signup" && (
              <>
                Already have an account?{" "}
                <button type="button" onClick={() => switchMode("signin")} className="font-semibold text-ink hover:underline">
                  Sign in
                </button>
              </>
            )}
            {mode === "reset" && (
              <button type="button" onClick={() => switchMode("signin")} className="font-semibold text-ink hover:underline">
                Back to sign in
              </button>
            )}
          </p>
        </div>
      </main>
    </div>
  );
}
