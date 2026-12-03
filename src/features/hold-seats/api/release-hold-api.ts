import { baseApi } from "@/shared/api/base-api";

type ReleaseRequest = {
  bookingId: string;
  showId: string;
};

const releaseHoldApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /**
     * POST /bookings/:uuid/release-hold: gives up an unpaid hold so the seats
     * are free at once instead of when the 10 minutes run out.
     * 409 when it isn't pending any more (paid, or already expired).
     */
    releaseHold: build.mutation<null, ReleaseRequest>({
      query: ({ bookingId }) => ({ url: `/bookings/${bookingId}/release-hold`, method: "POST" }),
      transformResponse: () => null,
      invalidatesTags: (_result, _error, { bookingId, showId }) => [
        { type: "Booking", id: bookingId },
        { type: "Booking", id: "LIST" },
        { type: "SeatMap", id: showId },
      ],
    }),
  }),
});

export const { useReleaseHoldMutation } = releaseHoldApi;
