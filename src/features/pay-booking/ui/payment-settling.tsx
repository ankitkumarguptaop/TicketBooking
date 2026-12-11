"use client";

import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { useGetBookingQuery } from "@/entities/booking";
import { baseApi } from "@/shared/api/base-api";
import { useAppDispatch } from "@/shared/lib/store-hooks";

type Props = {
  bookingId: string;
  onConfirmed: () => void;
};

const pollEveryMs = 2_000;
const giveUpAfterMs = 45_000;

/**
 * After Stripe takes the money, the booking is confirmed by the API in the
 * background (webhook -> payment -> message bus -> booking), so this polls the
 * booking until it settles. A payment that arrives after the seat hold ended
 * is refunded in full by the API; this only tells the user.
 */
export function PaymentSettling({ bookingId, onConfirmed }: Props) {
  const dispatch = useAppDispatch();
  const [isSlow, setIsSlow] = useState(false);
  // onConfirmed toasts and navigates: once only, whatever re-renders the parent causes.
  const hasConfirmed = useRef(false);
  const { data: booking } = useGetBookingQuery(bookingId, {
    pollingInterval: isSlow ? 0 : pollEveryMs,
    skipPollingIfUnfocused: false,
  });
  const status = booking?.status;
  const showId = booking?.showId;

  useEffect(() => {
    const timer = setTimeout(() => setIsSlow(true), giveUpAfterMs);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (status !== "confirmed" || hasConfirmed.current) return;
    hasConfirmed.current = true;
    dispatch(
      baseApi.util.invalidateTags([
        { type: "Booking", id: "LIST" },
        { type: "Payment", id: bookingId },
        ...(showId ? [{ type: "SeatMap" as const, id: showId }] : []),
      ]),
    );
    onConfirmed();
  }, [status, showId, bookingId, dispatch, onConfirmed]);

  if (status === "expired" || status === "failed" || status === "cancelled") {
    return (
      <p role="alert" className="rounded-md bg-destructive/15 px-3 py-2 text-xs text-destructive">
        Your payment arrived after the seat hold ended, so these seats couldn&apos;t be booked. The full amount is being
        refunded to your original payment method.{" "}
        <Link href={showId ? `/shows/${showId}` : "/"} className="font-semibold underline underline-offset-4">
          Pick your seats again
        </Link>
      </p>
    );
  }

  if (isSlow && status !== "confirmed") {
    return (
      <p role="status" className="rounded-md bg-muted px-3 py-2 text-xs">
        Your payment went through, but confirming the booking is taking longer than usual. It will show up in{" "}
        <Link href="/bookings" className="font-semibold underline underline-offset-4">
          My bookings
        </Link>{" "}
        shortly. Please don&apos;t pay again.
      </p>
    );
  }

  return (
    <div role="status" aria-live="polite" className="flex items-center gap-3 rounded-lg border border-border p-4">
      <LoaderCircle aria-hidden className="size-5 shrink-0 animate-spin text-primary" />
      <div className="flex flex-col gap-0.5">
        <p className="text-sm font-semibold">
          {status === "confirmed" ? "Booking confirmed. Opening your ticket…" : "Payment received. Confirming your booking…"}
        </p>
        <p className="text-xs text-muted-foreground">Please keep this page open.</p>
      </div>
    </div>
  );
}
