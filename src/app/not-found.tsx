import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AsciiPortalBackdrop } from "@/components/intro/AsciiPortalBackdrop";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[calc(100dvh-3.5rem)] items-center justify-center overflow-hidden bg-[#050507] px-4 py-20">
      <AsciiPortalBackdrop />
      <div className="crt-scanlines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="crt-vignette pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-md rounded-xl border border-white/[0.12] bg-[#050507]/88 p-8 text-center font-mono backdrop-blur-xs">
        <p className="text-xs tracking-[0.18em] text-[#3B82F6]">ERR_404 // SIGNAL LOST</p>
        <h1 className="mt-3 font-display text-4xl font-black tracking-tight text-[#ECECEF]">
          404
        </h1>
        <p className="mt-3 font-sans text-sm leading-relaxed text-[#8E8E98]">
          The requested route does not exist on atharv.sys.
        </p>

        <div className="mt-6 flex justify-center font-sans">
          <Link
            href="/"
            className="pressable inline-flex items-center gap-2 rounded-md bg-[#ECECEF] px-4 py-2 text-xs font-medium text-[#0F0F11] hover:bg-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
