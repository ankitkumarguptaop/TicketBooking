export type MovieCertificateDto = "u" | "ua_7" | "ua_13" | "ua_16" | "a" | "s";

/** A movie as GET /movies and GET /movies/:uuid return it. `release_date` may be YYYY-MM-DD or a full ISO date-time. */
export type MovieDto = {
  uuid: string;
  title: string;
  description: string | null;
  genres: string[];
  /** ISO 639-1 code, e.g. "hi". */
  language: string | null;
  runtime_minutes: number | null;
  certificate: MovieCertificateDto | null;
  release_date: string | null;
  poster_url: string | null;
};
