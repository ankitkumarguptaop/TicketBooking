import { pickPosterTone } from "@/shared/lib/poster-tone";

import type { BookingDto, BookingStatusDto } from "../model/booking-dto";
import type { Booking, BookingLine, BookingSeatTier, BookingStatus } from "../model/types";

const statusByDto: Record<BookingStatusDto, BookingStatus> = {
  pending: "pending",
  confirmed: "confirmed",
  expired: "expired",
  failed: "failed",
  cancelled: "cancelled",
};

const tierByCategory: Record<BookingDto["seats"][number]["category"], BookingSeatTier> = {
  recliner: "recliner",
  premium: "premium",
  regular: "regular",
};

const tierLabel: Record<BookingSeatTier, string> = { recliner: "Recliner", premium: "Premium", regular: "Regular" };
const tierOrder: BookingSeatTier[] = ["recliner", "premium", "regular"];

// Same labels as the movie pages show.
const certificateLabel: Record<string, string> = {
  u: "U",
  ua_7: "UA 7+",
  ua_13: "UA 13+",
  ua_16: "UA 16+",
  a: "A",
  s: "S",
};
const languageNames = new Intl.DisplayNames(["en"], { type: "language" });

function languageName(code: string | null): string | null {
  if (!code) return null;
  try {
    return languageNames.of(code) ?? code;
  } catch {
    return code;
  }
}

/** "BK-" + the first 4 characters of the id, e.g. "BK-3F03". */
export function formatBookingReference(id: string): string {
  return `BK-${id.replaceAll("-", "").slice(0, 4).toUpperCase()}`;
}

/** Maps the API shape to the one the UI uses. */
export function toBooking(dto: BookingDto): Booking {
  const seats = [...dto.seats].sort((a, b) => a.row.localeCompare(b.row) || a.number - b.number);

  const lines: BookingLine[] = tierOrder
    .map((tier) => seats.filter((seat) => tierByCategory[seat.category] === tier))
    .filter((tierSeats) => tierSeats.length > 0)
    .map((tierSeats) => {
      const tier = tierByCategory[tierSeats[0].category];
      return {
        tier,
        label: tierLabel[tier],
        count: tierSeats.length,
        amountMinor: tierSeats.reduce((sum, seat) => sum + seat.price_amount_minor, 0),
      };
    });

  const certificate = dto.movie_certificate ? (certificateLabel[dto.movie_certificate] ?? dto.movie_certificate) : null;

  return {
    id: dto.uuid,
    reference: formatBookingReference(dto.uuid),
    showId: dto.show_uuid,
    startsAt: dto.show_starts_at,
    movieId: dto.movie_uuid,
    movieTitle: dto.movie_title,
    posterUrl: dto.movie_poster_url,
    posterTone: pickPosterTone(dto.movie_uuid),
    movieMeta: [languageName(dto.movie_language), certificate].filter(Boolean).join(" · "),
    theatreName: dto.theatre_name,
    screenName: dto.screen_name,
    status: statusByDto[dto.status],
    seatLabels: seats.map((seat) => `${seat.row}${seat.number}`).join(", "),
    showSeatIds: seats.map((seat) => seat.show_seat_uuid),
    lines,
    convenienceFeeMinor: dto.convenience_fee_minor,
    totalMinor: dto.total_amount_minor,
    holdExpiresAt: new Date(dto.hold_expires_at).getTime(),
    refundMinor: dto.refund_amount_minor,
    refundQuote: dto.refund_quote && { percent: dto.refund_quote.percent, amountMinor: dto.refund_quote.amount_minor },
  };
}
