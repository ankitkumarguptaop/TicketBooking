import type { ShowDto } from "../model/show-dto";
import type { Show } from "../model/types";

export function toShow(dto: ShowDto): Show {
  const lowestMinor = Math.min(...dto.prices.map((price) => price.amount_minor));

  return {
    id: dto.uuid,
    movieId: dto.movie_uuid,
    movieTitle: dto.movie_title,
    theatreId: dto.theatre_uuid,
    theatreName: dto.theatre_name,
    screenId: dto.screen_uuid,
    screenName: dto.screen_name,
    city: dto.city,
    startsAt: dto.starts_at,
    // Prices arrive in paise.
    priceFrom: Number.isFinite(lowestMinor) ? lowestMinor / 100 : 0,
    // The API has no seat counts per show yet (that needs the booking module),
    // so every show reads as available until it does.
    availability: "available",
  };
}
