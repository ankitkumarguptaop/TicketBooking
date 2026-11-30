import { Skeleton } from "@/shared/ui/skeleton";

import { ScheduleSection } from "./schedule-section";

const placeholderDates = ["d1", "d2", "d3", "d4", "d5", "d6", "d7"];
const placeholderMovies = ["m1", "m2", "m3"];

export function TheatreScheduleSkeleton() {
  return (
    <ScheduleSection>
      <div aria-busy aria-label="Loading showtimes" className="flex flex-col gap-6">
        <div className="flex gap-2 overflow-hidden">
          {placeholderDates.map((id) => (
            <Skeleton key={id} className="h-21 w-16 shrink-0 rounded-lg" />
          ))}
        </div>
        {placeholderMovies.map((id) => (
          <div key={id} className="grid gap-4 border-t border-border pt-6 md:grid-cols-[22rem_1fr]">
            <div className="flex items-center gap-4">
              <Skeleton className="aspect-2/3 w-14 shrink-0 rounded-md" />
              <div className="flex w-full flex-col gap-2">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-28" />
              </div>
            </div>
            <div className="flex gap-3">
              <Skeleton className="h-15 w-32 rounded-md" />
              <Skeleton className="h-15 w-32 rounded-md" />
              <Skeleton className="h-15 w-32 rounded-md" />
            </div>
          </div>
        ))}
      </div>
    </ScheduleSection>
  );
}
