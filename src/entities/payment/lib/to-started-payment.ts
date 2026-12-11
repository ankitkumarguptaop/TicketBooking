import type { StartedPaymentDto } from "../model/payment-dto";
import type { StartedPayment } from "../model/types";

export function toStartedPayment({ payment, client_secret }: StartedPaymentDto): StartedPayment {
  return {
    id: payment.uuid,
    bookingId: payment.booking_uuid,
    status: payment.status,
    amountMinor: payment.amount_minor,
    lastFailureReason: payment.last_failure_reason,
    clientSecret: client_secret,
  };
}
