export type SeatCategoryDto = "regular" | "premium" | "recliner";

/** "withdrawn": the show was cancelled; the seat is never sold. */
export type ShowSeatStatusDto = "available" | "held" | "booked" | "withdrawn";

/** GET /shows/:uuid/seat-map: every sellable chair of the show, priced, with who has it. */
export type SeatMapDto = {
  show_uuid: string;
  seats: {
    /** The show seat uuid: what POST /bookings takes. */
    uuid: string;
    /** The physical seat in the screen layout. */
    seat_uuid: string;
    row: string;
    number: number;
    category: SeatCategoryDto;
    grid_row: number;
    grid_col: number;
    price_amount_minor: number;
    currency: string;
    status: ShowSeatStatusDto;
  }[];
};

/** Socket.IO "seats-changed" (room show:<uuid>): some seats of a show changed status. */
export type SeatsChangedMessage = {
  show_uuid: string;
  seats: { uuid: string; status: ShowSeatStatusDto }[];
};
