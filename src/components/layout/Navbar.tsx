"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, RotateCcw, Terminal, X } from "lucide-react";
import { useTerminalUI } from "@/components/terminal/TerminalProvider";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "work", label: "Work", href: "/#work" },
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "achievements", label: "Achievements", href: "/#achievements" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "lab", label: "Lab", href: "/#lab" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const { openDrawer, replayIntro } = useTerminalUI();
  const [activeId, setActiveId] = useState<string>("work");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E2028] bg-[#0B0B0D]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-sm font-medium tracking-tight text-[#F4F4F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-md"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#1E2028] bg-[#111115] font-mono text-xs font-medium text-[#F4F4F6]">
            AG
          </span>
          <span className="hidden sm:inline text-[#F4F4F6]">Atharv Gupta</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === "/" && activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  "rounded-md px-2.5 py-1.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]",
                  isActive
                    ? "bg-[#111115] text-[#F4F4F6]"
                    : "text-[#9CA3AF] hover:text-[#F4F4F6]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {pathname === "/" && (
            <button
              type="button"
              onClick={replayIntro}
              title="Replay CRT Intro"
              className="pressable hidden sm:inline-flex items-center gap-1.5 rounded-md border border-[#1E2028] bg-[#111115] px-2.5 py-1.5 font-mono text-[11px] text-[#9CA3AF] hover:border-[#2F3342] hover:text-[#F4F4F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Intro</span>
            </button>
          )}

          <button
            type="button"
            onClick={openDrawer}
            className="pressable inline-flex items-center gap-1.5 rounded-md border border-[#1E2028] bg-[#111115] px-2.5 py-1.5 font-mono text-xs text-[#F4F4F6] hover:border-[#3B82F6]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
          >
            <Terminal className="h-3.5 w-3.5 text-[#3B82F6]" strokeWidth={1.5} />
            <span>Terminal</span>
            <kbd className="hidden lg:inline rounded border border-[#1E2028] bg-[#0B0B0D] px-1 text-[10px] text-[#6B7280]">
              `
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="pressable inline-flex items-center justify-center rounded-md border border-[#1E2028] bg-[#111115] p-1.5 text-[#9CA3AF] hover:text-[#F4F4F6] md:hidden"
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
        <div className="border-t border-[#1E2028] bg-[#0B0B0D] px-4 py-3 md:hidden">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-xs text-[#9CA3AF] hover:bg-[#111115] hover:text-[#F4F4F6]"
              >
                {item.label}
              </Link>
            ))}
            {pathname === "/" && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  replayIntro();
                }}
                className="flex items-center gap-1.5 rounded-md px-3 py-2 text-left font-mono text-xs text-[#9CA3AF] hover:bg-[#111115] hover:text-[#F4F4F6]"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Replay Intro</span>
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
