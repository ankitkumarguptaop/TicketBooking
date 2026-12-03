import type { PosterTone } from "@/shared/lib/poster-tone";

export type BookingStatus = "pending" | "confirmed" | "expired" | "failed" | "cancelled";

/** The "My bookings" tabs. `all` sends no scope. */
export type BookingScope = "all" | "upcoming" | "past" | "cancelled";

export type BookingSeatTier = "recliner" | "premium" | "regular";

export type BookingLine = {
  tier: BookingSeatTier;
  /** "Regular". */
  label: string;
  count: number;
  /** Paise. */
  amountMinor: number;
};

/** Money is kept in paise (integers); format with formatRupees for display. */
export type Booking = {
  id: string;
  /** "BK-8841": the short reference people read out. */
  reference: string;
  showId: string;
  /** ISO date-time. */
  startsAt: string;
  movieId: string;
  movieTitle: string;
  posterUrl: string | null;
  posterTone: PosterTone;
  /** "English · UA 13+", or "" when unknown. */
  movieMeta: string;
  theatreName: string;
  screenName: string;
  status: BookingStatus;
  /** "H6, H7, H8", sorted by row then number. */
  seatLabels: string;
  showSeatIds: string[];
  /** One line per seat tier: "3 x Regular  Rs 600". */
  lines: BookingLine[];
  convenienceFeeMinor: number;
  totalMinor: number;
  /** Epoch ms. Only meaningful while pending. */
  holdExpiresAt: number;
  refundMinor: number | null;
  /** What cancelling now would refund; null when it can't be cancelled. */
  refundQuote: { percent: number; amountMinor: number } | null;
};

export type BookingPage = {
  items: Booking[];
  total: number;
  page: number;
  limit: number;
};
