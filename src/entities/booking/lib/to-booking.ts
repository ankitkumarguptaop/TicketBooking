import { pickPosterTone } from "@/shared/lib/poster-tone";

import type { BookingDto, BookingStatusDto } from "../model/booking-dto";
import type { Booking, BookingLine, BookingSeatTier, BookingStatus } from "../model/types";

const statusByDto: Record<BookingStatusDto, BookingStatus> = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  EXPIRED: "expired",
  FAILED: "failed",
  CANCELLED: "cancelled",
};

const tierByCategory: Record<BookingDto["seats"][number]["category"], BookingSeatTier> = {
  RECLINER: "recliner",
  PREMIUM: "premium",
  REGULAR: "regular",
};

const tierLabel: Record<BookingSeatTier, string> = { recliner: "Recliner", premium: "Premium", regular: "Regular" };
const tierOrder: BookingSeatTier[] = ["recliner", "premium", "regular"];

// Same labels as the movie pages show.
const certificateLabel: Record<string, string> = {
  U: "U",
  UA_7: "UA 7+",
  UA_13: "UA 13+",
  UA_16: "UA 16+",
  A: "A",
  S: "S",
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
        amountMinor: tierSeats.reduce((sum, seat) => sum + seat.priceAmountMinor, 0),
      };
    });

  const certificate = dto.movieCertificate ? (certificateLabel[dto.movieCertificate] ?? dto.movieCertificate) : null;

  return {
    id: dto.id,
    reference: formatBookingReference(dto.id),
    showId: dto.showId,
    startsAt: dto.showStartsAt,
    movieId: dto.movieId,
    movieTitle: dto.movieTitle,
    posterUrl: dto.moviePosterUrl,
    posterTone: pickPosterTone(dto.movieId),
    movieMeta: [languageName(dto.movieLanguage), certificate].filter(Boolean).join(" · "),
    theatreName: dto.theatreName,
    screenName: dto.screenName,
    status: statusByDto[dto.status],
    seatLabels: seats.map((seat) => `${seat.row}${seat.number}`).join(", "),
    showSeatIds: seats.map((seat) => seat.showSeatId),
    lines,
    convenienceFeeMinor: dto.convenienceFeeMinor,
    totalMinor: dto.totalAmountMinor,
    holdExpiresAt: new Date(dto.holdExpiresAt).getTime(),
    refundMinor: dto.refundAmountMinor,
    refundQuote: dto.refundQuote,
  };
}
