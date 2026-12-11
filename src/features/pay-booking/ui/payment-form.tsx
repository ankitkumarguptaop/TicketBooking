"use client";

import { LockKeyhole } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import { getErrorMessage } from "@/shared/api/get-error-message";
import { formatRupees } from "@/shared/lib/format-rupees";
import { Button } from "@/shared/ui/button";

import { useStartPaymentMutation } from "../api/pay-api";
import { isStripeCheckoutUrl } from "../lib/is-stripe-checkout-url";

type Props = {
  bookingId: string;
  /** Amount payable in paise, shown on the button. */
  amountMinor: number;
  /** Paid already (e.g. in another tab): switch to waiting for the booking. */
  onSubmitted: () => void;
  /** Short line under the Pay button in the mobile pay bar. */
  payBarNote?: ReactNode;
};

/**
 * "Pay" asks the API for this booking's Stripe Checkout page and goes there.
 * The card or UPI details are typed on Stripe's site only; this app never
 * sees them, and the price comes from the API, not from this page.
 */
export function PaymentForm({ bookingId, amountMinor, onSubmitted, payBarNote }: Props) {
  const [startPayment, { isLoading }] = useStartPaymentMutation();
  const [isLeaving, setIsLeaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Back from Stripe with the browser's back button: the page can come back
  // from the back-forward cache still saying "Opening…". Make Pay usable again.
  useEffect(() => {
    function handlePageShow(event: PageTransitionEvent) {
      if (event.persisted) setIsLeaving(false);
    }
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  async function handlePay() {
    setError(null);
    try {
      const payment = await startPayment(bookingId).unwrap();
      if (payment.status === "succeeded") {
        onSubmitted();
        return;
      }
      if (!payment.checkoutUrl || !isStripeCheckoutUrl(payment.checkoutUrl)) {
        setError("We couldn’t open the payment page. Try again.");
        return;
      }
      setIsLeaving(true);
      window.location.assign(payment.checkoutUrl);
    } catch (caught) {
      setError(`We couldn’t start the payment. ${getErrorMessage(caught)}`);
    }
  }

  const isBusy = isLoading || isLeaving;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start gap-3 rounded-lg border border-border p-4">
        <LockKeyhole aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
        <div className="flex flex-col gap-1">
          <p className="text-sm font-semibold">Pay on Stripe’s secure page</p>
          <p className="text-xs text-muted-foreground">
            UPI (scan a QR code or open your UPI app) or card. You’ll come back here once it’s done.
          </p>
        </div>
      </div>

      {error && (
        <p role="alert" className="rounded-md bg-destructive/15 px-3 py-2 text-xs text-destructive">
          {error}
        </p>
      )}

      {/* Mobile: a bar fixed to the bottom of the screen, so Pay is always in reach. */}
      <div className="flex flex-col gap-2 max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-30 max-lg:border-t max-lg:border-border max-lg:bg-card max-lg:p-4">
        <Button type="button" size="lg" className="w-full" disabled={isBusy} onClick={handlePay}>
          {isBusy ? "Opening secure payment…" : `Pay ${formatRupees(amountMinor)}`}
        </Button>
        {payBarNote && <p className="text-center text-[0.6875rem] text-muted-foreground lg:hidden">{payBarNote}</p>}
      </div>
    </div>
  );
}
