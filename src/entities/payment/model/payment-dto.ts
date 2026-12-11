import type { PaymentStatus } from "./types";

/** POST /payments. Money in paise. Only the fields the app reads. */
export type StartedPaymentDto = {
  payment: {
    uuid: string;
    booking_uuid: string;
    amount_minor: number;
    currency: string;
    status: PaymentStatus;
    last_failure_reason: string | null;
  };
  client_secret: string | null;
};
