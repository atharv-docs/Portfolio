"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import type Lenis from "lenis";

const NAV_LINKS = [
  { label: "Index", href: "/#index" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const handleSectionClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileOpen(false);
    if (pathname !== "/") return;
    const hashIndex = href.indexOf("#");
    if (hashIndex === -1) return;
    const id = href.slice(hashIndex + 1);
    const target = document.getElementById(id);
    if (!target) return;

    e.preventDefault();
    window.history.pushState(null, "", `#${id}`);

    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
    if (lenis && !reduced) {
      lenis.scrollTo(target, { offset: id === "index" ? 0 : -56, duration: 1.0 });
    } else {
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <header className="apple-glass fixed top-0 inset-x-0 z-40 h-14 border-b border-white/[0.08]">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link
          href="/#index"
          onClick={(e) => handleSectionClick(e, "/#index")}
          className="text-sm font-medium tracking-tight text-[#F5F5F7] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          Atharv Gupta
        </Link>

        <div className="flex items-center gap-6">
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleSectionClick(e, item.href)}
                className="rounded-full px-3 py-1.5 text-xs text-[#A0A0AB] transition-colors hover:bg-white/[0.07] hover:text-[#F5F5F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="pressable inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] text-[#A0A0AB] hover:text-[#F5F5F7] md:hidden"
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
                onClick={(e) => handleSectionClick(e, item.href)}
                className="text-sm text-[#A0A0AB] hover:text-[#F5F5F7]"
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
