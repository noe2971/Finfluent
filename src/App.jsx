import { lazy, Suspense, useEffect, useRef } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useSearchParams } from "react-router-dom";
import ReactGA from "react-ga4";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { SessionProvider, useSession } from "./lib/session";
import AppShell from "./Components/sidebar";
import Home from "./Components/home";
import Login from "./Components/login";
import { Rosette } from "./ui/Guilloche";
import { Skeleton } from "./ui";
import { PublicPage } from "./Components/public";
import { mergeVisitorProgress } from "./lib/visitor";

// Signed-in pages load on demand, so the public landing page stays light.
const Dashboard = lazy(() => import("./Components/dashboard"));
const Profile = lazy(() => import("./Components/profile"));
const Finances = lazy(() => import("./Components/finances"));
const Chatbot = lazy(() => import("./Components/chatbot"));
const Lessons = lazy(() => import("./Components/lessons"));
const Health = lazy(() => import("./Components/health"));
const Livestocks = lazy(() => import("./Components/livestocks"));
const ETF = lazy(() => import("./Components/ETF"));
const Explore = lazy(() => import("./Components/explore"));
const ToolsHub = lazy(() => import("./Components/tools").then((m) => ({ default: m.ToolsHub })));
const ToolPage = lazy(() => import("./Components/tools").then((m) => ({ default: m.ToolPage })));
const LearnHub = lazy(() => import("./Components/learn").then((m) => ({ default: m.LearnHub })));
const LessonPage = lazy(() => import("./Components/learn").then((m) => ({ default: m.LessonPage })));
const Personality = lazy(() => import("./Components/personality"));
const Achievements = lazy(() => import("./Components/achievements"));
const Goals = lazy(() => import("./Components/goals"));
const Practice = lazy(() => import("./Components/practice"));
const ScamSpotter = lazy(() => import("./Components/scams"));
const Glossary = lazy(() => import("./Components/glossary"));
const NetWorth = lazy(() => import("./Components/networth"));

const GA_MEASUREMENT_ID = "G-Z0WVJJHDR7";
ReactGA.initialize(GA_MEASUREMENT_ID);

function TrackPageView() {
  const location = useLocation();
  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: location.pathname });
  }, [location]);
  return null;
}

/** Start each page at the top, or at the section a link points to (/#faq). */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }
    const id = decodeURIComponent(hash.slice(1));
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    go();
    const t = setTimeout(go, 350);
    return () => clearTimeout(t);
  }, [pathname, hash]);
  return null;
}

/** Shown for a moment while Firebase restores the session. */
function Splash() {
  return (
    <div className="grid min-h-screen place-items-center bg-paper" role="status" aria-label="Loading Finfluent">
      <Rosette className="h-24 w-24 opacity-80" strokeWidth={0.9} />
    </div>
  );
}

/** Placeholder while a page's code downloads. */
function PageLoading() {
  return (
    <div role="status" aria-label="Loading page">
      <Skeleton className="h-10 w-64" />
      <Skeleton className="mt-3 h-4 w-96 max-w-full" />
      <Skeleton className="mt-10 h-56 w-full" />
    </div>
  );
}

/** Old links (/information?stock=X, /info(etf)?stock=X) open the research pages. */
function LegacyResearchRedirect({ to }) {
  const [params] = useSearchParams();
  const symbol = params.get("stock");
  return <Navigate to={symbol ? `${to}?symbol=${encodeURIComponent(symbol)}` : to} replace />;
}

/** A public page for visitors, with the site header and footer. */
function Public({ children }) {
  return (
    <PublicPage>
      <Suspense fallback={<div className="mx-auto max-w-6xl px-5 py-14 sm:px-8"><PageLoading /></div>}>{children}</Suspense>
    </PublicPage>
  );
}

/** Copies anything done before signing in (lessons, quiz scores, personality) into the profile. */
function useSyncVisitorProgress() {
  const { user, profile, profileLoading, updateProfile } = useSession();
  const synced = useRef(null);
  useEffect(() => {
    if (!user || profileLoading || !profile || synced.current === user.uid) return;
    synced.current = user.uid;
    const patch = mergeVisitorProgress(profile);
    if (Object.keys(patch).length) updateProfile(patch).catch(() => {});
  }, [user, profile, profileLoading, updateProfile]);
}

/** Signed-out visitors who open an app page go to sign-in, then back to that page. */
/** Signed in on the login page: go where they were heading, else the overview. */
function AfterSignIn() {
  const location = useLocation();
  const from = location.state?.from;
  return <Navigate to={typeof from === "string" && from.startsWith("/") && !from.startsWith("/login") ? from : "/dashboard"} replace />;
}

function SignInFirst() {
  const location = useLocation();
  return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
}

function AppRoutes() {
  const { user, authReady } = useSession();
  useSyncVisitorProgress();
  if (!authReady) return <Splash />;

  if (!user) {
    return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/tools" element={<Public><ToolsHub /></Public>} />
        <Route path="/tools/:slug" element={<Public><ToolPage /></Public>} />
        <Route path="/learn" element={<Public><LearnHub /></Public>} />
        <Route path="/learn/:slug" element={<Public><LessonPage /></Public>} />
        <Route path="/personality" element={<Public><Personality /></Public>} />
        <Route path="/scams" element={<Public><ScamSpotter /></Public>} />
        <Route path="/glossary" element={<Public><Glossary /></Public>} />
        <Route path="*" element={<SignInFirst />} />
      </Routes>
    );
  }

  return (
    <AppShell>
      <Suspense fallback={<PageLoading />}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/home" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<AfterSignIn />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/finances" element={<Finances />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/lessons" element={<Lessons />} />
          <Route path="/health" element={<Health />} />
          <Route path="/livestocks" element={<Livestocks />} />
          <Route path="/etfs" element={<ETF />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/tools" element={<ToolsHub />} />
          <Route path="/tools/:slug" element={<ToolPage />} />
          <Route path="/learn" element={<Navigate to="/lessons" replace />} />
          <Route path="/learn/:slug" element={<LessonPage />} />
          <Route path="/personality" element={<Personality />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/net-worth" element={<NetWorth />} />
          <Route path="/scams" element={<ScamSpotter />} />
          <Route path="/glossary" element={<Glossary />} />
          <Route path="/information" element={<LegacyResearchRedirect to="/livestocks" />} />
          <Route path="/info(etf)" element={<LegacyResearchRedirect to="/etfs" />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Suspense>
    </AppShell>
  );
}

export default function App() {
  return (
    <SessionProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <TrackPageView />
        <ScrollManager />
        <AppRoutes />
        <ToastContainer
          position="bottom-right"
          autoClose={3500}
          hideProgressBar
          closeOnClick
          pauseOnHover
          theme="light"
          toastClassName="!rounded-control !border !border-ink-100 !font-sans !text-[15px] !text-ink !shadow-lift"
        />
      </BrowserRouter>
    </SessionProvider>
  );
}
