import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { getTheatreById } from "@/entities/theatre";
import { Container } from "@/shared/ui/container";
import { TheatreDetails } from "@/widgets/theatre-details";
import { TheatreSchedule, TheatreScheduleSkeleton } from "@/widgets/theatre-schedule";

export async function generateMetadata({ params }: PageProps<"/theatres/[theatreId]">): Promise<Metadata> {
  const theatre = await getTheatreById((await params).theatreId);
  return { title: theatre?.name ?? "Theatre not found" };
}

export default async function TheatrePage({ params, searchParams }: PageProps<"/theatres/[theatreId]">) {
  const theatre = await getTheatreById((await params).theatreId);
  if (!theatre) notFound();

  return (
    <>
      <TheatreDetails theatre={theatre} />
      <Container className="flex flex-col gap-12 pt-10">
        <Suspense fallback={<TheatreScheduleSkeleton />}>
          <TheatreSchedule theatreId={theatre.id} searchParams={searchParams} />
        </Suspense>
      </Container>
    </>
  );
}
