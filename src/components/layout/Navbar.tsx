"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Terminal, X } from "lucide-react";
import { useTerminalUI } from "@/components/terminal/TerminalProvider";

const NAV_LINKS = [
  { label: "INDEX", href: "/#index" },
  { label: "ABOUT", href: "/#about" },
  { label: "PROJECTS", href: "/#projects" },
  { label: "EXPERIENCE", href: "/#experience" },
  { label: "CONTACT", href: "/#contact" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openDrawer } = useTerminalUI();

  return (
    <header className="fixed top-0 inset-x-0 z-40 h-14 border-b border-white/[0.08] bg-[#070709]/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link
          href="/#index"
          className="rgb-hover font-mono text-xs tracking-[0.22em] text-[#F5F5F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          ATHARV // 00
        </Link>

        <div className="flex items-center gap-6">
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rgb-hover font-mono text-[11px] tracking-[0.18em] text-[#A0A0AB] transition-colors hover:text-[#F5F5F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open interactive terminal"
            title="Open shell (` or Cmd/Ctrl+K)"
            className="pressable hidden h-8 items-center gap-1.5 border border-white/15 bg-[#0B0B0E]/80 px-2.5 font-mono text-[11px] text-[#A0A0AB] hover:border-cyan-400/60 hover:text-[#F5F5F7] md:inline-flex"
          >
            <Terminal className="h-3.5 w-3.5 text-cyan-400" strokeWidth={1.5} />
            <span>SHELL</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="pressable inline-flex h-8 w-8 items-center justify-center border border-white/15 text-[#A0A0AB] hover:text-[#F5F5F7] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b border-white/[0.08] bg-[#070709]/95 px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-mono text-xs tracking-[0.18em] text-[#A0A0AB] hover:text-[#F5F5F7]"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openDrawer();
              }}
              className="mt-1 flex items-center gap-2 border-t border-white/[0.08] pt-3 text-left font-mono text-xs tracking-[0.18em] text-cyan-300"
            >
              <Terminal className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>OPEN SHELL</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
