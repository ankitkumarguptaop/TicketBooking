import type { Metadata } from "next";
import { Suspense } from "react";

import { Container } from "@/shared/ui/container";
import { TheatreList, TheatreListSkeleton } from "@/widgets/theatre-list";

export const metadata: Metadata = {
  title: "Theatres",
};

export default function TheatresPage() {
  return (
    <Container className="pt-12 md:pt-16">
      <Suspense fallback={<TheatreListSkeleton />}>
        <TheatreList />
      </Suspense>
    </Container>
  );
}
