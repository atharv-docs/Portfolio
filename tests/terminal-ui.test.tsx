import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TerminalCore } from "@/components/terminal/TerminalCore";
import { TerminalDrawer } from "@/components/terminal/TerminalDrawer";
import { INTRO_STORAGE_KEY, TerminalProvider } from "@/components/terminal/TerminalProvider";

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
  }),
}));

describe("TerminalCore interactive UI", () => {
  it("executes commands, supports Up/Down history, Tab autocomplete, and clickable chips", () => {
    const onNavigate = vi.fn();
    render(<TerminalCore onNavigate={onNavigate} />);

    const input = screen.getByRole("textbox", { name: /terminal command/i });

    fireEvent.change(input, { target: { value: "skills" } });
    fireEvent.submit(input.closest("form")!);
    expect(screen.getByText(/Ollama/i)).toBeInTheDocument();

    fireEvent.change(input, { target: { value: "open bea" } });
    fireEvent.keyDown(input, { key: "Tab" });
    expect((input as HTMLInputElement).value).toBe("open beatiq");

    fireEvent.submit(input.closest("form")!);
    expect(onNavigate).toHaveBeenCalledWith("/projects/beatiq");

    fireEvent.keyDown(input, { key: "ArrowUp" });
    expect((input as HTMLInputElement).value).toBe("open beatiq");

    fireEvent.keyDown(input, { key: "ArrowUp" });
    expect((input as HTMLInputElement).value).toBe("skills");

    fireEvent.click(screen.getByRole("button", { name: "help" }));
    expect(screen.getByText(/Available commands:/i)).toBeInTheDocument();
  });

  it("assigns unique input IDs across multiple TerminalCore instances and toggles TerminalDrawer via Ctrl+K", () => {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    render(
      <TerminalProvider>
        <TerminalCore />
        <TerminalDrawer />
      </TerminalProvider>
    );

    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    const inputs = screen.getAllByRole("textbox", { name: /terminal command/i });
    expect(inputs).toHaveLength(2);
    expect(inputs[0].id).not.toBe(inputs[1].id);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.getAllByRole("textbox", { name: /terminal command/i })).toHaveLength(1);
  });
});
