import { Skeleton } from "@/shared/ui/skeleton";

import { TheatreListLayout } from "./theatre-list-layout";

const placeholderCards = ["c1", "c2", "c3", "c4", "c5", "c6"];

export function TheatreListSkeleton() {
  return (
    <TheatreListLayout>
      <div aria-busy aria-label="Loading theatres" className="flex flex-col gap-4">
        <Skeleton className="h-3 w-24" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {placeholderCards.map((id) => (
            <Skeleton key={id} className="h-28 rounded-xl" />
          ))}
        </div>
      </div>
    </TheatreListLayout>
  );
}
