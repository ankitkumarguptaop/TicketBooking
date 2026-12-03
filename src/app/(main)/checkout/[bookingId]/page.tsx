import type { Metadata } from "next";
import { Suspense } from "react";

import { formatBookingReference } from "@/entities/booking";
import { Container } from "@/shared/ui/container";
import { BookingHeader } from "@/widgets/booking-header";
import { CheckoutBackLink, CheckoutHoldTimer, CheckoutPanel } from "@/widgets/checkout-panel";
import { OrderSummary, OrderSummarySkeleton } from "@/widgets/order-summary";
import { Skeleton } from "@/shared/ui/skeleton";

export const metadata: Metadata = {
  title: "Checkout",
};

export default async function CheckoutPage({ params }: PageProps<"/checkout/[bookingId]">) {
  const { bookingId } = await params;

  return (
    <>
      <BookingHeader
        title="Checkout"
        subtitle={`Booking ${formatBookingReference(bookingId)} · pending payment`}
        currentStep={1}
        back={<CheckoutBackLink bookingId={bookingId} />}
        timer={<CheckoutHoldTimer bookingId={bookingId} />}
      />
      {/* Mobile: summary first, and bottom room for the fixed pay bar. */}
      <Container className="grid gap-4 py-4 max-lg:pb-28 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-8 lg:py-8">
        <Suspense fallback={<Skeleton className="h-112 rounded-xl" />}>
          <CheckoutPanel bookingId={bookingId} />
        </Suspense>
        <div className="max-lg:order-first">
          <Suspense fallback={<OrderSummarySkeleton />}>
            <OrderSummary bookingId={bookingId} />
          </Suspense>
        </div>
      </Container>
    </>
  );
}
