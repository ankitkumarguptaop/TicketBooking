import type { Metadata } from "next";
import { Suspense } from "react";

import { Container } from "@/shared/ui/container";
import { BookingTicket, BookingTicketSkeleton } from "@/widgets/booking-ticket";

export const metadata: Metadata = {
  title: "Your ticket",
};

export default async function BookingPage({ params }: PageProps<"/bookings/[bookingId]">) {
  const { bookingId } = await params;

  return (
    <Container className="py-8 md:py-14">
      <Suspense fallback={<BookingTicketSkeleton />}>
        <BookingTicket bookingId={bookingId} />
      </Suspense>
    </Container>
  );
}
