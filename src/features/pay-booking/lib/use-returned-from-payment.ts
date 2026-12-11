"use client";

import { useSearchParams } from "next/navigation";

/**
 * Stripe's Checkout page sends the customer back to
 * /checkout/:id?payment=returned after paying (the API sets that URL).
 * It only means "show the waiting state": the booking is confirmed by the
 * webhook, never by this parameter. Coming back via Stripe's back link has
 * no parameter and shows the Pay button again.
 */
export function useReturnedFromPayment(): boolean {
  return useSearchParams().get("payment") === "returned";
}
