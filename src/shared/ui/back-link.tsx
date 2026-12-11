"use client";

import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent, MouseEventHandler } from "react";

import { canGoBackInApp } from "@/shared/lib/can-go-back";

type Props = {
  /** Where to go when there is no in-app page behind this one (e.g. opened from a shared link). */
  fallbackHref: string;
  /** Runs first; call event.preventDefault() to handle the click yourself (e.g. to confirm). */
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

function isModifiedClick(event: MouseEvent) {
  return event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

/** Back arrow in a page header: returns to the previous page, or to `fallbackHref`. */
export function BackLink({ fallbackHref, onClick }: Props) {
  const router = useRouter();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    // Ctrl/cmd-click opens the fallback in a new tab, as a normal link does.
    if (event.defaultPrevented || isModifiedClick(event) || !canGoBackInApp()) return;
    event.preventDefault();
    router.back();
  }

  return (
    <Link
      href={fallbackHref}
      onClick={handleClick}
      aria-label="Back"
      className="-ml-1 flex size-8 shrink-0 items-center justify-center rounded-md outline-none transition-colors hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <ChevronLeft aria-hidden className="size-5.5" />
    </Link>
  );
}
