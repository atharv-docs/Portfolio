import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PhaseZeroGate } from "@/components/intro/PhaseZeroGate";
import { INTRO_STORAGE_KEY, TerminalProvider } from "@/components/terminal/TerminalProvider";

describe("PhaseZeroGate shvgvn-inspired CRT intro", () => {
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

  it("runs Stage 1 boot + anomaly hijack, reveals Stage 2 prompt, and holds indefinitely for input", () => {
    render(
      <TerminalProvider>
        <PhaseZeroGate />
      </TerminalProvider>
    );

    expect(screen.getByText(/BIOS CHECK/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /skip/i })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    expect(screen.getByText(/ANOMALY DETECTED/i)).toBeInTheDocument();
    expect(screen.getByText(/CLICK OR PRESS ENTER TO INITIALIZE/i)).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(10000);
    });

    expect(screen.getByText(/CLICK OR PRESS ENTER TO INITIALIZE/i)).toBeInTheDocument();
    expect(window.sessionStorage.getItem(INTRO_STORAGE_KEY)).toBeNull();
  });

  it("dismisses immediately and persists sessionStorage on [ SKIP ]", () => {
    render(
      <TerminalProvider>
        <PhaseZeroGate />
      </TerminalProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: /skip/i }));
    expect(window.sessionStorage.getItem(INTRO_STORAGE_KEY)).toBe("1");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("runs ~650ms CRT shutdown collapse and persists sessionStorage on Enter key", () => {
    render(
      <TerminalProvider>
        <PhaseZeroGate />
      </TerminalProvider>
    );

    fireEvent.keyDown(window, { key: "Enter" });
    expect(screen.getByTestId("crt-shutdown-beam")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(700);
    });

    expect(window.sessionStorage.getItem(INTRO_STORAGE_KEY)).toBe("1");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not hijack Enter when focused on [ SKIP ]", () => {
    render(
      <TerminalProvider>
        <PhaseZeroGate />
      </TerminalProvider>
    );

    const skipBtn = screen.getByRole("button", { name: /skip/i });
    skipBtn.focus();
    fireEvent.keyDown(skipBtn, { key: "Enter" });

    expect(screen.queryByTestId("crt-shutdown-beam")).not.toBeInTheDocument();
    expect(window.sessionStorage.getItem(INTRO_STORAGE_KEY)).toBeNull();
  });
});
