/** Stripe's hosted Checkout page. */
const stripeCheckoutOrigin = "https://checkout.stripe.com";

/**
 * True only for a page on Stripe's Checkout domain. We redirect the user
 * to whatever URL the API returns, so this stops a tampered or buggy
 * response from sending them to a look-alike payment page.
 */
export function isStripeCheckoutUrl(url: string): boolean {
  try {
    return new URL(url).origin === stripeCheckoutOrigin;
  } catch {
    return false;
  }
}
