"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export const INTRO_STORAGE_KEY = "portfolio_intro_seen";
const INTRO_REPLAY_KEY = "portfolio_intro_replay";
const INTRO_EVENT = "portfolio:intro-change";

interface TerminalUIContextValue {
  introOpen: boolean;
  closeIntro: () => void;
  replayIntro: () => void;
}

const TerminalUIContext = createContext<TerminalUIContextValue | null>(null);

function subscribeIntro(callback: () => void) {
  window.addEventListener(INTRO_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(INTRO_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getIntroSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  if (window.sessionStorage.getItem(INTRO_REPLAY_KEY) === "1") return true;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return false;
  return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== "1";
}

function getIntroServerSnapshot(): boolean {
  return false;
}

export function TerminalProvider({ children }: { children: ReactNode }) {
  const introOpen = useSyncExternalStore(
    subscribeIntro,
    getIntroSnapshot,
    getIntroServerSnapshot
  );

  useEffect(() => {
    delete document.documentElement.dataset.intro;
  }, []);

  const closeIntro = useCallback(() => {
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem(INTRO_REPLAY_KEY);
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      delete document.documentElement.dataset.intro;
      window.dispatchEvent(new Event(INTRO_EVENT));
    }
  }, []);

  const replayIntro = useCallback(() => {
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem(INTRO_STORAGE_KEY);
      window.sessionStorage.setItem(INTRO_REPLAY_KEY, "1");
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      window.dispatchEvent(new Event(INTRO_EVENT));
    }
  }, []);

  return (
    <TerminalUIContext.Provider
      value={{
        introOpen,
        closeIntro,
        replayIntro,
      }}
    >
      {children}
    </TerminalUIContext.Provider>
  );
}

export function useTerminalUI(): TerminalUIContextValue {
  const ctx = useContext(TerminalUIContext);
  if (!ctx) {
    throw new Error("useTerminalUI must be used inside TerminalProvider");
  }
  return ctx;
}
