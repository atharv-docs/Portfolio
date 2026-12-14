"use client";

import { X } from "lucide-react";
import { TerminalCore } from "@/components/terminal/TerminalCore";
import { useTerminalUI } from "@/components/terminal/TerminalProvider";

export function TerminalDrawer() {
  const { drawerOpen, closeDrawer } = useTerminalUI();

  if (!drawerOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive portfolio terminal"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-16 sm:pt-24"
      onClick={closeDrawer}
    >
      <div
        className="w-full max-w-2xl rounded-xl border border-white/[0.08] bg-[#0F0F11] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5">
          <span className="font-mono text-xs text-[#8E8E98]">
            Command Palette Terminal (` or Cmd/Ctrl+K)
          </span>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close terminal"
            className="pressable rounded-md p-1 text-[#8E8E98] hover:bg-[#141417] hover:text-[#ECECEF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
        <TerminalCore
          autoFocus
          onRequestClose={closeDrawer}
          className="rounded-t-none border-0"
        />
      </div>
    </div>
  );
}
