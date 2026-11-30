import { io } from "next/cache";

import { getMovies } from "@/entities/movie";
import { getShowsForTheatre, type Show } from "@/entities/show";
import { DateSelector, getSelectedShowDate, getShowDates } from "@/features/select-show-date";

import { MovieShowtimes } from "./movie-showtimes";
import { ScheduleSection } from "./schedule-section";

type Props = {
  theatreId: string;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/** One list per movie, movies in the order their first show appears. */
function groupByMovie(shows: Show[]): Show[][] {
  const byMovie = new Map<string, Show[]>();
  for (const show of shows) {
    byMovie.set(show.movieId, [...(byMovie.get(show.movieId) ?? []), show]);
  }
  return [...byMovie.values()];
}

export async function TheatreSchedule({ theatreId, searchParams }: Props) {
  const params = await searchParams;
  // io() keeps the clock read out of the prerendered shell (request time, not build time).
  await io();
  const now = new Date();
  const dates = getShowDates(now);
  const selected = getSelectedShowDate(params, dates);
  const [allShows, movies] = await Promise.all([getShowsForTheatre(theatreId, selected.key), getMovies()]);
  // The list is cached for a few minutes, so drop shows that started since.
  const shows = allShows.filter((show) => new Date(show.startsAt) > now);
  const movieById = new Map(movies.map((movie) => [movie.id, movie]));
  const showsByMovie = groupByMovie(shows);

  return (
    <ScheduleSection>
      <DateSelector dates={dates} selectedKey={selected.key} />
      {showsByMovie.length === 0 ? (
        <p className="border-t border-border pt-6 text-sm text-muted-foreground">
          No more shows at this theatre on this day. Pick another date.
        </p>
      ) : (
        <ul>
          {showsByMovie.map((movieShows) => (
            <MovieShowtimes
              key={movieShows[0].movieId}
              shows={movieShows}
              movie={movieById.get(movieShows[0].movieId) ?? null}
            />
          ))}
        </ul>
      )}
    </ScheduleSection>
  );
}
