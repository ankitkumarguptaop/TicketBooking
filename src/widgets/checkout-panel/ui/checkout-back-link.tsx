"use client";

import { io } from "next/cache";
import { use, useState } from "react";

import { useGetBookingQuery } from "@/entities/booking";
import { ReleaseHoldDialog } from "@/features/hold-seats";
import { BackLink } from "@/shared/ui/back-link";

type Props = {
  bookingId: string;
};

/**
 * Back to the seat map of this booking's show. While the booking is unpaid,
 * going back means cancelling the payment, so it asks first.
 */
export function CheckoutBackLink({ bookingId }: Props) {
  use(io());
  const { data: booking } = useGetBookingQuery(bookingId);
  const [isConfirming, setIsConfirming] = useState(false);

  if (!booking) return <BackLink href="/" />;

  const href = `/shows/${booking.showId}`;
  if (booking.status !== "pending") return <BackLink href={href} />;

  return (
    <>
      <BackLink
        href={href}
        onClick={(event) => {
          event.preventDefault();
          setIsConfirming(true);
        }}
      />
      <ReleaseHoldDialog
        bookingId={bookingId}
        showId={booking.showId}
        open={isConfirming}
        onOpenChange={setIsConfirming}
      />
    </>
  );
}
