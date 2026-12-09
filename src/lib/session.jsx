// The signed-in user and their profile document, shared by every page.
//
// Profile data lives in Firestore at users/{uid}. Pages read it from here
// instead of each fetching it again, and save changes with updateProfile().

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../config/firebase";

const SessionContext = createContext(null);

/** Email/password accounts must verify their email; Google accounts already are. */
function isUsable(user) {
  if (!user) return false;
  return user.emailVerified || user.providerData.some((p) => p.providerId !== "password");
}

export function SessionProvider({ children }) {
  const [user, setUser] = useState(undefined); // undefined while Firebase restores the session
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  // The newest profile, updated as soon as a save starts, so back-to-back
  // updates (an action and its XP reward) build on each other.
  const latest = useRef({});

  useEffect(
    () =>
      onAuthStateChanged(auth, async (next) => {
        const usable = isUsable(next) ? next : null;
        setUser(usable);
        if (!usable) {
          latest.current = {};
          setProfile(null);
          setProfileLoading(false);
          return;
        }
        setProfileLoading(true);
        try {
          const snap = await getDoc(doc(db, "users", usable.uid));
          const data = snap.exists() ? snap.data() : {};
          latest.current = data;
          setProfile(data);
        } catch (error) {
          console.error("Could not load profile:", error);
          setProfile({});
        } finally {
          setProfileLoading(false);
        }
      }),
    []
  );

  /**
   * Save fields to the profile. Each top-level field given is replaced
   * whole (so removing a debt or an expense really removes it).
   */
  const updateProfile = useCallback(async (patch) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error("You're signed out. Sign in again to save.");
    const before = latest.current;
    latest.current = { ...before, ...patch };
    try {
      await setDoc(doc(db, "users", uid), patch, { mergeFields: Object.keys(patch) });
    } catch (error) {
      latest.current = { ...latest.current, ...Object.fromEntries(Object.keys(patch).map((k) => [k, before[k]])) };
      throw error;
    }
    setProfile((prev) => ({ ...(prev ?? {}), ...patch }));
  }, []);

  const getProfile = useCallback(() => latest.current ?? {}, []);

  const value = useMemo(
    () => ({
      user,
      authReady: user !== undefined,
      profile: profile ?? {},
      profileLoading,
      updateProfile,
      getProfile,
      signOut: () => signOut(auth),
    }),
    [user, profile, profileLoading, updateProfile, getProfile]
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used inside <SessionProvider>");
  return ctx;
}
