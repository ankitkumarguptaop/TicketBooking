import type { Booking } from "@/entities/booking";
import { formatRupees } from "@/shared/lib/format-rupees";
import { formatShowClock, formatShowDate } from "@/shared/lib/format-show-time";
import { PosterArt } from "@/shared/ui/poster-art";

import { TicketCode } from "./ticket-code";

type Props = {
  booking: Booking;
  /** Only a confirmed booking gets an entry code. */
  showCode: boolean;
};

/** The paper-style ticket: details on the left (top on mobile), entry code on the right (bottom). */
export function TicketCard({ booking, showCode }: Props) {
  const details = [
    { label: "Date", value: formatShowDate(booking.startsAt) },
    { label: "Time", value: formatShowClock(booking.startsAt) },
    { label: "Theatre", value: booking.theatreName },
    { label: "Screen", value: booking.screenName },
    { label: "Seats", value: booking.seatLabels },
    { label: "Paid", value: formatRupees(booking.totalMinor) },
  ];

  return (
    <article
      aria-label={`Ticket for ${booking.movieTitle}`}
      className="flex w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-foreground text-background md:flex-row"
    >
      <div className="flex flex-1 flex-col gap-4 p-4 md:flex-row md:gap-6 md:p-5">
        <div className="flex items-center gap-3 md:items-start">
          <PosterArt
            title={booking.movieTitle}
            posterUrl={booking.posterUrl}
            tone={booking.posterTone}
            sizes="(min-width: 768px) 100px, 56px"
            size="sm"
            className="w-14 shrink-0 rounded-lg md:w-25"
          />
          {/* Mobile: title beside the poster. */}
          <div className="flex flex-col gap-1 md:hidden">
            <h2 className="text-lg font-bold">{booking.movieTitle}</h2>
            {booking.movieMeta && <p className="text-xs text-background/60">{booking.movieMeta}</p>}
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-4">
          <div className="hidden flex-col gap-1 md:flex">
            <h2 className="text-lg font-bold">{booking.movieTitle}</h2>
            {booking.movieMeta && <p className="text-xs text-background/60">{booking.movieMeta}</p>}
          </div>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-3">
            {details.map((item) => (
              <div key={item.label} className="flex flex-col gap-0.5">
                <dt className="text-[0.625rem] tracking-wider text-background/60 uppercase">{item.label}</dt>
                <dd className="text-sm font-bold">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {showCode && (
        <div className="flex items-center justify-center border-t-2 border-dashed border-background/25 p-5 md:w-44 md:border-t-0 md:border-l-2">
          <TicketCode reference={booking.reference} />
        </div>
      )}
    </article>
  );
}
