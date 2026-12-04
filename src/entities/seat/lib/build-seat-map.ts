import type { SeatCategoryDto, SeatMapDto, ShowSeatStatusDto } from "../model/seat-map-dto";
import type { Seat, SeatSectionLayout, SeatStatus, SeatTier } from "../model/types";

const tierByCategory: Record<SeatCategoryDto, SeatTier> = {
  recliner: "recliner",
  premium: "premium",
  regular: "regular",
};

const tierLabel: Record<SeatTier, string> = {
  recliner: "Recliner",
  premium: "Premium",
  regular: "Regular",
};

export const statusByDto: Record<ShowSeatStatusDto, SeatStatus> = {
  available: "available",
  held: "held",
  booked: "booked",
  // Shown like a sold seat: it can never be picked.
  withdrawn: "booked",
};

/**
 * Turns the show's seats into sections → rows → seats, in the order the admin
 * laid them out (grid row 0 first). A new section starts wherever the seat
 * category changes. Seat ids are show seat uuids, ready for POST /bookings.
 */
export function buildSeatMap(dto: SeatMapDto) {
  const ordered = [...dto.seats].sort((a, b) => a.grid_row - b.grid_row || a.grid_col - b.grid_col);
  const firstColumn = Math.min(...ordered.map((seat) => seat.grid_col));

  const sections: SeatSectionLayout[] = [];
  const seats: Seat[] = [];
  let section: SeatSectionLayout | undefined;
  let row: SeatSectionLayout["rows"][number] | undefined;
  let columnCount = 0;

  for (const item of ordered) {
    const tier = tierByCategory[item.category];
    const price = item.price_amount_minor / 100;

    if (section?.tier !== tier) {
      section = { id: `${tier}-${item.grid_row}`, tier, label: tierLabel[tier], price, rows: [] };
      sections.push(section);
      row = undefined;
    }
    if (row?.id !== String(item.grid_row)) {
      row = { id: String(item.grid_row), label: item.row, seats: [] };
      section.rows.push(row);
    }

    const column = item.grid_col - firstColumn + 1;
    columnCount = Math.max(columnCount, column);
    row.seats.push({ id: item.uuid, number: item.number, column });
    seats.push({
      id: item.uuid,
      label: `${item.row}${item.number}`,
      row: item.row,
      number: item.number,
      tier,
      price,
      status: statusByDto[item.status],
    });
  }

  return { sections, columnCount, seats };
}
