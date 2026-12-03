import { Container } from "@/shared/ui/container";
import { Skeleton } from "@/shared/ui/skeleton";
import { OrderSummarySkeleton } from "@/widgets/order-summary";

export default function CheckoutLoading() {
  return (
    <>
      <div className="h-20 border-b border-border bg-card" />
      <Container className="grid gap-4 py-4 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-8 lg:py-8">
        <Skeleton className="h-112 rounded-xl" />
        <div className="max-lg:order-first">
          <OrderSummarySkeleton />
        </div>
      </Container>
    </>
  );
}
