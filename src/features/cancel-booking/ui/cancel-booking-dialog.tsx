"use client";

import { useState } from "react";
import { toast } from "sonner";

import type { Booking } from "@/entities/booking";
import { getErrorMessage } from "@/shared/api/get-error-message";
import { formatRupees } from "@/shared/lib/format-rupees";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";

import { useCancelBookingMutation } from "../api/cancel-api";
import { CancelBookingDetails } from "./cancel-booking-details";

type Props = {
  booking: Booking;
  className?: string;
};

/** "Cancel" button and its confirm dialog. Only for a booking the API says can be cancelled. */
export function CancelBookingDialog({ booking, className }: Props) {
  const [open, setOpen] = useState(false);
  const [cancelBooking, { isLoading, error, reset }] = useCancelBookingMutation();
  const refund = booking.refundQuote;
  if (!refund) return null;

  async function handleConfirm() {
    const result = await cancelBooking({ bookingId: booking.id, showId: booking.showId });
    if (result.error) return;
    setOpen(false);
    toast.success(
      refund && refund.amountMinor > 0
        ? `Booking cancelled. ${formatRupees(refund.amountMinor)} will be refunded`
        : "Booking cancelled",
    );
  }

  function handleOpenChange(next: boolean) {
    if (isLoading) return;
    if (!next) reset();
    setOpen(next);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className={cn("border-destructive/60 text-destructive hover:bg-destructive/10 hover:text-destructive", className)}
        >
          Cancel
        </Button>
      </DialogTrigger>
      {/* Mobile: a bottom sheet (Figma "Mobile / User 07"); desktop: a centred dialog. */}
      <DialogContent
        showCloseButton={false}
        className="gap-5 bg-card p-6 max-sm:top-auto max-sm:bottom-0 max-sm:max-w-full max-sm:translate-y-0 max-sm:rounded-b-none max-sm:data-open:slide-in-from-bottom sm:max-w-md"
      >
        <span aria-hidden className="mx-auto -mt-2 h-1 w-10 rounded-full bg-border sm:hidden" />
        <DialogTitle className="text-xl font-bold">Cancel this booking?</DialogTitle>

        <CancelBookingDetails booking={booking} refund={refund} />

        <DialogDescription className="text-xs">
          The refund goes back to your original payment method in 5 to 7 working days. Your seats will be released
          for others to book.
        </DialogDescription>

        {error && (
          <p role="alert" className="rounded-md bg-destructive/15 px-3 py-2 text-xs text-destructive">
            {getErrorMessage(error)}
          </p>
        )}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <DialogClose asChild>
            <Button variant="outline" size="lg" disabled={isLoading}>
              Keep booking
            </Button>
          </DialogClose>
          <Button size="lg" onClick={handleConfirm} disabled={isLoading} className="bg-destructive text-foreground hover:bg-destructive/90">
            {isLoading ? "Cancelling…" : "Cancel and refund"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
