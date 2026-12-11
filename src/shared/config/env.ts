// NEXT_PUBLIC_ variables are inlined into the browser bundle at build time.
export const env = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000",
  /** pk_test_... from the Stripe dashboard. Public by design; empty means payments are off. */
  stripePublishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "",
};
