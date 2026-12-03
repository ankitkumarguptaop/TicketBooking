"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";

import { useAppDispatch } from "@/shared/lib/store-hooks";

import { useReleaseHoldMutation } from "../api/release-hold-api";
import { ownHoldCleared } from "./seat-hold-slice";

/**
 * Leaves checkout for the seat map. A pending hold is released first so
 * the seats go back on sale now; if that fails (already paid or expired,
 * or offline) the user still goes back and the hold expires on its own.
 */
export function useLeaveCheckout() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [releaseHold, { isLoading }] = useReleaseHoldMutation();

  const leave = useCallback(
    async ({ bookingId, showId, isPending }: { bookingId: string; showId: string; isPending: boolean }) => {
      if (isPending) {
        await releaseHold({ bookingId, showId });
        dispatch(ownHoldCleared());
      }
      router.push(`/shows/${showId}`);
    },
    [dispatch, releaseHold, router],
  );

  return { leave, isLeaving: isLoading };
}
