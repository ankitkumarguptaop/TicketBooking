import { Container } from "@/shared/ui/container";
import { Skeleton } from "@/shared/ui/skeleton";
import { TheatreScheduleSkeleton } from "@/widgets/theatre-schedule";

/** Also the Suspense boundary around page.tsx, which reads `params`. */
export default function TheatreLoading() {
  return (
    <>
      <div aria-busy aria-label="Loading theatre" className="border-b border-border bg-card">
        <Container className="flex flex-col gap-4 py-10 md:py-12">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-10 w-2/3 max-w-lg" />
          <Skeleton className="h-4 w-1/2 max-w-md" />
          <Skeleton className="h-6 w-48 rounded-full" />
        </Container>
      </div>
      <Container className="pt-10">
        <TheatreScheduleSkeleton />
      </Container>
    </>
  );
}
