import { formatRupees } from "@/shared/lib/format-rupees";
import { cn } from "@/shared/lib/utils";

import type { Booking } from "../model/types";

type Props = {
  booking: Pick<Booking, "status" | "startsAt" | "refundMinor">;
  /** Wide pill as in the desktop list; compact on mobile cards. */
  className?: string;
};

type Look = { label: string; className: string };

const neutral = "bg-secondary text-muted-foreground";

function lookOf({ status, startsAt, refundMinor }: Props["booking"]): Look {
  switch (status) {
    case "confirmed":
      // Show time passed: the ticket was used (or not), either way it's history.
      return new Date(startsAt).getTime() <= Date.now()
        ? { label: "Watched", className: neutral }
        : { label: "Confirmed", className: "bg-success/15 text-success" };
    case "cancelled":
      return {
        label: refundMinor ? `Cancelled, ${formatRupees(refundMinor)} refunded` : "Cancelled",
        className: "bg-destructive/15 text-destructive",
      };
    case "pending":
      return { label: "Payment pending", className: "bg-primary/15 text-primary" };
    case "failed":
      return { label: "Payment failed", className: neutral };
    case "expired":
      return { label: "Payment expired", className: neutral };
  }
}

/** Status pill of a booking. Props only. */
export function BookingStatusBadge({ booking, className }: Props) {
  const look = lookOf(booking);
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center justify-center rounded-full px-3 text-[0.6875rem] font-semibold whitespace-nowrap",
        look.className,
        className,
      )}
    >
      {look.label}
    </span>
  );
}
