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

const WIPE_EVENT = "portfolio:route-fade";

let wipeTimer = 0;

function emitFade(active: boolean) {
  window.dispatchEvent(new CustomEvent(WIPE_EVENT, { detail: active }));
}

export function CrtRouteWipe() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onFade = (e: Event) => {
      setVisible(Boolean((e as CustomEvent<boolean>).detail));
    };
    window.addEventListener(WIPE_EVENT, onFade);
    return () => window.removeEventListener(WIPE_EVENT, onFade);
  }, []);

  useEffect(() => {
    if (wipeTimer) {
      window.clearTimeout(wipeTimer);
      wipeTimer = 0;
    }
    const id = requestAnimationFrame(() => setVisible(false));
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[95] bg-[#080808] transition-opacity duration-200 ease-out ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    />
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
    if (e.pointerType !== "touch") prefetchTarget();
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
    emitFade(true);

    if (wipeTimer) window.clearTimeout(wipeTimer);
    wipeTimer = window.setTimeout(() => {
      router.push(target);
      wipeTimer = window.setTimeout(() => emitFade(false), 900);
    }, 180);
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
