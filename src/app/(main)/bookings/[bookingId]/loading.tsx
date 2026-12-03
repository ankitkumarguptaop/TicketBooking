import { Container } from "@/shared/ui/container";
import { BookingTicketSkeleton } from "@/widgets/booking-ticket";

export default function BookingLoading() {
  return (
    <Container className="py-8 md:py-14">
      <BookingTicketSkeleton />
    </Container>
  );
}
