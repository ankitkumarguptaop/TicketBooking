"use client";

import { useState } from "react";

import { Button } from "@/shared/ui/button";

import { ReleaseHoldDialog } from "./release-hold-dialog";

type Props = {
  bookingId: string;
  showId: string;
};

/** "Cancel and change seats": asks first, then frees the held seats and returns to the seat map. */
export function ReleaseHoldButton({ bookingId, showId }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="ghost" className="self-start" onClick={() => setOpen(true)}>
        Cancel and change seats
      </Button>
      <ReleaseHoldDialog bookingId={bookingId} showId={showId} open={open} onOpenChange={setOpen} />
    </>
  );
}
