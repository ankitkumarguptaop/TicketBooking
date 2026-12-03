import Link from "next/link";

import { BookingStatusBadge, type Booking } from "@/entities/booking";
import { formatRupees } from "@/shared/lib/format-rupees";
import { formatShowTime } from "@/shared/lib/format-show-time";
import { PosterArt } from "@/shared/ui/poster-art";

import { BookingRowActions } from "./booking-row-actions";

type Props = {
  booking: Booking;
  /** Epoch ms, read once per list so every row agrees. */
  now: number;
};

const columnLabelClassName = "text-[0.625rem] tracking-wider text-muted-foreground uppercase";

/** Mobile: a card. Desktop: one table-like row. */
export function BookingRow({ booking, now }: Props) {
  const isUpcoming = new Date(booking.startsAt).getTime() > now;

  return (
    <li className="flex flex-col gap-3 rounded-xl bg-card p-3.5 md:flex-row md:items-center md:gap-6 md:rounded-none md:border-b md:border-border md:bg-transparent md:px-0 md:py-4">
      <div className="flex min-w-0 flex-1 gap-3 md:gap-4">
        <PosterArt
          title={booking.movieTitle}
          posterUrl={booking.posterUrl}
          tone={booking.posterTone}
          sizes="54px"
          size="sm"
          className="w-13.5 shrink-0 rounded-lg"
        />
        <div className="flex min-w-0 flex-col gap-1 text-xs text-muted-foreground">
          <h2 className="text-base font-bold text-foreground">
            <Link
              href={`/bookings/${booking.id}`}
              className="rounded-sm outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {booking.movieTitle}
            </Link>
          </h2>
          <p>{formatShowTime(booking.startsAt)}</p>
          <p>
            {booking.theatreName}, {booking.screenName}
          </p>
          <p className="font-bold text-foreground md:hidden">
            {booking.seatLabels} · {formatRupees(booking.totalMinor)}
          </p>
        </div>
      </div>

      <dl className="hidden gap-6 md:flex">
        <div className="flex w-24 flex-col gap-0.5">
          <dt className={columnLabelClassName}>Seats</dt>
          <dd className="text-sm font-bold">{booking.seatLabels}</dd>
        </div>
        <div className="flex w-24 flex-col gap-0.5">
          <dt className={columnLabelClassName}>Paid</dt>
          <dd className="text-sm font-bold">{formatRupees(booking.totalMinor)}</dd>
        </div>
      </dl>

      {/* Mobile: badge and buttons share the card's bottom line; desktop: their own columns. */}
      <div className="flex items-center justify-between gap-3 md:contents">
        <BookingStatusBadge booking={booking} className="md:w-40" />
        <div className="flex justify-end gap-2 md:w-44">
          <BookingRowActions booking={booking} isUpcoming={isUpcoming} />
        </div>
      </div>
    </li>
  );
}
