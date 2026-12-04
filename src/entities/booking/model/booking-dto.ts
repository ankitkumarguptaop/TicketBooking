export type BookingStatusDto = "pending" | "confirmed" | "expired" | "failed" | "cancelled";

/** GET /bookings/:uuid, and each row of GET /bookings. Money in paise. */
export type BookingDto = {
  uuid: string;
  user_uuid: string;
  show_uuid: string;
  show_starts_at: string;
  movie_uuid: string;
  movie_title: string;
  movie_poster_url: string | null;
  movie_language: string | null;
  movie_certificate: string | null;
  theatre_name: string;
  screen_name: string;
  status: BookingStatusDto;
  seats: {
    show_seat_uuid: string;
    seat_uuid: string;
    row: string;
    number: number;
    category: "regular" | "premium" | "recliner";
    price_amount_minor: number;
  }[];
  convenience_fee_minor: number;
  total_amount_minor: number;
  currency: string;
  hold_expires_at: string;
  confirmed_at: string | null;
  cancelled_at: string | null;
  refund_amount_minor: number | null;
  created_at: string;
  refund_quote: { percent: number; amount_minor: number } | null;
};
