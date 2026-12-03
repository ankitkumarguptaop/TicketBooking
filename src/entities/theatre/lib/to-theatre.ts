import type { TheatreDto } from "../model/theatre-dto";
import type { Theatre } from "../model/types";

/** Keeps only the fields the UI uses (the API also sends created_at and updated_at). */
export function toTheatre(dto: TheatreDto): Theatre {
  return {
    id: dto.uuid,
    name: dto.name,
    city: dto.city,
    address: dto.address,
    screens: dto.screens.map((screen) => ({ id: screen.uuid, name: screen.name, seatCount: screen.seat_count })),
  };
}
