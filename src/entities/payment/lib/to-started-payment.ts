import type { StartedPaymentDto } from "../model/payment-dto";
import type { StartedPayment } from "../model/types";

export function toStartedPayment({ payment, checkout_url }: StartedPaymentDto): StartedPayment {
  return {
    id: payment.uuid,
    bookingId: payment.booking_uuid,
    status: payment.status,
    amountMinor: payment.amount_minor,
    lastFailureReason: payment.last_failure_reason,
    checkoutUrl: checkout_url,
  };
}
