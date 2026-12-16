import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AsciiPortalBackdrop } from "@/components/intro/AsciiPortalBackdrop";

export default function NotFound() {
  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[#050507] px-4 pt-[calc(var(--nav-height)+1rem)] pb-[max(1rem,env(safe-area-inset-bottom))]">
      <AsciiPortalBackdrop />
      <div className="crt-scanlines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="crt-vignette pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-md border border-white/15 bg-[#050507]/90 p-8 text-center font-mono">
        <p className="text-xs tracking-[0.2em] text-[#FF2A2A]">
          NO SIGNAL // CH-404
        </p>
        <h1 className="mt-3 font-display text-5xl font-black tracking-tight text-[#F5F5F7]">
          404
        </h1>
        <p className="mt-3 font-sans text-sm text-[#A0A0AB]">
          The requested channel is off the air.
        </p>

        <div className="mt-6 flex justify-center font-sans">
          <Link
            href="/"
            className="rgb-hover pressable inline-flex min-h-11 items-center gap-2 border border-white/25 bg-[#F5F5F7] px-4 py-2 text-xs font-medium text-[#050507] hover:bg-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>RETURN TO SIGNAL</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
