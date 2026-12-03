import { Skeleton } from "@/shared/ui/skeleton";

export function OrderSummarySkeleton() {
  return (
    <div aria-hidden className="flex h-fit flex-col gap-4 rounded-xl bg-card p-3.5 lg:p-6">
      <div className="flex gap-4">
        <Skeleton className="aspect-2/3 w-16 rounded-lg lg:w-24" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
          <Skeleton className="h-3 w-2/3" />
        </div>
      </div>
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-6 w-full" />
    </div>
  );
}
