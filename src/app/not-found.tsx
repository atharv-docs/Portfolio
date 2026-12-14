import Link from "next/link";
import { ArrowLeft, FolderGit2 } from "lucide-react";
import { NotFoundTerminalButton } from "@/components/terminal/NotFoundTerminalButton";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#08080A] px-4 py-20">
      <div className="crt-scanlines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="crt-vignette pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-xl rounded-xl border border-[#1E2028] bg-[#0B0B0D]/90 p-8 font-mono">
        <div className="flex items-center gap-2 text-xs text-[#3B82F6]">
          <span>ERR_404</span>
          <span className="text-[#6B7280]">{"//"}</span>
          <span className="text-[#9CA3AF]">NODE NOT FOUND</span>
        </div>

        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#F4F4F6] sm:text-5xl">
          Signal Lost
        </h1>

        <p className="mt-3 font-sans text-sm leading-relaxed text-[#9CA3AF]">
          The requested route is not mounted on atharv.sys. Return to the main portfolio, open the interactive shell, or browse featured projects directly.
        </p>

        <div className="mt-6 flex flex-wrap gap-3 font-sans">
          <Link
            href="/"
            className="pressable inline-flex items-center gap-2 rounded-lg bg-[#F4F4F6] px-4 py-2 text-xs font-medium text-[#0B0B0D] hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>Return Home</span>
          </Link>

          <Link
            href="/#work"
            className="pressable inline-flex items-center gap-2 rounded-lg border border-[#1E2028] bg-[#111115] px-4 py-2 text-xs text-[#F4F4F6] hover:border-[#2F3342]"
          >
            <FolderGit2 className="h-4 w-4 text-[#9CA3AF]" strokeWidth={1.5} />
            <span>Browse Projects</span>
          </Link>

          <NotFoundTerminalButton />
        </div>
      </div>
    </div>
  );
}
