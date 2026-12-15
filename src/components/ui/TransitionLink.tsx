"use client";

import Link, { type LinkProps } from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  useEffect,
  type AnchorHTMLAttributes,
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";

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

interface ViewTransitionLike {
  finished?: Promise<unknown>;
  ready?: Promise<unknown>;
  updateCallbackDone?: Promise<unknown>;
}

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
  const pathname = usePathname();
  const target = typeof href === "string" ? href : href.pathname ?? "";

  useEffect(() => {
    finishPendingTransition();
  }, [pathname]);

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
    const doc = document as Document & {
      startViewTransition?: (
        cb: () => Promise<void> | void
      ) => ViewTransitionLike;
    };

    if (!target || reduced || typeof doc.startViewTransition !== "function") {
      return;
    }

    e.preventDefault();
    finishPendingTransition();

    try {
      const vt = doc.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            resolvePending = resolve;
            fallbackTimer = window.setTimeout(finishPendingTransition, 450);
            router.push(target);
          })
      );
      vt?.updateCallbackDone?.catch(() => {});
      vt?.ready?.catch(() => {});
      vt?.finished?.catch(() => {});
    } catch {
      finishPendingTransition();
      router.push(target);
    }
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
