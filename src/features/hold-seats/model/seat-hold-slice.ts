import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

/** Why the last pick or hold failed, shown under the seat summary. */
type SeatHoldState = {
  showId: string | null;
  error: string | null;
  /**
   * Seats this user is holding (or is about to hold) at checkout. The live
   * seat map shows them HELD too, but they must not count as "taken by
   * someone else".
   */
  ownHeldSeatIds: string[];
};

const initialState: SeatHoldState = {
  showId: null,
  error: null,
  ownHeldSeatIds: [],
};

export const seatHoldSlice = createSlice({
  name: "seatHold",
  initialState,
  reducers: {
    holdRejected(state, { payload }: PayloadAction<{ showId: string; message: string }>) {
      state.showId = payload.showId;
      state.error = payload.message;
    },
    holdErrorCleared(state) {
      state.error = null;
    },
    ownHoldStarted(state, { payload }: PayloadAction<{ seatIds: string[] }>) {
      state.ownHeldSeatIds = payload.seatIds;
    },
    ownHoldCleared(state) {
      state.ownHeldSeatIds = [];
    },
  },
});

export const { holdRejected, holdErrorCleared, ownHoldStarted, ownHoldCleared } = seatHoldSlice.actions;

export const selectHoldError = (state: RootState, showId: string) =>
  state.seatHold.showId === showId ? state.seatHold.error : null;

export const selectOwnHeldSeatIds = (state: RootState) => state.seatHold.ownHeldSeatIds;
