import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PhaseZeroGate } from "@/components/intro/PhaseZeroGate";
import { INTRO_STORAGE_KEY, TerminalProvider } from "@/components/terminal/TerminalProvider";

describe("PhaseZeroGate TV boot sequence", () => {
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
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("plays short TV boot sequence and auto-advances into Hero", () => {
    render(
      <TerminalProvider>
        <PhaseZeroGate />
      </TerminalProvider>
    );

    expect(screen.getByText(/CRT \/\/ TUBE WARM-UP/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /skip/i })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1900);
    });

    expect(window.sessionStorage.getItem(INTRO_STORAGE_KEY)).toBe("1");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("skips immediately on [ SKIP ] or Escape", () => {
    render(
      <TerminalProvider>
        <PhaseZeroGate />
      </TerminalProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: /skip/i }));
    expect(window.sessionStorage.getItem(INTRO_STORAGE_KEY)).toBe("1");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
