import { MapPin } from "lucide-react";

import type { Theatre } from "@/entities/theatre";
import { Container } from "@/shared/ui/container";

type Props = {
  theatre: Theatre;
};

export function TheatreDetails({ theatre }: Props) {
  return (
    <section aria-labelledby="theatre-title" className="border-b border-border bg-card">
      <Container className="flex flex-col gap-4 py-10 md:py-12">
        <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">{theatre.city}</p>
        <h1 id="theatre-title" className="font-heading text-4xl font-bold tracking-tight">
          {theatre.name}
        </h1>
        <p className="flex items-start gap-1.5 text-sm text-secondary-foreground">
          <MapPin aria-hidden className="mt-0.5 size-4 shrink-0" />
          {theatre.address}
        </p>
        {theatre.screens.length > 0 && (
          <ul aria-label="Screens" className="flex flex-wrap gap-2">
            {theatre.screens.map((screen) => (
              <li key={screen.id} className="rounded-full border border-border px-3 py-1 text-xs">
                {screen.name} · {screen.seatCount} seats
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
