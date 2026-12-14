"use client";

import { Terminal } from "lucide-react";
import { useTerminalUI } from "@/components/terminal/TerminalProvider";

export function NotFoundTerminalButton() {
  const { openDrawer } = useTerminalUI();

  return (
    <button
      type="button"
      onClick={openDrawer}
      className="pressable inline-flex items-center gap-2 rounded-lg border border-[#1E2028] bg-[#111115] px-4 py-2 text-xs text-[#F4F4F6] hover:border-[#3B82F6]/60"
    >
      <Terminal className="h-4 w-4 text-[#3B82F6]" strokeWidth={1.5} />
      <span>Open Terminal</span>
    </button>
  );
}
