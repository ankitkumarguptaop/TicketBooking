export type SeatCategoryDto = "REGULAR" | "PREMIUM" | "RECLINER";

/** GET /shows/:id/seat-map: every sellable chair of the show, priced, with who has it. */
export type SeatMapDto = {
  showId: string;
  seats: {
    /** The show seat id: what POST /bookings takes. */
    id: string;
    row: string;
    number: number;
    category: SeatCategoryDto;
    gridRow: number;
    gridCol: number;
    priceAmountMinor: number;
    status: "AVAILABLE" | "HELD" | "BOOKED";
  }[];
};

/** Socket.IO /seat-updates "seats-changed": some seats of a show changed status. */
export type SeatsChangedMessage = {
  showId: string;
  seats: { id: string; status: SeatMapDto["seats"][number]["status"] }[];
};
