"use client";

import Link, { type LinkProps } from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";

const WIPE_EVENT = "portfolio:crt-wipe";

let wipeTimer = 0;

function emitWipe(phase: "in" | "out" | "idle") {
  window.dispatchEvent(new CustomEvent(WIPE_EVENT, { detail: phase }));
}

export function CrtRouteWipe() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"idle" | "in" | "out">("idle");

  useEffect(() => {
    const onWipe = (e: Event) => {
      const next = (e as CustomEvent<"idle" | "in" | "out">).detail;
      setPhase(next);
    };
    window.addEventListener(WIPE_EVENT, onWipe);
    return () => window.removeEventListener(WIPE_EVENT, onWipe);
  }, []);

  useEffect(() => {
    if (wipeTimer) {
      window.clearTimeout(wipeTimer);
      wipeTimer = 0;
    }
    const t1 = window.setTimeout(() => setPhase("out"), 20);
    const t2 = window.setTimeout(() => setPhase("idle"), 260);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [pathname]);

  if (phase === "idle") return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[95] flex items-center justify-center bg-[#050507] transition-opacity duration-200 ease-out ${
        phase === "in" ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="crt-scanlines absolute inset-0" />
      <div
        className={`h-[2px] w-full bg-[#B4FFE5] shadow-[0_0_24px_rgba(0,229,255,0.85)] transition-transform duration-200 ease-out ${
          phase === "in" ? "scale-x-100" : "scale-x-0"
        }`}
      />
    </div>
  );
}

type TransitionLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>;

export function TransitionLink({
  href,
  onClick,
  onPointerEnter,
  onFocus,
  onPointerMove,
  children,
  ...rest
}: TransitionLinkProps) {
  const router = useRouter();
  const target = typeof href === "string" ? href : href.pathname ?? "";

  const prefetchTarget = () => {
    if (target) router.prefetch(target);
  };

  const handlePointerEnter = (e: PointerEvent<HTMLAnchorElement>) => {
    prefetchTarget();
    onPointerEnter?.(e);
  };

  const handleFocus = (e: FocusEvent<HTMLAnchorElement>) => {
    prefetchTarget();
    onFocus?.(e);
  };

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }

    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!target || reduced) return;

    e.preventDefault();
    emitWipe("in");

    if (wipeTimer) window.clearTimeout(wipeTimer);
    wipeTimer = window.setTimeout(() => {
      router.push(target);
      wipeTimer = window.setTimeout(() => emitWipe("out"), 900);
    }, 170);
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      onPointerEnter={handlePointerEnter}
      onFocus={handleFocus}
      onPointerMove={onPointerMove}
      {...rest}
    >
      {children}
    </Link>
  );
}
export default TransitionLink;
