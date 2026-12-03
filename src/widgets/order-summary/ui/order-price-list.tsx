import type { Booking } from "@/entities/booking";
import { formatRupees } from "@/shared/lib/format-rupees";

type Props = {
  booking: Booking;
};

// Mobile: 14px rows with a divider between them (divide-y on the list).
// Desktop: 12px rows, each with a line above it.
const rowClassName = "flex items-center justify-between gap-4 py-3 text-sm lg:border-t lg:border-border lg:text-xs";

export function OrderPriceList({ booking }: Props) {
  return (
    <dl className="flex flex-col divide-y divide-border lg:divide-y-0">
      {/* On mobile the seats sit under the show time instead. */}
      <div className={`${rowClassName} max-lg:hidden`}>
        <dt className="text-muted-foreground">Seats</dt>
        <dd className="text-right font-semibold">{booking.seatLabels}</dd>
      </div>
      {booking.lines.map((line) => (
        <div key={line.tier} className={rowClassName}>
          <dt className="text-muted-foreground">
            {line.count} x {line.label}
          </dt>
          <dd className="font-semibold">{formatRupees(line.amountMinor)}</dd>
        </div>
      ))}
      <div className={rowClassName}>
        <dt className="text-muted-foreground">Convenience fee</dt>
        <dd className="font-semibold">{formatRupees(booking.convenienceFeeMinor)}</dd>
      </div>
      <div className="flex items-center justify-between gap-4 pt-3 text-base font-bold max-lg:pb-0.5 lg:border-t lg:border-border">
        <dt>Amount payable</dt>
        <dd>{formatRupees(booking.totalMinor)}</dd>
      </div>
    </dl>
  );
}
