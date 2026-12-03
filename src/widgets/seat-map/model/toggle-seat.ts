import { holdErrorCleared, holdRejected } from "@/features/hold-seats";
import {
  maxSeatsPerBooking,
  seatDeselected,
  seatSelected,
  selectSelectedSeatIds,
} from "@/features/select-seats";

/**
 * Picks or un-picks a seat. Picking is local only; the seats are held on the
 * server when the user presses "Proceed to pay".
 */
export const toggleSeat =
  (showId: string, seatId: string): AppThunk =>
  (dispatch, getState) => {
    const selected = selectSelectedSeatIds(getState(), showId);

    if (selected.includes(seatId)) {
      dispatch(seatDeselected({ showId, seatId }));
      dispatch(holdErrorCleared());
      return;
    }

    if (selected.length >= maxSeatsPerBooking) {
      dispatch(holdRejected({ showId, message: `You can book up to ${maxSeatsPerBooking} seats at a time` }));
      return;
    }

    dispatch(seatSelected({ showId, seatId }));
    dispatch(holdErrorCleared());
  };
