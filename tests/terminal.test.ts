import { describe, expect, it } from "vitest";
import {
  TERMINAL_COMMANDS,
  autocompleteTerminalInput,
  executeTerminalCommand,
} from "@/lib/terminal";

describe("terminal command engine", () => {
  it("lists all documented commands in help", () => {
    const result = executeTerminalCommand("help");
    expect(result.lines.join("\n")).toContain("open <project-slug>");
    for (const cmd of TERMINAL_COMMANDS) {
      expect(result.lines.join("\n")).toContain(cmd);
    }
  });

  it("returns data sourced from portfolio.ts for domain commands", () => {
    expect(executeTerminalCommand("about").lines.join("\n")).toContain(
      "Newton School of Technology"
    );
    expect(executeTerminalCommand("projects").lines.join("\n")).toContain("beatiq");
    expect(executeTerminalCommand("skills").lines.join("\n")).toContain("Ollama");
    expect(executeTerminalCommand("achievements").lines.join("\n")).toContain(
      "IEEE YESIST12 2024"
    );
    expect(executeTerminalCommand("experience").lines.join("\n")).toContain(
      "Arogyam Foundation"
    );
    expect(executeTerminalCommand("education").lines.join("\n")).toContain("IOQM");
    expect(executeTerminalCommand("lab").lines.join("\n")).toContain("Local LLMs");
    expect(executeTerminalCommand("contact").lines.join("\n")).toContain(
      "atharv.1atharv.1@gmail.com"
    );
  });

  it("handles clear and open <slug> actions cleanly", () => {
    expect(executeTerminalCommand("clear").action).toEqual({ type: "clear" });
    expect(executeTerminalCommand("open beatiq").action).toEqual({
      type: "navigate",
      href: "/projects/beatiq",
    });

    const missingSlug = executeTerminalCommand("open");
    expect(missingSlug.isError).toBe(true);
    expect(missingSlug.lines.join("\n")).toContain("beatiq");

    const unknownSlug = executeTerminalCommand("open does-not-exist");
    expect(unknownSlug.isError).toBe(true);
    expect(unknownSlug.lines.join("\n")).toContain("mindmantra");
  });

  it("handles empty/whitespace and unknown commands gracefully", () => {
    const emptyResult = executeTerminalCommand("   ");
    expect(emptyResult.lines).toEqual([]);
    expect(emptyResult.isError).toBeUndefined();

    const unknown = executeTerminalCommand("sudo rm -rf");
    expect(unknown.isError).toBe(true);
    expect(unknown.lines.join("\n")).toContain("help");
  });

  it("autocompletes command names and project slugs after open", () => {
    expect(autocompleteTerminalInput("pr")).toEqual({
      completed: "projects",
      suggestions: ["projects"],
    });

    expect(autocompleteTerminalInput("open em")).toEqual({
      completed: "open emotion-buddy",
      suggestions: ["emotion-buddy"],
    });

    const multi = autocompleteTerminalInput("e");
    expect(multi.completed).toBe("e");
    expect(multi.suggestions).toEqual(["education", "experience"]);
  });
});
