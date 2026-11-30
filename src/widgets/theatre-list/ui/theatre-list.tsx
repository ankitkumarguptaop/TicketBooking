import { getTheatres, TheatreCard, type Theatre } from "@/entities/theatre";

import { TheatreListLayout } from "./theatre-list-layout";

/** Cities A–Z, theatres A–Z inside each city. */
function groupByCity(theatres: Theatre[]): [string, Theatre[]][] {
  const byCity = new Map<string, Theatre[]>();
  for (const theatre of theatres) {
    byCity.set(theatre.city, [...(byCity.get(theatre.city) ?? []), theatre]);
  }
  return [...byCity.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([city, list]) => [city, list.toSorted((a, b) => a.name.localeCompare(b.name))]);
}

export async function TheatreList() {
  const theatres = await getTheatres();

  if (theatres.length === 0) {
    return (
      <TheatreListLayout>
        <div className="flex flex-col items-start gap-2 rounded-xl border border-dashed border-border p-8">
          <p className="text-sm font-semibold">No theatres yet</p>
          <p className="text-sm text-muted-foreground">Check back soon. New venues are being added.</p>
        </div>
      </TheatreListLayout>
    );
  }

  const count = `${theatres.length} ${theatres.length === 1 ? "theatre" : "theatres"}`;

  return (
    <TheatreListLayout count={count}>
      {groupByCity(theatres).map(([city, cityTheatres]) => (
        <section key={city} aria-label={city} className="flex flex-col gap-4">
          <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase">{city}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cityTheatres.map((theatre) => (
              <li key={theatre.id}>
                <TheatreCard theatre={theatre} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </TheatreListLayout>
  );
}
