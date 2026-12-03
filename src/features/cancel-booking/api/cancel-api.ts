import { baseApi } from "@/shared/api/base-api";

type CancelRequest = {
  bookingId: string;
  showId: string;
};

const cancelApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** POST /bookings/:uuid/cancel. The API decides the refund (RefundPolicy). */
    cancelBooking: build.mutation<null, CancelRequest>({
      query: ({ bookingId }) => ({ url: `/bookings/${bookingId}/cancel`, method: "POST", body: {} }),
      transformResponse: () => null,
      invalidatesTags: (_result, _error, { bookingId, showId }) => [
        { type: "Booking", id: bookingId },
        { type: "Booking", id: "LIST" },
        { type: "SeatMap", id: showId },
      ],
    }),
  }),
});

export const { useCancelBookingMutation } = cancelApi;
