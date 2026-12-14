import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TerminalCore } from "@/components/terminal/TerminalCore";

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
});
