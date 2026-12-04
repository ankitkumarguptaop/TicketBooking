import { toIndiaDateKey } from "@/shared/lib/india-date-key";

import type { MovieCertificateDto, MovieDto } from "../model/movie-dto";
import { pickPosterTone } from "@/shared/lib/poster-tone";

import type { MovieSummary } from "../model/types";

const certificateLabel: Record<MovieCertificateDto, string> = {
  u: "U",
  ua_7: "UA 7+",
  ua_13: "UA 13+",
  ua_16: "UA 16+",
  a: "A",
  s: "S",
};

const languageNames = new Intl.DisplayNames(["en"], { type: "language" });

/** "sci_fi" → "Sci-fi", "action" → "Action". The API sends genres as enum codes. */
function toGenreLabel(code: string): string {
  const words = code.toLowerCase().replaceAll("_", "-");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/**
 * The API sends "2026-11-27" or, today, "2026-11-26T18:30:00.000Z" (the same day at
 * midnight India time, converted to UTC). Both become "2026-11-27".
 */
function toReleaseDateKey(value: string | null): string | null {
  if (!value) return null;
  return value.includes("T") ? toIndiaDateKey(new Date(value)) : value;
}

/** Maps the API shape to the one the UI uses. `todayKey` is YYYY-MM-DD in India time. */
export function toMovie(dto: MovieDto, todayKey: string): MovieSummary {
  const releaseDate = toReleaseDateKey(dto.release_date);

  return {
    id: dto.uuid,
    title: dto.title,
    description: dto.description,
    genres: dto.genres.map(toGenreLabel),
    language: dto.language ? (languageNames.of(dto.language) ?? dto.language) : null,
    certificate: dto.certificate ? certificateLabel[dto.certificate] : null,
    durationMinutes: dto.runtime_minutes,
    releaseDate,
    posterUrl: dto.poster_url,
    posterTone: pickPosterTone(dto.uuid),
    // Date keys compare correctly as strings. No release date means it is already out.
    status: releaseDate && releaseDate > todayKey ? "coming-soon" : "now-showing",
  };
}
