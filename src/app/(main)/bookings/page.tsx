import type { Metadata } from "next";
import { Suspense } from "react";

import { Container } from "@/shared/ui/container";
import { BookingList, BookingListSkeleton } from "@/widgets/booking-list";

export const metadata: Metadata = {
  title: "My bookings",
};

export default function BookingsPage() {
  return (
    <Container className="flex flex-col gap-4 py-6 md:gap-6 md:py-10">
      <h1 className="font-heading text-2xl font-bold md:text-4xl">My bookings</h1>
      <Suspense fallback={<BookingListSkeleton />}>
        <BookingList />
      </Suspense>
    </Container>
  );
}
