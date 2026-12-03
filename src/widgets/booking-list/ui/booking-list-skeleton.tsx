import { Skeleton } from "@/shared/ui/skeleton";

const placeholderRows = ["r1", "r2", "r3", "r4"];

export function BookingListSkeleton() {
  return (
    <ul aria-busy aria-label="Loading bookings" className="flex flex-col gap-3 md:gap-0">
      {placeholderRows.map((id) => (
        <li key={id} className="flex gap-4 rounded-xl bg-card p-3.5 md:rounded-none md:border-b md:border-border md:bg-transparent md:px-0 md:py-4">
          <Skeleton className="aspect-2/3 w-13.5 rounded-lg" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-3 w-1/4" />
            <Skeleton className="h-3 w-1/3" />
          </div>
        </li>
      ))}
    </ul>
  );
}
