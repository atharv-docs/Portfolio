"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Terminal, X } from "lucide-react";
import { useTerminalUI } from "@/components/terminal/TerminalProvider";

const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Lab", href: "/#lab" },
  { label: "Contact", href: "/#contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const { openDrawer } = useTerminalUI();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-white/[0.08] bg-[#0F0F11]/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-mono text-xs tracking-[0.14em] text-[#ECECEF] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
        >
          ATHARV GUPTA
        </Link>

        <div className="flex items-center gap-6">
          <nav aria-label="Primary navigation" className="hidden items-center gap-6 sm:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="text-xs text-[#8E8E98] transition-colors hover:text-[#ECECEF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open terminal"
            title="Open terminal (` or Cmd/Ctrl+K)"
            className="pressable inline-flex h-8 w-8 items-center justify-center rounded border border-white/[0.08] text-[#8E8E98] hover:border-white/20 hover:text-[#ECECEF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
          >
            <Terminal className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="pressable inline-flex h-8 w-8 items-center justify-center rounded border border-white/[0.08] text-[#8E8E98] hover:text-[#ECECEF] sm:hidden"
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
        <div className="border-b border-white/[0.08] bg-[#0F0F11] px-4 py-3 sm:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-xs text-[#8E8E98] hover:text-[#ECECEF]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
