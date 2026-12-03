"use client";

import { io } from "next/cache";
import Link from "next/link";
import { use } from "react";

import { useGetBookingQuery, type Booking } from "@/entities/booking";
import { isNotFoundError } from "@/shared/api/is-not-found";
import { formatRupees } from "@/shared/lib/format-rupees";
import { Button } from "@/shared/ui/button";
import { LoadError } from "@/shared/ui/load-error";

import { BookingTicketSkeleton } from "./booking-ticket-skeleton";
import { TicketActions } from "./ticket-actions";
import { TicketCard } from "./ticket-card";
import { TicketHeading } from "./ticket-heading";

type Props = {
  bookingId: string;
};

function headingFor(booking: Booking) {
  switch (booking.status) {
    case "confirmed":
      return {
        tone: "success" as const,
        title: "Booking confirmed",
        // Figma says "We emailed your ticket to …"; the API sends no email yet.
        subtitle: "Your ticket is ready. Show the code below at the entrance",
      };
    case "cancelled":
      return {
        tone: "muted" as const,
        title: "Booking cancelled",
        subtitle: booking.refundMinor
          ? `${formatRupees(booking.refundMinor)} is on its way back to you`
          : "No refund was due for this booking",
      };
    default:
      return { tone: "muted" as const, title: "Payment expired", subtitle: "These seats were not booked" };
  }
}

/** The ticket after payment, and the details page of any booking. */
export function BookingTicket({ bookingId }: Props) {
  use(io());
  const { data: booking, isLoading, error, refetch } = useGetBookingQuery(bookingId);

  if (isLoading) return <BookingTicketSkeleton />;

  if (!booking) {
    return isNotFoundError(error) ? (
      <div className="flex flex-col items-center gap-4 text-center">
        <h1 className="font-heading text-2xl font-bold">Booking not found</h1>
        <Button asChild variant="outline">
          <Link href="/bookings">Go to my bookings</Link>
        </Button>
      </div>
    ) : (
      <LoadError message="We couldn’t load this booking." onRetry={refetch} />
    );
  }

  if (booking.status === "pending") {
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <h1 className="font-heading text-2xl font-bold">Payment pending</h1>
        <p className="text-sm text-muted-foreground">Your seats are held until the timer runs out.</p>
        <Button asChild>
          <Link href={`/checkout/${booking.id}`}>Continue to payment</Link>
        </Button>
      </div>
    );
  }

  const isConfirmed = booking.status === "confirmed";

  return (
    <div className="flex flex-col items-center gap-6 md:gap-8">
      <TicketHeading {...headingFor(booking)} />
      <TicketCard booking={booking} showCode={isConfirmed} />
      <TicketActions canDownload={isConfirmed} />
    </div>
  );
}
