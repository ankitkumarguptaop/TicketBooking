export type BookingStatusDto = "PENDING" | "CONFIRMED" | "EXPIRED" | "FAILED" | "CANCELLED";

/** GET /bookings/:id, and each item of GET /bookings. Money in paise. */
export type BookingDto = {
  id: string;
  showId: string;
  showStartsAt: string;
  movieId: string;
  movieTitle: string;
  moviePosterUrl: string | null;
  movieLanguage: string | null;
  movieCertificate: string | null;
  theatreName: string;
  screenName: string;
  status: BookingStatusDto;
  seats: {
    showSeatId: string;
    row: string;
    number: number;
    category: "REGULAR" | "PREMIUM" | "RECLINER";
    priceAmountMinor: number;
  }[];
  convenienceFeeMinor: number;
  totalAmountMinor: number;
  currency: string;
  holdExpiresAt: string;
  confirmedAt: string | null;
  cancelledAt: string | null;
  refundAmountMinor: number | null;
  createdAt: string;
  refundQuote: { percent: number; amountMinor: number } | null;
};

export type BookingPageDto = {
  items: BookingDto[];
  total: number;
  page: number;
  limit: number;
};
