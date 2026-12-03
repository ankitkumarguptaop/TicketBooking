import { Skeleton } from "@/shared/ui/skeleton";

export function BookingTicketSkeleton() {
  return (
    <div aria-busy aria-label="Loading your ticket" className="flex flex-col items-center gap-6 md:gap-8">
      <Skeleton className="size-12 rounded-full" />
      <Skeleton className="h-9 w-64" />
      <Skeleton className="h-4 w-48" />
      <Skeleton className="h-96 w-full max-w-2xl rounded-2xl md:h-48" />
      <Skeleton className="h-11 w-full max-w-xs" />
    </div>
  );
}
