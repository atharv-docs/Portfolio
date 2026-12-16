"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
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
  const menuToggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    const close = () => setMobileOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        menuToggle.current?.focus();
      }
    };
    desktop.addEventListener("change", close);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", close);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", close);
    };
  }, [mobileOpen]);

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
      lenis.scrollTo(target, { duration: 1.0 });
    } else {
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <header
      className="site-header apple-glass fixed top-0 inset-x-0 z-40 h-[var(--nav-height)] border-b border-white/[0.08] pt-[env(safe-area-inset-top)]"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setMobileOpen(false);
        }
      }}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link
          href="/#index"
          onClick={(e) => handleSectionClick(e, "/#index")}
          className="inline-flex min-h-11 items-center text-base font-medium tracking-tight text-[#F5F5F7] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 md:text-sm"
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
                className="inline-flex min-h-11 items-center rounded-full px-3 text-xs text-[#A0A0AB] transition-colors hover:bg-white/[0.07] hover:text-[#F5F5F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            ref={menuToggle}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? "mobile-navigation" : undefined}
            className="pressable inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] text-[#A0A0AB] hover:text-[#F5F5F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 md:hidden"
          >
            {mobileOpen ? (
              <X className="size-5" strokeWidth={1.5} />
            ) : (
              <Menu className="size-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="absolute inset-x-0 top-full h-[calc(100dvh-var(--nav-height))] md:hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 touch-none bg-black/60"
            onClick={() => setMobileOpen(false)}
          />
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            data-lenis-prevent
            className="relative max-h-full divide-y divide-white/10 overflow-y-auto overscroll-contain border-b border-white/15 bg-[#0B0B0E] px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] pb-[env(safe-area-inset-bottom)]"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleSectionClick(e, item.href)}
                className="flex min-h-14 items-center text-base text-[#E2E2EA] active:text-[#B4FFE5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400 [@media(max-height:380px)]:min-h-11"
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
