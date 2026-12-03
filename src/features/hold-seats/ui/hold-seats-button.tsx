"use client";

import { useRouter } from "next/navigation";

import { getErrorCode, getErrorMessage } from "@/shared/api/get-error-message";
import { useAppDispatch } from "@/shared/lib/store-hooks";
import { Button } from "@/shared/ui/button";

import { useHoldSeatsMutation } from "../api/hold-api";
import { holdErrorCleared, holdRejected, ownHoldCleared, ownHoldStarted } from "../model/seat-hold-slice";

type Props = {
  showId: string;
  showSeatIds: string[];
  /** Someone else holds one of the seats now; the picker should start over. */
  onSeatsTaken: () => void;
};

/** "Proceed to pay": holds the picked seats as a pending booking, then opens checkout. */
export function HoldSeatsButton({ showId, showSeatIds, onSeatsTaken }: Props) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [holdSeats, { isLoading, isSuccess }] = useHoldSeatsMutation();

  async function handleClick() {
    dispatch(holdErrorCleared());
    // Before the request: the live "now HELD" update can beat the response.
    dispatch(ownHoldStarted({ seatIds: showSeatIds }));
    const result = await holdSeats({ showId, showSeatIds });

    if (result.data) {
      router.push(`/checkout/${result.data.bookingId}`);
      return;
    }
    dispatch(ownHoldCleared());
    if (getErrorCode(result.error) === "BOOKING_SEATS_UNAVAILABLE") {
      onSeatsTaken();
      dispatch(holdRejected({ showId, message: "Some of those seats were just taken. Please pick again." }));
      return;
    }
    dispatch(holdRejected({ showId, message: getErrorMessage(result.error) }));
  }

  // Stays busy after success too, while checkout loads.
  const isBusy = isLoading || isSuccess;

  return (
    <Button size="lg" className="w-full" disabled={showSeatIds.length === 0 || isBusy} onClick={handleClick}>
      {isBusy ? "Holding your seats…" : "Proceed to pay"}
    </Button>
  );
}
