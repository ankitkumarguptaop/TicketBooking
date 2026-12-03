"use client";

import { io } from "next/cache";
import { use } from "react";

import { useGetBookingQuery } from "@/entities/booking";
import { LoadError } from "@/shared/ui/load-error";

import { OrderMovie } from "./order-movie";
import { OrderPriceList } from "./order-price-list";
import { OrderSummarySkeleton } from "./order-summary-skeleton";

type Props = {
  bookingId: string;
};

export function OrderSummary({ bookingId }: Props) {
  // RTK Query reads the clock when the query starts. Keep that out of the
  // prerendered static shell; the parent's <Suspense> shows the skeleton.
  use(io());
  const { data: booking, isLoading, error, refetch } = useGetBookingQuery(bookingId);

  if (isLoading) return <OrderSummarySkeleton />;
  // The payment panel explains a missing booking; nothing useful to add here.
  if (!booking) return error ? <LoadError message="We couldn’t load your order." onRetry={refetch} /> : null;

  return (
    <aside
      aria-labelledby="order-heading"
      className="flex h-fit flex-col gap-2 rounded-xl bg-card p-3.5 lg:sticky lg:top-24 lg:gap-4 lg:p-6"
    >
      <h2 id="order-heading" className="sr-only">
        Order summary
      </h2>
      <OrderMovie booking={booking} />
      <OrderPriceList booking={booking} />

      {/* Mobile shows a shorter version of this under the pay button instead. */}
      <p className="hidden text-xs text-muted-foreground lg:block">
        Free cancellation with full refund until 24 hours before the show. 50% refund until 2 hours before the show.
      </p>
    </aside>
  );
}
