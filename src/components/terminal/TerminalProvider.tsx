"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export const INTRO_STORAGE_KEY = "portfolio_intro_seen";
const INTRO_REPLAY_KEY = "portfolio_intro_replay";
const INTRO_EVENT = "portfolio:intro-change";

interface TerminalUIContextValue {
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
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
  const [drawerOpen, setDrawerOpen] = useState(false);
  const introOpen = useSyncExternalStore(
    subscribeIntro,
    getIntroSnapshot,
    getIntroServerSnapshot
  );

  useEffect(() => {
    delete document.documentElement.dataset.intro;
  }, []);

  const openDrawer = useCallback(() => {
    if (!introOpen) setDrawerOpen(true);
  }, [introOpen]);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const toggleDrawer = useCallback(() => {
    if (!introOpen) setDrawerOpen((prev) => !prev);
  }, [introOpen]);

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
    setDrawerOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (introOpen) return;

      const target = event.target as HTMLElement | null;
      const isTypingField =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setDrawerOpen((prev) => !prev);
        return;
      }

      if (event.key === "`" && !event.metaKey && !event.ctrlKey && !event.altKey) {
        if (isTypingField) return;
        event.preventDefault();
        setDrawerOpen((prev) => !prev);
        return;
      }

      if (event.key === "Escape" && drawerOpen) {
        event.preventDefault();
        setDrawerOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [drawerOpen, introOpen]);

  return (
    <TerminalUIContext.Provider
      value={{
        drawerOpen,
        openDrawer,
        closeDrawer,
        toggleDrawer,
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
