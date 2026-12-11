"use client";

import { Elements } from "@stripe/react-stripe-js";
import { useEffect, useState, type ReactNode } from "react";

import { getErrorMessage } from "@/shared/api/get-error-message";
import { LoadError } from "@/shared/ui/load-error";
import { Skeleton } from "@/shared/ui/skeleton";

import { useStartPaymentQuery } from "../api/pay-api";
import { getStripe } from "../lib/stripe";
import { buildStripeAppearance } from "../lib/stripe-appearance";
import { StripePaymentFields } from "./stripe-payment-fields";

type Props = {
  bookingId: string;
  /** Amount payable in paise, shown on the button. */
  amountMinor: number;
  /** Stripe took the money (or is taking it): switch to waiting for the booking. */
  onSubmitted: () => void;
  /** True when a bank redirect came back without the payment. */
  redirectFailed: boolean;
  /** Short line under the Pay button in the mobile pay bar. */
  payBarNote?: ReactNode;
};

const redirectFailedMessage = "Your bank didn't approve the payment. Try again or pick another method.";

export function PaymentForm({ bookingId, amountMinor, onSubmitted, redirectFailed, payBarNote }: Props) {
  const stripePromise = getStripe();
  const { data: payment, isLoading, error, refetch } = useStartPaymentQuery(bookingId, { skip: !stripePromise });
  // Read once in the browser: the iframe needs plain colour values, not CSS variables.
  const [appearance] = useState(buildStripeAppearance);

  // Paid already (e.g. in another tab) but the booking isn't confirmed yet: wait for it.
  const isPaidAlready = payment?.status === "succeeded";
  useEffect(() => {
    if (isPaidAlready) onSubmitted();
  }, [isPaidAlready, onSubmitted]);

  if (!stripePromise) {
    return (
      <p role="alert" className="rounded-md bg-destructive/15 px-3 py-2 text-xs text-destructive">
        Payments are not set up. Add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY to the app&apos;s .env.
      </p>
    );
  }
  if (isLoading) return <Skeleton className="h-64 rounded-lg" />;
  if (error) {
    return <LoadError message={`We couldn’t start the payment. ${getErrorMessage(error)}`} onRetry={refetch} />;
  }
  if (!payment?.clientSecret) return <Skeleton className="h-64 rounded-lg" />;

  return (
    // A new client secret needs a new Elements: Stripe can't swap it on a mounted one.
    <Elements key={payment.clientSecret} stripe={stripePromise} options={{ clientSecret: payment.clientSecret, appearance }}>
      <StripePaymentFields
        bookingId={bookingId}
        amountMinor={amountMinor}
        onSubmitted={onSubmitted}
        initialError={redirectFailed ? redirectFailedMessage : null}
        payBarNote={payBarNote}
      />
    </Elements>
  );
}
