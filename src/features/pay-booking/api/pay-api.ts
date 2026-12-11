import { toStartedPayment, type StartedPayment, type StartedPaymentDto } from "@/entities/payment";
import { baseApi } from "@/shared/api/base-api";

const payApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /**
     * POST /payments: start paying for a booking, or get back the payment
     * already started. The API makes it idempotent per booking (same payment,
     * same Stripe PaymentIntent on every call), so it is safe as a query:
     * a refresh or a second tab can't create a second charge.
     */
    startPayment: build.query<StartedPayment, string>({
      query: (bookingId) => ({ url: "/payments", method: "POST", body: { booking_uuid: bookingId } }),
      transformResponse: (dto: StartedPaymentDto) => toStartedPayment(dto),
      providesTags: (_result, _error, bookingId) => [{ type: "Payment", id: bookingId }],
      // Always ask again when checkout opens: the payment may have moved on.
      keepUnusedDataFor: 0,
    }),
  }),
});

export const { useStartPaymentQuery } = payApi;
