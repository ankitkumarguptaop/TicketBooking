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
     * 409 SEATS_UNAVAILABLE when someone got a seat first.
     */
    holdSeats: build.mutation<{ bookingId: string }, HoldRequest>({
      query: ({ showId, showSeatIds }) => ({
        url: "/bookings",
        method: "POST",
        body: { show_uuid: showId, show_seat_uuids: showSeatIds },
        // One key per press: a network retry of the same press can't hold twice.
        headers: { "Idempotency-Key": crypto.randomUUID() },
      }),
      transformResponse: (dto: BookingDto) => ({ bookingId: dto.uuid }),
      invalidatesTags: (_result, _error, { showId }) => [
        { type: "SeatMap", id: showId },
        { type: "Booking", id: "LIST" },
      ],
    }),
  }),
});

export const { useHoldSeatsMutation } = holdApi;
