"use client";

import { io } from "next/cache";
import { use } from "react";

import { useGetBookingQuery } from "@/entities/booking";
import { HoldTimer } from "@/features/hold-seats";

type Props = {
  bookingId: string;
};

/** The header countdown, from the booking's hold expiry. Mobile: a full-width bar. */
export function CheckoutHoldTimer({ bookingId }: Props) {
  use(io());
  const { data: booking } = useGetBookingQuery(bookingId);
  const deadline = booking?.status === "pending" ? booking.holdExpiresAt : null;

  return (
    <HoldTimer
      deadline={deadline}
      className="max-md:-mx-4 max-md:h-auto max-md:w-[calc(100%+2rem)] max-md:justify-between max-md:rounded-none max-md:border-t max-md:border-border max-md:px-4 max-md:py-2.5 max-md:text-[0.8125rem] max-md:[&>span]:text-[0.9375rem]"
    />
  );
}
