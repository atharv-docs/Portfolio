"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { portfolio } from "@/data/portfolio";
import { useTerminalUI } from "@/components/terminal/TerminalProvider";

export function Footer() {
  const pathname = usePathname();
  const { replayIntro, openDrawer } = useTerminalUI();

  return (
    <footer className="border-t border-white/[0.08] bg-[#0F0F11]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#8E8E98]">
          <span className="font-medium text-[#ECECEF]">{portfolio.identity.name}</span>
          <span className="text-[#686872]">·</span>
          <span>{portfolio.education[0]?.institution}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-[#8E8E98]">
          <a
            href={portfolio.identity.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#ECECEF]"
          >
            GitHub
          </a>
          <a
            href={portfolio.identity.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#ECECEF]"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${portfolio.identity.email}`}
            className="transition-colors hover:text-[#ECECEF]"
          >
            Email
          </a>
          <button
            type="button"
            onClick={openDrawer}
            className="font-mono text-[11px] transition-colors hover:text-[#ECECEF]"
          >
            [ TERMINAL ]
          </button>
          {pathname === "/" ? (
            <button
              type="button"
              onClick={replayIntro}
              className="font-mono text-[11px] transition-colors hover:text-[#ECECEF]"
            >
              [ REPLAY INTRO ]
            </button>
          ) : (
            <Link href="/" className="font-mono text-[11px] transition-colors hover:text-[#ECECEF]">
              [ HOME ]
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}
