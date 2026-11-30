import { cacheLife } from "next/cache";

import { maxPageSize, type Page } from "@/shared/api/page";
import { serverGet } from "@/shared/api/server-get";
import { isUuid } from "@/shared/lib/is-uuid";

import { toTheatre } from "../lib/to-theatre";
import type { TheatreDto } from "../model/theatre-dto";
import type { Theatre } from "../model/types";

/** First page only (100 theatres). Add paging here once there are more. */
export async function getTheatres(): Promise<Theatre[]> {
  "use cache";
  cacheLife("minutes");
  const page = await serverGet<Page<TheatreDto>>(`/theatres?limit=${maxPageSize}`);
  return (page?.items ?? []).map(toTheatre);
}

export async function getTheatreById(id: string): Promise<Theatre | null> {
  "use cache";
  cacheLife("minutes");
  if (!isUuid(id)) return null;
  const dto = await serverGet<TheatreDto>(`/theatres/${id}`);
  return dto ? toTheatre(dto) : null;
}
