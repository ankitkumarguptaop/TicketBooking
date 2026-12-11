import { toStartedPayment, type StartedPayment, type StartedPaymentDto } from "@/entities/payment";
import { baseApi } from "@/shared/api/base-api";

const payApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /**
     * POST /payments: start paying for a booking, or get back the payment
     * already started. The API makes it idempotent per booking (same payment,
     * same Stripe Checkout page on every call), so a double click or a second
     * tab can't create a second charge. A mutation, not a query: it runs on
     * "Pay", so just opening checkout doesn't create a Stripe session.
     */
    startPayment: build.mutation<StartedPayment, string>({
      query: (bookingId) => ({ url: "/payments", method: "POST", body: { booking_uuid: bookingId } }),
      transformResponse: (dto: StartedPaymentDto) => toStartedPayment(dto),
    }),
  }),
});

export const { useStartPaymentMutation } = payApi;
