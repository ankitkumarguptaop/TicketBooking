import { cacheLife } from "next/cache";

import { maxPageSize, type Page } from "@/shared/api/page";
import { serverGet } from "@/shared/api/server-get";
import { isUuid } from "@/shared/lib/is-uuid";

import { toShow } from "../lib/to-show";
import type { ShowDto } from "../model/show-dto";
import type { Show } from "../model/types";

/** Stops runaway paging if the API ever returns a bad `total`. 20 pages = 2,000 shows. */
const maxPages = 20;

/** Every page of GET /shows for this query (the API caps a page at 100). */
async function listShows(query: URLSearchParams): Promise<Show[]> {
  query.set("limit", String(maxPageSize));
  const items: ShowDto[] = [];

  for (let pageNumber = 1; pageNumber <= maxPages; pageNumber++) {
    query.set("page", String(pageNumber));
    const page = await serverGet<Page<ShowDto>>(`/shows?${query}`);
    if (!page) break;
    items.push(...page.rows);
    if (page.rows.length === 0 || items.length >= page.total) break;
  }

  return items.map(toShow);
}

/** Upcoming shows of one movie on one day. `dateKey` is YYYY-MM-DD in India time. */
export async function getShowsForMovie(movieId: string, dateKey: string): Promise<Show[]> {
  "use cache";
  cacheLife("minutes");
  return listShows(new URLSearchParams({ movie_uuid: movieId, date: dateKey }));
}

/** Upcoming shows at one theatre on one day. `dateKey` is YYYY-MM-DD in India time. */
export async function getShowsForTheatre(theatreId: string, dateKey: string): Promise<Show[]> {
  "use cache";
  cacheLife("minutes");
  return listShows(new URLSearchParams({ theatre_uuid: theatreId, date: dateKey }));
}

/** Every upcoming show across all movies, for the home page "Today" and "This weekend" filters. */
export async function getUpcomingShows(): Promise<Show[]> {
  "use cache";
  cacheLife("minutes");
  return listShows(new URLSearchParams());
}

/** Returns null for unknown or cancelled shows, so the page shows "not found". */
export async function getShowById(id: string): Promise<Show | null> {
  "use cache";
  cacheLife("minutes");
  if (!isUuid(id)) return null;
  const dto = await serverGet<ShowDto>(`/shows/${id}`);
  return dto && dto.status === "SCHEDULED" ? toShow(dto) : null;
}
