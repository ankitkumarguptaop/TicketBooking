"use client";

import { useEffect, useState } from "react";

// setTimeout fires at once for delays above this (about 24.8 days).
const maxTimeoutMs = 2_147_483_647;

/** True once `deadline` (epoch ms) has passed; flips by itself at that moment. */
export function useIsPast(deadline: number): boolean {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const remaining = deadline - Date.now();
    // No deadline yet (Infinity while loading), or too far off to matter.
    if (remaining > maxTimeoutMs) return;
    // Already past: still go through a timeout, so `now` catches up with a
    // deadline that arrived after mount.
    const timer = setTimeout(() => setNow(Date.now()), Math.max(0, remaining));
    return () => clearTimeout(timer);
  }, [deadline]);

  return now >= deadline;
}
