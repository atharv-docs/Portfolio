"use client";

import { TerminalCore } from "@/components/terminal/TerminalCore";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function TerminalSection() {
  return (
    <section
      id="terminal"
      aria-labelledby="terminal-heading"
      className="border-b border-[#1E2028] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="10"
          title="Interactive Terminal"
          description="Query projects, skills, achievements, lab notes, or jump directly to any project via `open <slug>`. Toggle anytime with ` or Cmd/Ctrl+K."
        />
        <h2 id="terminal-heading" className="sr-only">
          Interactive Developer Terminal
        </h2>

        <TerminalCore />
      </div>
    </section>
  );
}
