"use client";

import { Terminal } from "lucide-react";
import { useTerminalUI } from "@/components/terminal/TerminalProvider";

export function NotFoundTerminalButton() {
  const { openDrawer } = useTerminalUI();

  return (
    <button
      type="button"
      onClick={openDrawer}
      aria-label="Open interactive terminal"
      className="pressable inline-flex items-center gap-2 rounded-lg border border-[#1E2028] bg-[#141417] px-4 py-2 text-xs text-[#ECECEF] hover:border-[#2F3342] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
    >
      <Terminal className="h-4 w-4 text-[#9CA3AF]" strokeWidth={1.5} />
      <span>Open Shell</span>
    </button>
  );
}
