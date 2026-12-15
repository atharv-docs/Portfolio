"use client";

import Link, { type LinkProps } from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type AnchorHTMLAttributes, type MouseEvent } from "react";

let resolvePending: (() => void) | null = null;
let fallbackTimer = 0;

function finishPendingTransition() {
  if (fallbackTimer) {
    window.clearTimeout(fallbackTimer);
    fallbackTimer = 0;
  }
  if (resolvePending) {
    const done = resolvePending;
    resolvePending = null;
    requestAnimationFrame(() => requestAnimationFrame(done));
  }
}

type TransitionLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>;

export function TransitionLink({
  href,
  onClick,
  onPointerMove,
  children,
  ...rest
}: TransitionLinkProps) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    finishPendingTransition();
  }, [pathname]);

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

    const target = typeof href === "string" ? href : href.pathname ?? "";
    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => Promise<void> | void) => void;
    };

    if (!target || reduced || typeof doc.startViewTransition !== "function") {
      return;
    }

    e.preventDefault();
    finishPendingTransition();

    doc.startViewTransition(
      () =>
        new Promise<void>((resolve) => {
          resolvePending = resolve;
          fallbackTimer = window.setTimeout(finishPendingTransition, 700);
          router.push(target);
        })
    );
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      onPointerMove={onPointerMove}
      {...rest}
    >
      {children}
    </Link>
  );
}
export default TransitionLink;
