import Link from "next/link";

import { MovieMeta, MoviePoster, type MovieSummary } from "@/entities/movie";
import { ShowtimeButton, type Show } from "@/entities/show";
import { indiaTimeZone } from "@/shared/lib/india-date-key";

type Props = {
  /** Shows of one movie at this theatre. Never empty. */
  shows: Show[];
  /** Null if the movie is no longer in the catalogue; the row then shows just the title. */
  movie: MovieSummary | null;
};

const timeFormat = new Intl.DateTimeFormat("en-US", { timeZone: indiaTimeZone, hour: "numeric", minute: "2-digit" });

export function MovieShowtimes({ shows, movie }: Props) {
  const { movieId, movieTitle } = shows[0];

  return (
    <li className="grid gap-4 border-t border-border py-6 md:grid-cols-[22rem_1fr] md:items-center">
      <Link
        href={`/movies/${movieId}`}
        className="group flex items-center gap-4 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {movie && (
          <MoviePoster
            title={movie.title}
            posterUrl={movie.posterUrl}
            tone={movie.posterTone}
            sizes="3.5rem"
            className="w-14 shrink-0 rounded-md"
          />
        )}
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className="text-sm font-semibold group-hover:underline">{movieTitle}</h3>
          {movie && <MovieMeta movie={movie} showDuration className="text-xs" />}
        </div>
      </Link>
      <ul className="flex flex-wrap gap-3">
        {shows.map((show) => (
          <li key={show.id}>
            <ShowtimeButton
              showId={show.id}
              timeLabel={timeFormat.format(new Date(show.startsAt))}
              priceFrom={show.priceFrom}
              availability={show.availability}
            />
          </li>
        ))}
      </ul>
    </li>
  );
}
