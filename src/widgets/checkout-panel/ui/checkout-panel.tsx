"use client";

import { io } from "next/cache";
import { useRouter } from "next/navigation";
import { use, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { useGetBookingQuery } from "@/entities/booking";
import { ownHoldCleared, ReleaseHoldButton } from "@/features/hold-seats";
import { PaymentForm, PaymentSettling, usePaymentRedirect } from "@/features/pay-booking";
import { selectionCleared } from "@/features/select-seats";
import { isNotFoundError } from "@/shared/api/is-not-found";
import { useAppDispatch } from "@/shared/lib/store-hooks";
import { LoadError } from "@/shared/ui/load-error";
import { Skeleton } from "@/shared/ui/skeleton";

import { useIsPast } from "../lib/use-is-past";
import { CheckoutMessage } from "./checkout-message";

type Props = {
  bookingId: string;
};

export function CheckoutPanel({ bookingId }: Props) {
  // RTK Query reads the clock when the query starts; keep it out of the prerendered shell.
  use(io());
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { data: booking, isLoading, error, refetch } = useGetBookingQuery(bookingId);
  const isHoldOver = useIsPast(booking?.holdExpiresAt ?? Number.POSITIVE_INFINITY);
  const [isPaid, setIsPaid] = useState(false);
  const redirect = usePaymentRedirect();
  // True once Stripe has the money: from here the API confirms the booking, we only wait.
  const [isSettling, setIsSettling] = useState(redirect === "succeeded" || redirect === "processing");
  const isPaidRef = useRef(false);

  // Clear the seat picks only once this page has gone, so the seat map
  // doesn't flash empty behind the redirect.
  useEffect(
    () => () => {
      if (isPaidRef.current) {
        dispatch(selectionCleared());
        dispatch(ownHoldCleared());
      }
    },
    [dispatch],
  );

  if (isLoading) return <Skeleton className="h-112 rounded-xl" />;

  if (error || !booking) {
    return isNotFoundError(error) ? (
      <CheckoutMessage href="/bookings" linkLabel="Go to my bookings">
        We couldn’t find this booking.
      </CheckoutMessage>
    ) : (
      <LoadError message="We couldn’t load your booking." onRetry={refetch} />
    );
  }

  function handlePaid() {
    isPaidRef.current = true;
    setIsPaid(true);
    toast.success("Payment successful. Your tickets are booked");
    router.replace(`/bookings/${bookingId}`);
  }

  const isPayable = booking.status === "pending" && !isHoldOver;

  return (
    <section aria-labelledby="payment-heading" className="flex h-fit flex-col gap-3.5 lg:gap-4 lg:rounded-xl lg:bg-card lg:p-6">
      <h2 id="payment-heading" className="font-heading text-base font-bold">
        Payment method
      </h2>

      {isSettling ? (
        <PaymentSettling bookingId={bookingId} onConfirmed={handlePaid} />
      ) : (
        <>
          {booking.status === "confirmed" && !isPaid && (
            <CheckoutMessage href={`/bookings/${bookingId}`} linkLabel="View your ticket">
              This booking is already paid.
            </CheckoutMessage>
          )}
          {booking.status !== "confirmed" && !isPayable && (
            <CheckoutMessage href={`/shows/${booking.showId}`} linkLabel="Pick your seats again">
              Your seat hold has ended.
            </CheckoutMessage>
          )}

          {isPayable && (
            <PaymentForm
              bookingId={bookingId}
              amountMinor={booking.totalMinor}
              onSubmitted={() => setIsSettling(true)}
              redirectFailed={redirect === "failed"}
              payBarNote="Full refund until 24 hours before the show"
            />
          )}

          {isPayable && <ReleaseHoldButton bookingId={bookingId} showId={booking.showId} />}

          <p className="hidden text-xs text-muted-foreground lg:block">
            Test mode: no money is taken. Pay with card 4242 4242 4242 4242, any future date and any CVC.
          </p>
        </>
      )}
    </section>
  );
}
