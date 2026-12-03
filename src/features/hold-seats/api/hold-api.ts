import type { BookingDto } from "@/entities/booking";
import { baseApi } from "@/shared/api/base-api";

type HoldRequest = {
  showId: string;
  showSeatIds: string[];
};

export const holdApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /**
     * POST /bookings: holds the seats for 10 minutes as a pending booking.
     * 409 BOOKING_SEATS_UNAVAILABLE when someone got a seat first.
     */
    holdSeats: build.mutation<{ bookingId: string }, HoldRequest>({
      query: (body) => ({
        url: "/bookings",
        method: "POST",
        body,
        // One key per press: a network retry of the same press can't hold twice.
        headers: { "Idempotency-Key": crypto.randomUUID() },
      }),
      transformResponse: (dto: BookingDto) => ({ bookingId: dto.id }),
      invalidatesTags: (_result, _error, { showId }) => [
        { type: "SeatMap", id: showId },
        { type: "Booking", id: "LIST" },
      ],
    }),
  }),
});

export const { useHoldSeatsMutation } = holdApi;
