"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { RotateCcw, Terminal } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { useTerminalUI } from "@/components/terminal/TerminalProvider";

export function Footer() {
  const pathname = usePathname();
  const { replayIntro, openDrawer } = useTerminalUI();

  return (
    <footer className="border-t border-[#1E2028] bg-[#0B0B0D]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#9CA3AF]">
          <span className="font-medium text-[#F4F4F6]">{portfolio.identity.name}</span>
          <span className="text-[#6B7280]">·</span>
          <span>Newton School of Technology, Rishihood University</span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[#9CA3AF]">
          <a
            href={portfolio.identity.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#F4F4F6]"
          >
            GitHub
          </a>
          <a
            href={portfolio.identity.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#F4F4F6]"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${portfolio.identity.email}`}
            className="transition-colors hover:text-[#F4F4F6]"
          >
            Email
          </a>
          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex items-center gap-1 font-mono transition-colors hover:text-[#F4F4F6]"
          >
            <Terminal className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Shell</span>
          </button>
          {pathname === "/" ? (
            <button
              type="button"
              onClick={replayIntro}
              className="inline-flex items-center gap-1 font-mono transition-colors hover:text-[#F4F4F6]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Replay Intro</span>
            </button>
          ) : (
            <Link
              href="/"
              className="font-mono transition-colors hover:text-[#F4F4F6]"
            >
              Back Home
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}
