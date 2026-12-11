"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";

import { canGoBackInApp } from "@/shared/lib/can-go-back";
import { useAppDispatch } from "@/shared/lib/store-hooks";

import { useReleaseHoldMutation } from "../api/release-hold-api";
import { ownHoldCleared } from "./seat-hold-slice";

/**
 * Leaves checkout for the previous page (the seat map when there is none).
 * A pending hold is released first so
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
      // Back, not push: a push would leave this dead checkout one "back" press behind the seat map.
      if (canGoBackInApp()) router.back();
      else router.replace(`/shows/${showId}`);
    },
    [dispatch, releaseHold, router],
  );

  return { leave, isLeaving: isLoading };
}
