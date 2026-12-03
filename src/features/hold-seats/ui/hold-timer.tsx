"use client";

import { useEffect, useState } from "react";

import { cn } from "@/shared/lib/utils";

type Props = {
  /** Epoch ms when the hold runs out; null hides the timer. */
  deadline: number | null;
  onExpire?: () => void;
  className?: string;
};

function formatRemaining(ms: number) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

type CountdownProps = {
  deadline: number;
  onExpire?: () => void;
  className?: string;
};

function Countdown({ deadline, onExpire, className }: CountdownProps) {
  // Only mounted in the browser once a hold exists, so reading the clock here is safe.
  const [now, setNow] = useState(() => Date.now());
  const remaining = deadline - now;

  useEffect(() => {
    if (remaining <= 0) {
      onExpire?.();
      return;
    }
    const timer = setTimeout(() => setNow(Date.now()), 1000);
    return () => clearTimeout(timer);
  }, [remaining, onExpire]);

  return (
    <p className={cn("flex h-9 items-center gap-2 rounded-md bg-primary/10 px-3 text-xs text-primary", className)}>
      Seats held for
      <span className="text-sm font-bold tabular-nums">{formatRemaining(remaining)}</span>
    </p>
  );
}

export function HoldTimer({ deadline, onExpire, className }: Props) {
  if (deadline === null) return null;
  return <Countdown key={deadline} deadline={deadline} onExpire={onExpire} className={className} />;
}
