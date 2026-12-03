import type { Booking } from "@/entities/booking";
import { formatRupees } from "@/shared/lib/format-rupees";
import { formatShowTime } from "@/shared/lib/format-show-time";
import { PosterArt } from "@/shared/ui/poster-art";

import { refundWindowLabel } from "../lib/refund-window-label";

type Props = {
  booking: Booking;
  refund: { percent: number; amountMinor: number };
};

const rowClassName = "flex items-center justify-between gap-4 border-b border-border py-3 text-sm";

/** The booking and what cancelling it now would refund. */
export function CancelBookingDetails({ booking, refund }: Props) {
  return (
    <div className="flex flex-col">
      <div className="flex gap-3 pb-4">
        <PosterArt
          title={booking.movieTitle}
          posterUrl={booking.posterUrl}
          tone={booking.posterTone}
          sizes="54px"
          size="sm"
          className="w-13.5 shrink-0 rounded-lg"
        />
        <div className="flex min-w-0 flex-col gap-1 text-xs text-muted-foreground">
          <p className="text-sm font-bold text-foreground">{booking.movieTitle}</p>
          <p>{formatShowTime(booking.startsAt)}</p>
          <p>
            {booking.theatreName}, {booking.screenName} · {booking.seatLabels}
          </p>
        </div>
      </div>

      <dl className="flex flex-col border-t border-border">
        <div className={rowClassName}>
          <dt className="text-muted-foreground">Amount paid</dt>
          <dd className="font-bold">{formatRupees(booking.totalMinor)}</dd>
        </div>
        <div className={rowClassName}>
          <dt className="text-muted-foreground">Refund policy</dt>
          <dd className="text-right font-bold">{refundWindowLabel(refund.percent)}</dd>
        </div>
        {/* Mobile leaves this row out; the amount below says it. */}
        <div className={`${rowClassName} max-sm:hidden`}>
          <dt className="text-muted-foreground">Refund percentage</dt>
          <dd className="font-bold">{refund.percent}%</dd>
        </div>
        <div className="flex items-center justify-between gap-4 pt-3 text-base font-bold">
          <dt>You will receive</dt>
          <dd>{formatRupees(refund.amountMinor)}</dd>
        </div>
      </dl>
    </div>
  );
}
