import type { PaymentMethod } from "@/entities/payment";
import { baseApi } from "@/shared/api/base-api";

type PayRequest = {
  bookingId: string;
  showId: string;
  method: PaymentMethod;
  upiId?: string;
};

const payApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // DEV ONLY: the API confirms the booking straight away, no real payment.
    // The method and UPI id are not sent yet; Razorpay will need them.
    payBooking: build.mutation<null, PayRequest>({
      query: ({ bookingId }) => ({ url: `/bookings/${bookingId}/pay`, method: "POST" }),
      transformResponse: () => null,
      invalidatesTags: (_result, _error, { bookingId, showId }) => [
        { type: "Booking", id: bookingId },
        { type: "Booking", id: "LIST" },
        { type: "SeatMap", id: showId },
      ],
    }),
  }),
});

export const { usePayBookingMutation } = payApi;
