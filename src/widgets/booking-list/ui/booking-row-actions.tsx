import Link from "next/link";

import type { Booking } from "@/entities/booking";
import { CancelBookingDialog } from "@/features/cancel-booking";
import { Button } from "@/shared/ui/button";

type Props = {
  booking: Booking;
  isUpcoming: boolean;
};

export function BookingRowActions({ booking, isUpcoming }: Props) {
  if (booking.status === "pending") {
    return (
      <Button asChild>
        <Link href={`/checkout/${booking.id}`}>Pay now</Link>
      </Button>
    );
  }

  if (booking.status === "confirmed" && isUpcoming) {
    return (
      <>
        {/* Mobile: the title opens the ticket, so only Cancel shows (as in Figma). */}
        <Button asChild variant="outline" className="max-md:hidden">
          <Link href={`/bookings/${booking.id}`}>View ticket</Link>
        </Button>
        <CancelBookingDialog booking={booking} />
      </>
    );
  }

  if (booking.status === "confirmed") {
    // Reviews aren't built yet; the movie page is where they will live.
    return (
      <Button asChild variant="outline">
        <Link href={`/movies/${booking.movieId}`}>Write a review</Link>
      </Button>
    );
  }

  return (
    <Button asChild variant="outline">
      <Link href={`/bookings/${booking.id}`}>Details</Link>
    </Button>
  );
}
