import { createEntityAdapter } from "@reduxjs/toolkit";
import { io } from "socket.io-client";

import { baseApi } from "@/shared/api/base-api";
import { env } from "@/shared/config/env";

import { buildSeatMap, statusByDto } from "../lib/build-seat-map";
import type { SeatMapDto, SeatsChangedMessage } from "../model/seat-map-dto";
import type { Seat, SeatMap } from "../model/types";

const seatsAdapter = createEntityAdapter<Seat>();

const seatMapApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getSeatMap: build.query<SeatMap, string>({
      query: (showId) => `/shows/${showId}/seat-map`,
      transformResponse: (dto: SeatMapDto) => {
        const { sections, columnCount, seats } = buildSeatMap(dto);
        return { sections, columnCount, seats: seatsAdapter.setAll(seatsAdapter.getInitialState(), seats) };
      },
      providesTags: (_result, _error, showId) => [{ type: "SeatMap", id: showId }],
      /**
       * Live seat map: while anyone on this page shows the map, keep one socket
       * in the show's room and patch seat statuses as other people hold, free
       * or buy seats. The HTTP response stays the source of truth.
       */
      async onCacheEntryAdded(showId, { updateCachedData, cacheDataLoaded, cacheEntryRemoved, dispatch }) {
        // WebSocket only: no long-polling fallback, so several API instances
        // work without sticky sessions.
        const socket = io(env.apiUrl, { withCredentials: true, transports: ["websocket"] });
        let wasConnected = false;
        socket.on("connect", () => {
          // Joining a show room leaves any other show room this socket was in.
          socket.emit("join-show-room", { uuid: showId });
          // Back after a drop: updates may have been missed, so reload once.
          if (wasConnected) dispatch(baseApi.util.invalidateTags([{ type: "SeatMap", id: showId }]));
          wasConnected = true;
        });
        try {
          await cacheDataLoaded;
          socket.on("seats-changed", (message: SeatsChangedMessage) => {
            if (message.show_uuid !== showId) return;
            updateCachedData((draft) => {
              for (const change of message.seats) {
                const seat = draft.seats.entities[change.uuid];
                if (seat) seat.status = statusByDto[change.status];
              }
            });
          });
        } catch {
          // The entry went away before the first load finished; nothing to patch.
        }
        await cacheEntryRemoved;
        socket.disconnect();
      },
    }),
  }),
});

export const { useGetSeatMapQuery } = seatMapApi;

/** Reads one seat from the cached seat map without starting a new request. */
export function useSeat(showId: string, seatId: string) {
  return seatMapApi.endpoints.getSeatMap.useQueryState(showId, {
    selectFromResult: ({ data }) => ({ seat: data?.seats.entities[seatId] }),
  }).seat;
}

export const selectSeatMap = (state: RootState, showId: string) =>
  seatMapApi.endpoints.getSeatMap.select(showId)(state).data;
