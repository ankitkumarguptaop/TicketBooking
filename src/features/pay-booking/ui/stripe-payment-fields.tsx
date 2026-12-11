"use client";

import { PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useState, type FormEvent, type ReactNode } from "react";

import { formatRupees } from "@/shared/lib/format-rupees";
import { Button } from "@/shared/ui/button";

type Props = {
  bookingId: string;
  amountMinor: number;
  onSubmitted: () => void;
  initialError: string | null;
  payBarNote?: ReactNode;
};

/** Stripe's payment fields and the Pay button. Must sit inside <Elements>. */
export function StripePaymentFields({ bookingId, amountMinor, onSubmitted, initialError, payBarNote }: Props) {
  const stripe = useStripe();
  const elements = useElements();
  const [isReady, setIsReady] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(initialError);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!stripe || !elements || isSubmitting) return;

    setIsSubmitting(true);
    setError(null);
    const result = await stripe.confirmPayment({
      elements,
      // Cards finish here; only methods that need a bank page leave the site.
      redirect: "if_required",
      confirmParams: { return_url: `${window.location.origin}/checkout/${bookingId}` },
    });

    if (result.error) {
      // Declines and invalid fields come with a message written for the user.
      setError(result.error.message ?? "The payment didn't go through. Try again.");
      setIsSubmitting(false);
      return;
    }
    const status = result.paymentIntent.status;
    if (status === "succeeded" || status === "processing") {
      onSubmitted();
      return;
    }
    setError("The payment wasn't completed. Try again.");
    setIsSubmitting(false);
  }

  const isDisabled = !stripe || !isReady || isSubmitting;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <PaymentElement options={{ layout: "accordion" }} onReady={() => setIsReady(true)} />

      {error && (
        <p role="alert" className="rounded-md bg-destructive/15 px-3 py-2 text-xs text-destructive">
          {error}
        </p>
      )}

      {/* Mobile: a bar fixed to the bottom of the screen, so Pay is always in reach.
          It stays inside the <form>, so the button still submits it. */}
      <div className="flex flex-col gap-2 max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-30 max-lg:border-t max-lg:border-border max-lg:bg-card max-lg:p-4">
        <Button type="submit" size="lg" className="w-full" disabled={isDisabled}>
          {isSubmitting ? "Processing payment…" : `Pay ${formatRupees(amountMinor)}`}
        </Button>
        {payBarNote && <p className="text-center text-[0.6875rem] text-muted-foreground lg:hidden">{payBarNote}</p>}
      </div>
    </form>
  );
}
