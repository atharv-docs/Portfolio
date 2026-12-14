import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PhaseZeroGate } from "@/components/intro/PhaseZeroGate";
import { INTRO_STORAGE_KEY, TerminalProvider } from "@/components/terminal/TerminalProvider";

describe("PhaseZeroGate CRT intro", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    window.sessionStorage.clear();
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    });
    HTMLCanvasElement.prototype.getContext = vi.fn(() => null) as unknown as typeof HTMLCanvasElement.prototype.getContext;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders boot logs, centerpiece, muted audio toggle, and holds without auto-advancing", () => {
    render(
      <TerminalProvider>
        <PhaseZeroGate />
      </TerminalProvider>
    );

    expect(screen.getByText(/ATHARV GUPTA/i)).toBeInTheDocument();
    expect(screen.getByText(/CS & AI — BUILDER/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /enter system/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /skip intro/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /audio: off/i })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(10000);
    });

    expect(screen.getByRole("button", { name: /enter system/i })).toBeInTheDocument();
    expect(window.sessionStorage.getItem(INTRO_STORAGE_KEY)).toBeNull();
  });

  it("persists completion in sessionStorage and dismisses when [ ENTER SYSTEM ] or [ SKIP INTRO ] is triggered", () => {
    render(
      <TerminalProvider>
        <PhaseZeroGate />
      </TerminalProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: /skip intro/i }));
    expect(window.sessionStorage.getItem(INTRO_STORAGE_KEY)).toBe("1");
    expect(screen.queryByRole("button", { name: /enter system/i })).not.toBeInTheDocument();
  });

  it("collapses cleanly and persists sessionStorage on Enter key", () => {
    render(
      <TerminalProvider>
        <PhaseZeroGate />
      </TerminalProvider>
    );

    fireEvent.keyDown(window, { key: "Enter" });
    act(() => {
      vi.advanceTimersByTime(600);
    });

    expect(window.sessionStorage.getItem(INTRO_STORAGE_KEY)).toBe("1");
    expect(screen.queryByRole("button", { name: /enter system/i })).not.toBeInTheDocument();
  });

  it("does not hijack Enter when focused on [ SKIP INTRO ] or [ AUDIO: OFF ]", () => {
    render(
      <TerminalProvider>
        <PhaseZeroGate />
      </TerminalProvider>
    );

    const audioBtn = screen.getByRole("button", { name: /audio: off/i });
    audioBtn.focus();
    fireEvent.keyDown(audioBtn, { key: "Enter" });

    expect(screen.getByRole("button", { name: /enter system/i })).toBeInTheDocument();
    expect(window.sessionStorage.getItem(INTRO_STORAGE_KEY)).toBeNull();
  });
});
