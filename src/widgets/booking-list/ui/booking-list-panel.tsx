"use client";

import Link from "next/link";
import { useState } from "react";

import { type BookingScope, bookingsPageSize, useListMyBookingsQuery } from "@/entities/booking";
import { Button } from "@/shared/ui/button";
import { LoadError } from "@/shared/ui/load-error";

import { BookingListSkeleton } from "./booking-list-skeleton";
import { BookingRow } from "./booking-row";

type Props = {
  scope: BookingScope;
};

const emptyText: Record<BookingScope, string> = {
  all: "You haven’t booked anything yet.",
  upcoming: "No upcoming shows.",
  past: "No past shows yet.",
  cancelled: "No cancelled bookings.",
};

/** One tab's list. Mounted only while its tab is open, so it has its own page. */
export function BookingListPanel({ scope }: Props) {
  const [page, setPage] = useState(1);
  const { data, isLoading, isFetching, isError, refetch } = useListMyBookingsQuery({ scope, page });
  // Read the clock once, so all rows agree on what "upcoming" means.
  const [now] = useState(() => Date.now());

  if (isLoading) return <BookingListSkeleton />;
  if (isError || !data) return <LoadError message="We couldn’t load your bookings." onRetry={refetch} />;

  if (data.items.length === 0) {
    return (
      <div className="flex flex-col items-start gap-3 py-8">
        <p className="text-sm text-muted-foreground">{emptyText[scope]}</p>
        <Button asChild variant="outline">
          <Link href="/">Browse movies</Link>
        </Button>
      </div>
    );
  }

  const pageCount = Math.ceil(data.total / bookingsPageSize);

  return (
    <div className="flex flex-col gap-4">
      <ul aria-busy={isFetching} className="flex flex-col gap-3 md:gap-0">
        {data.items.map((booking) => (
          <BookingRow key={booking.id} booking={booking} now={now} />
        ))}
      </ul>

      {pageCount > 1 && (
        <nav aria-label="Pages" className="flex items-center justify-between gap-4 text-xs text-muted-foreground">
          <Button variant="outline" disabled={page <= 1 || isFetching} onClick={() => setPage(page - 1)}>
            Previous
          </Button>
          <span>
            Page {page} of {pageCount}
          </span>
          <Button variant="outline" disabled={page >= pageCount || isFetching} onClick={() => setPage(page + 1)}>
            Next
          </Button>
        </nav>
      )}
    </div>
  );
}
