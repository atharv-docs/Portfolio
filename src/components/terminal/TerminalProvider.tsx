"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export const INTRO_STORAGE_KEY = "portfolio_intro_seen";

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

export function TerminalProvider({ children }: { children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [introOpen, setIntroOpen] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const seen =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";

    if (!seen && !reduced) {
      setIntroOpen(true);
    } else if (typeof window !== "undefined") {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    }

    delete document.documentElement.dataset.intro;
  }, []);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const toggleDrawer = useCallback(() => setDrawerOpen((prev) => !prev), []);

  const closeIntro = useCallback(() => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    }
    delete document.documentElement.dataset.intro;
    setIntroOpen(false);
  }, []);

  const replayIntro = useCallback(() => {
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem(INTRO_STORAGE_KEY);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
    setDrawerOpen(false);
    setIntroOpen(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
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
  }, [drawerOpen]);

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
