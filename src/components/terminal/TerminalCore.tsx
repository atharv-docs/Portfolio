"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import { autocompleteTerminalInput, executeTerminalCommand } from "@/lib/terminal";
import { cn } from "@/lib/utils";

interface HistoryEntry {
  id: number;
  command: string | null;
  lines: string[];
  isError?: boolean;
}

interface TerminalCoreProps {
  onNavigate?: (href: string) => void;
  onRequestClose?: () => void;
  autoFocus?: boolean;
  className?: string;
}

const QUICK_CHIPS = [
  "help",
  "about",
  "projects",
  "skills",
  "achievements",
  "experience",
  "lab",
  "contact",
  "clear",
] as const;

const INITIAL_ENTRIES: HistoryEntry[] = [
  {
    id: 0,
    command: null,
    lines: [
      "atharv.sys terminal v1.0 — backed by src/data/portfolio.ts",
      'Type "help" for commands, or tap a quick command chip below.',
    ],
  },
];

export function TerminalCore({
  onNavigate,
  onRequestClose,
  autoFocus = false,
  className,
}: TerminalCoreProps) {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<HistoryEntry[]>(INITIAL_ENTRIES);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const inputId = useId();
  const nextIdRef = useRef(1);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [entries]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const result = executeTerminalCommand(trimmed);

    if (result.action?.type === "clear") {
      setEntries([]);
      setSuggestions([]);
      if (trimmed) {
        setCommandHistory((prev) => [trimmed, ...prev]);
      }
      setHistoryIndex(null);
      setInput("");
      return;
    }

    if (trimmed) {
      setCommandHistory((prev) => [trimmed, ...prev]);
    }
    setHistoryIndex(null);
    setSuggestions([]);
    setInput("");

    if (trimmed) {
      const id = nextIdRef.current++;
      setEntries((prev) => [
        ...prev,
        {
          id,
          command: trimmed,
          lines: result.lines,
          isError: result.isError,
        },
      ]);
    }

    if (result.action?.type === "navigate") {
      const href = result.action.href;
      onRequestClose?.();
      if (onNavigate) {
        onNavigate(href);
      } else {
        router.push(href);
      }
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Tab") {
      event.preventDefault();
      const result = autocompleteTerminalInput(input);
      setInput(result.completed);
      setSuggestions(result.suggestions.length > 1 ? result.suggestions : []);
      return;
    }

    if (event.key === "ArrowUp") {
      if (commandHistory.length === 0) return;
      event.preventDefault();
      const nextIndex =
        historyIndex === null
          ? 0
          : Math.min(historyIndex + 1, commandHistory.length - 1);
      setHistoryIndex(nextIndex);
      setInput(commandHistory[nextIndex] ?? "");
      return;
    }

    if (event.key === "ArrowDown") {
      if (historyIndex === null) return;
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(null);
        setInput("");
      } else {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(commandHistory[nextIndex] ?? "");
      }
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#08080A] font-mono text-sm text-[#ECECEF]",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#141417] px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs text-[#8E8E98]">
          <TerminalIcon className="h-4 w-4 text-[#3B82F6]" strokeWidth={1.5} />
          <span>atharv.sys — interactive shell</span>
        </div>
        <span className="text-[11px] text-[#686872]">Tab · ↑/↓</span>
      </div>

      <div
        ref={scrollContainerRef}
        className="h-72 overflow-y-auto px-4 py-4 space-y-3 sm:h-80"
        onClick={() => inputRef.current?.focus()}
      >
        {entries.map((entry) => (
          <div key={entry.id} className="space-y-1">
            {entry.command !== null && (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#3B82F6]">atharv@sys:~$</span>
                <span className="text-[#ECECEF]">{entry.command}</span>
              </div>
            )}
            {entry.lines.map((line, index) => (
              <p
                key={`${entry.id}-${index}`}
                className={cn(
                  "whitespace-pre-wrap text-xs leading-relaxed",
                  entry.isError ? "text-red-400" : "text-[#8E8E98]"
                )}
              >
                {line || "\u00A0"}
              </p>
            ))}
          </div>
        ))}

        {suggestions.length > 0 && (
          <div className="pt-1 text-xs text-[#686872]">
            Matches: {suggestions.join("  ")}
          </div>
        )}
      </div>

      <div className="border-t border-white/[0.08] bg-[#0F0F11] px-4 py-2.5">
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {QUICK_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => runCommand(chip)}
              className="pressable rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-1 text-[11px] text-[#8E8E98] hover:border-[#3B82F6]/60 hover:text-[#ECECEF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              {chip}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <label htmlFor={inputId} className="sr-only">
            Terminal command
          </label>
          <span className="shrink-0 text-xs text-[#3B82F6]" aria-hidden="true">
            atharv@sys:~$
          </span>
          <input
            ref={inputRef}
            id={inputId}
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setSuggestions([]);
            }}
            onKeyDown={handleKeyDown}
            placeholder="type a command (e.g. help, open beatiq)..."
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            className="w-full bg-transparent text-base text-[#ECECEF] placeholder-[#686872] focus:outline-none sm:text-xs"
          />
        </form>
      </div>
    </div>
  );
}
