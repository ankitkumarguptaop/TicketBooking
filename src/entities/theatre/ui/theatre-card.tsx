import { ChevronRight, MapPin } from "lucide-react";
import Link from "next/link";

import type { Theatre } from "../model/types";

type Props = {
  theatre: Theatre;
};

export function TheatreCard({ theatre }: Props) {
  const screenCount = theatre.screens.length;

  return (
    <Link
      href={`/theatres/${theatre.id}`}
      className="group flex h-full items-start justify-between gap-4 rounded-xl border border-border bg-card p-5 outline-none transition-colors hover:border-foreground/25 focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <div className="flex min-w-0 flex-col gap-2">
        <h3 className="text-sm font-semibold">{theatre.name}</h3>
        <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
          <MapPin aria-hidden className="mt-px size-3.5 shrink-0" />
          {theatre.address}
        </p>
        <p className="text-xs text-muted-foreground">
          {screenCount} {screenCount === 1 ? "screen" : "screens"}
        </p>
      </div>
      <ChevronRight
        aria-hidden
        className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
      />
    </Link>
  );
}
