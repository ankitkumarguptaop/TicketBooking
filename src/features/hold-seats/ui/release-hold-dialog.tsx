"use client";

import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/shared/ui/dialog";

import { useLeaveCheckout } from "../model/use-leave-checkout";

type Props = {
  bookingId: string;
  showId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/**
 * "Cancel payment?" confirm. Confirming releases the hold (the seats go back
 * on sale at once) and returns to the seat map.
 */
export function ReleaseHoldDialog({ bookingId, showId, open, onOpenChange }: Props) {
  const { leave, isLeaving } = useLeaveCheckout();

  function handleOpenChange(next: boolean) {
    // Stay open while releasing; the page changes when it's done.
    if (isLeaving) return;
    onOpenChange(next);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {/* Mobile: a bottom sheet; desktop: a centred dialog (same as cancel booking). */}
      <DialogContent
        showCloseButton={false}
        className="gap-5 bg-card p-6 max-sm:top-auto max-sm:bottom-0 max-sm:max-w-full max-sm:translate-y-0 max-sm:rounded-b-none max-sm:data-open:slide-in-from-bottom sm:max-w-md"
      >
        <span aria-hidden className="mx-auto -mt-2 h-1 w-10 rounded-full bg-border sm:hidden" />
        <DialogTitle className="text-xl font-bold">Cancel payment?</DialogTitle>

        <DialogDescription>
          Your seats will be released right away and others can book them. You can pick seats again on the seat map.
        </DialogDescription>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <DialogClose asChild>
            <Button variant="outline" size="lg" disabled={isLeaving}>
              Keep my seats
            </Button>
          </DialogClose>
          <Button
            size="lg"
            onClick={() => leave({ bookingId, showId, isPending: true })}
            disabled={isLeaving}
            className="bg-destructive text-foreground hover:bg-destructive/90"
          >
            {isLeaving ? "Releasing seats…" : "Cancel payment"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
