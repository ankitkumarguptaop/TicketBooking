import { loadStripe, type Stripe } from "@stripe/stripe-js";

import { env } from "@/shared/config/env";

let stripePromise: Promise<Stripe | null> | null = null;

/**
 * Loads Stripe.js from js.stripe.com once, the first time checkout needs it.
 * Null when no publishable key is configured.
 */
export function getStripe(): Promise<Stripe | null> | null {
  if (!env.stripePublishableKey) return null;
  stripePromise ??= loadStripe(env.stripePublishableKey);
  return stripePromise;
}
