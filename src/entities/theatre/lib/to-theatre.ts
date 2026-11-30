import type { TheatreDto } from "../model/theatre-dto";
import type { Theatre } from "../model/types";

/** Keeps only the fields the UI uses (the API also sends createdAt and updatedAt). */
export function toTheatre(dto: TheatreDto): Theatre {
  return {
    id: dto.id,
    name: dto.name,
    city: dto.city,
    address: dto.address,
    screens: dto.screens.map(({ id, name, seatCount }) => ({ id, name, seatCount })),
  };
}
