import { baseApi } from "@/shared/api/base-api";
import type { Page } from "@/shared/api/page";

import { toBooking } from "../lib/to-booking";
import type { BookingDto } from "../model/booking-dto";
import type { Booking, BookingPage, BookingScope } from "../model/types";

export const bookingsPageSize = 10;

type ListArgs = {
  scope: BookingScope;
  page: number;
};

export const bookingApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** The signed-in user's own booking; someone else's is a 404. */
    getBooking: build.query<Booking, string>({
      query: (id) => `/bookings/${id}`,
      transformResponse: (dto: BookingDto) => toBooking(dto),
      providesTags: (_result, _error, id) => [{ type: "Booking", id }],
    }),
    listMyBookings: build.query<BookingPage, ListArgs>({
      query: ({ scope, page }) => ({
        url: "/bookings",
        params: {
          page,
          limit: bookingsPageSize,
          ...(scope === "all" ? {} : { scope: scope.toUpperCase() }),
        },
      }),
      transformResponse: ({ rows, total, page, limit }: Page<BookingDto>) => ({ items: rows.map(toBooking), total, page, limit }),
      providesTags: (result) => [
        { type: "Booking", id: "LIST" },
        ...(result?.items.map((booking) => ({ type: "Booking" as const, id: booking.id })) ?? []),
      ],
    }),
  }),
});

export const { useGetBookingQuery, useListMyBookingsQuery } = bookingApi;
