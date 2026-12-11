export type PaymentStatus = "created" | "succeeded" | "cancelled" | "partially_refunded" | "refunded";

/** A booking's payment, as POST /payments returns it. Money in paise. */
export type StartedPayment = {
  id: string;
  bookingId: string;
  status: PaymentStatus;
  amountMinor: number;
  /** Last decline message from the card network, e.g. "Your card was declined." */
  lastFailureReason: string | null;
  /** Stripe's hosted payment page for this booking; null once nothing is left to pay. */
  checkoutUrl: string | null;
};
