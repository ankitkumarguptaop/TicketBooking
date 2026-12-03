import type { Booking } from "@/entities/booking";
import { formatShowTime } from "@/shared/lib/format-show-time";
import { PosterArt } from "@/shared/ui/poster-art";

type Props = {
  booking: Booking;
};

export function OrderMovie({ booking }: Props) {
  return (
    <div className="flex gap-3 lg:gap-4">
      <PosterArt
        title={booking.movieTitle}
        posterUrl={booking.posterUrl}
        tone={booking.posterTone}
        sizes="(min-width: 1024px) 96px, 64px"
        size="sm"
        className="w-16 shrink-0 rounded-lg lg:w-24"
      />
      <div className="flex min-w-0 flex-col gap-1 text-xs text-muted-foreground">
        <h3 className="font-heading text-base font-bold text-foreground">{booking.movieTitle}</h3>
        {booking.movieMeta && <p className="hidden lg:block">{booking.movieMeta}</p>}
        <p>
          {booking.theatreName}, {booking.screenName}
        </p>
        <p>{formatShowTime(booking.startsAt)}</p>
        {/* Desktop lists the seats with the prices instead. */}
        <p className="font-bold text-foreground lg:hidden">Seats {booking.seatLabels}</p>
      </div>
    </div>
  );
}
