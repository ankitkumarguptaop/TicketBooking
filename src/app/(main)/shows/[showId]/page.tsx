import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { formatShowTime, getShowById } from "@/entities/show";
import { BackLink } from "@/shared/ui/back-link";
import { Container } from "@/shared/ui/container";
import { BookingHeader } from "@/widgets/booking-header";
import { BookingSummary } from "@/widgets/booking-summary";
import { SeatMap, SeatMapSkeleton } from "@/widgets/seat-map";

export const metadata: Metadata = {
  title: "Choose seats",
};

export default async function ShowPage({ params }: PageProps<"/shows/[showId]">) {
  const show = await getShowById((await params).showId);
  if (!show) notFound();

  return (
    <>
      <BookingHeader
        title={show.movieTitle}
        subtitle={`${show.theatreName}, ${show.screenName} · ${formatShowTime(show.startsAt)}`}
        currentStep={0}
        back={<BackLink fallbackHref={`/movies/${show.movieId}`} />}
      />
      <Container className="grid gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <Suspense fallback={<SeatMapSkeleton />}>
          <SeatMap showId={show.id} />
        </Suspense>
        <BookingSummary showId={show.id} />
      </Container>
    </>
  );
}
