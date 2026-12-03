"use client";

import { useEffect } from "react";
import { toast } from "sonner";

import type { SeatMap } from "@/entities/seat";
import { selectOwnHeldSeatIds } from "@/features/hold-seats";
import { seatDeselected, selectSelectedSeatIds } from "@/features/select-seats";
import { useAppDispatch, useAppSelector } from "@/shared/lib/store-hooks";

/**
 * A seat in the user's selection that someone else has just held or bought
 * (seen through the live seat map) is dropped, with a toast, so they don't
 * find out only when "Proceed to pay" fails. The user's own hold is skipped.
 */
export function useDropTakenSeats(showId: string, seatMap: SeatMap | undefined) {
  const dispatch = useAppDispatch();
  const selectedIds = useAppSelector((state) => selectSelectedSeatIds(state, showId));
  const ownHeldIds = useAppSelector(selectOwnHeldSeatIds);

  useEffect(() => {
    if (!seatMap) return;
    const taken = selectedIds
      .map((id) => seatMap.seats.entities[id])
      .filter((seat) => seat !== undefined && seat.status !== "available" && !ownHeldIds.includes(seat.id));
    if (taken.length === 0) return;

    for (const seat of taken) dispatch(seatDeselected({ showId, seatId: seat.id }));
    const labels = taken.map((seat) => seat.label).join(", ");
    toast.warning(
      `${labels} ${taken.length === 1 ? "was" : "were"} just taken by someone else. Please pick another seat.`,
    );
  }, [dispatch, ownHeldIds, seatMap, selectedIds, showId]);
}
