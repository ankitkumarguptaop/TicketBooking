"use client";

import { useSearchParams } from "next/navigation";

export type PaymentRedirectResult = "succeeded" | "processing" | "failed" | null;

/**
 * Some methods (3-D Secure, bank pages) leave the site and come back to
 * /checkout/:id?payment_intent=...&redirect_status=... This reads how it went.
 * Null on a normal visit.
 */
export function usePaymentRedirect(): PaymentRedirectResult {
  const status = useSearchParams().get("redirect_status");
  if (status === null) return null;
  if (status === "succeeded" || status === "processing") return status;
  return "failed";
}
